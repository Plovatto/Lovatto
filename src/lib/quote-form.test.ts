import { describe, expect, it } from 'vitest'

import { insurances } from '@/data/insurances'
import { type QuoteExtraField, quoteExtraFields } from '@/data/quote-fields'
import {
  type QuoteValues,
  emptyQuoteValues,
  extraFieldsFor,
  firstInvalidField,
  insuranceStep,
  isInsuranceSlug,
  isStepDone,
  lastQuoteStep,
  maskCep,
  maskExtraValue,
  quoteSteps,
  reachableStep,
  stepErrors,
  stepOfField,
  validateQuote,
  withExtraAnswer,
  withExtraAnswers,
  withInsurance,
  withPassedSteps,
} from '@/lib/quote-form'

const field = (id: string): QuoteExtraField => {
  const found = extraFieldsFor('auto').find((item) => item.id === id)

  if (!found) {
    throw new Error(`Missing auto field ${id}`)
  }

  return found
}

const valid: QuoteValues = {
  name: 'Maria Souza',
  phone: '(54) 98100-4100',
  insurance: 'auto',
  message: '',
  consent: true,
  extras: {},
}

describe('validateQuote', () => {
  it('accepts a complete form with an empty message', () => {
    expect(validateQuote(valid)).toEqual({})
  })

  it('reports every required field on an empty form', () => {
    expect(Object.keys(validateQuote(emptyQuoteValues))).toEqual([
      'name',
      'phone',
      'insurance',
      'consent',
    ])
  })

  it('requires a name', () => {
    expect(validateQuote({ ...valid, name: '   ' }).name).toBeDefined()
  })

  it('rejects an invalid WhatsApp number', () => {
    expect(validateQuote({ ...valid, phone: '(54) 9810' }).phone).toBeDefined()
  })

  it('rejects an insurance outside the list', () => {
    expect(validateQuote({ ...valid, insurance: 'barco' }).insurance).toBeDefined()
  })

  it('requires the privacy consent', () => {
    expect(validateQuote({ ...valid, consent: false }).consent).toBeDefined()
  })
})

describe('isInsuranceSlug', () => {
  it('knows the slugs from the data', () => {
    expect(isInsuranceSlug('caminhao')).toBe(true)
    expect(isInsuranceSlug('')).toBe(false)
  })
})

describe('quoteExtraFields', () => {
  it('has fields for every insurance line and nothing else', () => {
    expect(Object.keys(quoteExtraFields).sort()).toEqual(
      insurances.map((insurance) => insurance.slug).sort(),
    )
  })

  it('keeps a small set of fields with unique ids per line', () => {
    for (const fields of Object.values(quoteExtraFields)) {
      const ids = fields.map((item) => item.id)

      expect(fields.length).toBeGreaterThanOrEqual(2)
      expect(fields.length).toBeLessThanOrEqual(6)
      expect(new Set(ids).size).toBe(ids.length)
    }
  })

  it('offers at least two options on every select and choice', () => {
    for (const fields of Object.values(quoteExtraFields)) {
      for (const item of fields) {
        if (item.kind === 'select' || item.kind === 'choice') {
          expect(item.options.length).toBeGreaterThanOrEqual(2)
        }
      }
    }
  })

  it('never asks for sensitive data', () => {
    const sensitive = /cpf|nascimento|placa|chassi|saúde|doença/i

    for (const fields of Object.values(quoteExtraFields)) {
      for (const item of fields) {
        expect(item.label).not.toMatch(sensitive)
      }
    }
  })
})

describe('extraFieldsFor', () => {
  it('returns the fields of the chosen line', () => {
    expect(extraFieldsFor('vida').map((item) => item.id)).toEqual(['age', 'profession', 'purpose'])
  })

  it('returns nothing for an unknown or empty line', () => {
    expect(extraFieldsFor('')).toEqual([])
    expect(extraFieldsFor('barco')).toEqual([])
  })
})

describe('maskCep', () => {
  it('formats progressively as 00000-000', () => {
    expect(maskCep('9567')).toBe('9567')
    expect(maskCep('95670')).toBe('95670')
    expect(maskCep('956700')).toBe('95670-0')
    expect(maskCep('95670000')).toBe('95670-000')
  })

  it('ignores non digits and extra digits', () => {
    expect(maskCep('95.670-000x99')).toBe('95670-000')
    expect(maskCep('')).toBe('')
  })
})

describe('maskExtraValue', () => {
  it('keeps only the digits of a number field, up to its length', () => {
    expect(maskExtraValue(field('year'), '20a21 9')).toBe('2021')
  })

  it('masks the cep field', () => {
    expect(maskExtraValue(field('cep'), '95670000')).toBe('95670-000')
  })

  it('limits text length', () => {
    expect(maskExtraValue(field('model'), 'a'.repeat(120))).toHaveLength(80)
  })

  it('leaves select and choice values untouched', () => {
    expect(maskExtraValue(field('use'), 'Trabalho')).toBe('Trabalho')
  })
})

describe('withInsurance', () => {
  const answered: QuoteValues = { ...valid, extras: { model: 'Onix' } }

  it('keeps the answers when the line does not change', () => {
    expect(withInsurance(answered, 'auto')).toBe(answered)
  })

  it('clears the answers when the line changes', () => {
    expect(withInsurance(answered, 'moto')).toEqual({ ...valid, insurance: 'moto', extras: {} })
  })
})

describe('withExtraAnswer', () => {
  it('stores the masked answer without touching the others', () => {
    const first = withExtraAnswer(valid, field('year'), '2021x')
    const second = withExtraAnswer(first, field('model'), 'Onix')

    expect(second.extras).toEqual({ year: '2021', model: 'Onix' })
    expect(valid.extras).toEqual({})
  })
})

describe('withExtraAnswers', () => {
  it('fills the fields of the selected line and ignores unknown ones', () => {
    const filled = withExtraAnswers(valid, { use: 'Trabalho', year: '2021x', cargo: 'Própria' })

    expect(filled.extras).toEqual({ use: 'Trabalho', year: '2021' })
  })

  it('keeps the values untouched when there is nothing to fill', () => {
    expect(withExtraAnswers(valid, {})).toBe(valid)
  })
})

describe('firstInvalidField', () => {
  it('follows the visual order of the form', () => {
    expect(firstInvalidField({ consent: 'x', phone: 'y' })).toBe('phone')
  })

  it('returns undefined when there are no errors', () => {
    expect(firstInvalidField({})).toBeUndefined()
  })
})

describe('quoteSteps', () => {
  it('covers every required field exactly once', () => {
    expect(quoteSteps.flatMap((step) => step.fields)).toEqual([
      'name',
      'phone',
      'insurance',
      'consent',
    ])
  })

  it('places the line details before the last step', () => {
    expect(insuranceStep).toBe(1)
    expect(lastQuoteStep).toBe(2)
  })
})

describe('stepErrors', () => {
  it('only reports the fields of the given step', () => {
    expect(Object.keys(stepErrors(emptyQuoteValues, 0))).toEqual(['name', 'phone', 'insurance'])
    expect(Object.keys(stepErrors(emptyQuoteValues, 2))).toEqual(['consent'])
  })

  it('never blocks the optional details step', () => {
    expect(stepErrors(emptyQuoteValues, insuranceStep)).toEqual({})
  })

  it('returns nothing for an unknown step', () => {
    expect(stepErrors(emptyQuoteValues, 9)).toEqual({})
  })
})

describe('reachableStep', () => {
  it('stops at the first step with errors before the target', () => {
    expect(reachableStep({ ...valid, phone: '' }, lastQuoteStep)).toBe(0)
  })

  it('reaches the target when the previous steps are valid', () => {
    expect(reachableStep({ ...valid, consent: false }, lastQuoteStep)).toBe(lastQuoteStep)
  })

  it('does not validate the target itself', () => {
    expect(reachableStep(emptyQuoteValues, 0)).toBe(0)
  })
})

describe('stepOfField', () => {
  it('finds the step that holds a field', () => {
    expect(stepOfField('insurance')).toBe(0)
    expect(stepOfField('consent')).toBe(lastQuoteStep)
  })
})

describe('withPassedSteps', () => {
  it('adds every step from the start up to the target', () => {
    expect([...withPassedSteps(new Set([2]), 0, 2)].sort()).toEqual([0, 1, 2])
  })

  it('returns a new set and leaves the original alone', () => {
    const passed = new Set<number>()

    expect(withPassedSteps(passed, 1, 1)).not.toBe(passed)
    expect(passed.size).toBe(0)
  })
})

describe('isStepDone', () => {
  it('needs the step to be passed and valid', () => {
    const passed = new Set([0])

    expect(isStepDone(valid, passed, 0)).toBe(true)
    expect(isStepDone({ ...valid, name: '' }, passed, 0)).toBe(false)
    expect(isStepDone(valid, passed, insuranceStep)).toBe(false)
  })
})
