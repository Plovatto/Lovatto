import { describe, expect, it } from 'vitest'

import { insurances } from '@/data/insurances'
import type { QuoteExtraField } from '@/data/quote-fields'
import { type QuoteValues, extraFieldsFor } from '@/lib/quote-form'
import {
  buildQuoteMessage,
  cleanExtraAnswer,
  extraAnswerLines,
  insuranceNameOf,
  quoteWhatsappUrl,
} from '@/lib/quote-message'

const values: QuoteValues = {
  name: '  Maria Souza ',
  phone: '(54) 98100-4100',
  insurance: 'moto',
  message: ' Quero cobertura contra roubo. ',
  consent: true,
  extras: {},
}

describe('buildQuoteMessage', () => {
  it('builds a multi-line message with every field', () => {
    expect(buildQuoteMessage(values)).toBe(
      [
        'Olá, Simone! Vim pelo site e quero fazer uma cotação.',
        '',
        'Nome: Maria Souza',
        'WhatsApp: (54) 98100-4100',
        'Seguro: Moto',
        'Mensagem: Quero cobertura contra roubo.',
      ].join('\n'),
    )
  })

  it('leaves out the message line when it is blank', () => {
    expect(buildQuoteMessage({ ...values, message: '  ' })).not.toContain('Mensagem')
  })
})

describe('buildQuoteMessage with line details', () => {
  const autoValues: QuoteValues = {
    ...values,
    insurance: 'auto',
    extras: {
      model: '  Onix   1.0 ',
      year: '2021',
      cep: '95670-000',
      young: 'Não',
      use: 'Particular',
      insured: 'Sim, renovação',
    },
  }

  it('lists the answers in field order between the insurance and the message', () => {
    expect(buildQuoteMessage(autoValues)).toBe(
      [
        'Olá, Simone! Vim pelo site e quero fazer uma cotação.',
        '',
        'Nome: Maria Souza',
        'WhatsApp: (54) 98100-4100',
        'Seguro: Auto',
        'Marca e modelo: Onix 1.0',
        'Ano: 2021',
        'CEP onde o carro dorme: 95670-000',
        'Condutor de 18 a 25 anos: Não',
        'Uso: Particular',
        'Já tem seguro: Sim, renovação',
        'Mensagem: Quero cobertura contra roubo.',
      ].join('\n'),
    )
  })

  it('skips empty answers', () => {
    const message = buildQuoteMessage({ ...autoValues, extras: { model: 'Onix', year: '  ' } })

    expect(message).toContain('Marca e modelo: Onix')
    expect(message).not.toContain('Ano')
    expect(message).not.toContain('Uso')
  })

  it('ignores answers that belong to another line', () => {
    expect(buildQuoteMessage({ ...autoValues, insurance: 'vida' })).not.toContain('Onix')
  })
})

describe('extraAnswerLines', () => {
  const fields = extraFieldsFor('moto')

  it('returns nothing when there are no answers', () => {
    expect(extraAnswerLines(fields, {})).toEqual([])
  })

  it('drops the question mark from the label', () => {
    expect(extraAnswerLines(extraFieldsFor('auto'), { insured: 'Não' })).toEqual([
      'Já tem seguro: Não',
    ])
  })
})

describe('cleanExtraAnswer', () => {
  const motoField = (id: string): QuoteExtraField => {
    const found = extraFieldsFor('moto').find((item) => item.id === id)

    if (!found) {
      throw new Error(`Missing moto field ${id}`)
    }

    return found
  }

  it('only accepts a complete cep', () => {
    expect(cleanExtraAnswer(motoField('cep'), '95670-0')).toBe('')
    expect(cleanExtraAnswer(motoField('cep'), '95670-000')).toBe('95670-000')
  })

  it('only accepts listed options', () => {
    expect(cleanExtraAnswer(motoField('displacement'), 'Até 160cc')).toBe('Até 160cc')
    expect(cleanExtraAnswer(motoField('displacement'), '999cc')).toBe('')
    expect(cleanExtraAnswer(motoField('use'), 'Lazer')).toBe('Lazer')
  })
})

describe('insuranceNameOf', () => {
  it('returns the display name of a line', () => {
    expect(insuranceNameOf('moto')).toBe('Moto')
  })

  it('falls back to the slug for an unknown line', () => {
    expect(insuranceNameOf('barco')).toBe('barco')
  })

  it('reads the name from the list it receives', () => {
    const lines = insurances.map((item) => ({ ...item, name: item.name.toUpperCase() }))

    expect(insuranceNameOf('moto', lines)).toBe('MOTO')
  })
})

describe('site language line', () => {
  it('stays out of the Portuguese message', () => {
    expect(buildQuoteMessage(values)).not.toContain('Idioma do site')
  })

  it('closes the message in Portuguese when the visitor used the English site', () => {
    const message = buildQuoteMessage(values, 'en')

    expect(message.startsWith(buildQuoteMessage(values))).toBe(true)
    expect(message.endsWith('Idioma do site: inglês')).toBe(true)
    expect(new URL(quoteWhatsappUrl(values, 'en')).searchParams.get('text')).toBe(message)
  })
})

describe('quoteWhatsappUrl', () => {
  it('points to the broker with the message encoded', () => {
    const url = new URL(quoteWhatsappUrl(values))

    expect(url.origin + url.pathname).toBe('https://wa.me/5554981004100')
    expect(url.searchParams.get('text')).toBe(buildQuoteMessage(values))
  })
})
