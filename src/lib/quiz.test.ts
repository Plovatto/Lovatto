import { describe, expect, it } from 'vitest'

import { type Insurance, insurances } from '@/data/insurances'
import { type QuizLine, quizLines } from '@/data/quiz'
import { quoteExtraFields } from '@/data/quote-fields'
import { en } from '@/i18n/en'
import {
  type QuizAnswers,
  answerLabel,
  answeredQuestions,
  buildDiagnosis,
  coverageReason,
  diagnosisCountLabel,
  joinPhrases,
  lineFeedback,
  optionLetter,
  questionProgressLabel,
  quizLineFor,
  quizMessage,
  quizPrefill,
  quizStartStep,
  visibleQuestions,
  withAnswer,
} from '@/lib/quiz'

function lineOf(slug: string): QuizLine {
  const line = quizLineFor(slug)

  if (!line) {
    throw new Error(`Missing quiz line ${slug}`)
  }

  return line
}

function insuranceOf(slug: string): Insurance {
  const insurance = insurances.find((item) => item.slug === slug)

  if (!insurance) {
    throw new Error(`Missing insurance ${slug}`)
  }

  return insurance
}

function answerPaths(line: QuizLine, answers: QuizAnswers = {}): QuizAnswers[] {
  const next = visibleQuestions(line, answers).find((question) => !(question.id in answers))

  if (!next) {
    return [answers]
  }

  return next.options.flatMap((option) =>
    answerPaths(line, withAnswer(line, answers, next.id, option.id)),
  )
}

const auto = lineOf('auto')
const diversos = lineOf('diversos')

const autoAnswers: QuizAnswers = {
  use: 'work',
  young: 'yes',
  concern: 'others',
  insured: 'renewal',
}

describe('quizLines', () => {
  it('has one line for each insurance', () => {
    expect(quizLines.map((line) => line.slug).sort()).toEqual(
      insurances.map((insurance) => insurance.slug).sort(),
    )
  })

  it.each(quizLines.map((line) => [line.slug, line] as const))(
    'keeps the %s ids unique and the coverages known',
    (_slug, line) => {
      const questionIds = line.questions.map((question) => question.id)

      expect(new Set(questionIds).size).toBe(questionIds.length)

      for (const question of line.questions) {
        const optionIds = question.options.map((option) => option.id)

        expect(new Set(optionIds).size).toBe(optionIds.length)

        for (const option of question.options) {
          for (const cover of option.covers ?? []) {
            expect(line.coverages).toHaveProperty(cover.coverage)
          }
        }
      }
    },
  )

  it.each(quizLines.map((line) => [line.slug, line] as const))(
    'makes every %s condition point to an earlier question',
    (_slug, line) => {
      line.questions.forEach((question, index) => {
        const condition = question.showWhen

        if (!condition) {
          return
        }

        const source = line.questions
          .slice(0, index)
          .find((item) => item.id === condition.questionId)

        expect(source).toBeDefined()
        expect(source?.options.map((option) => option.id)).toEqual(
          expect.arrayContaining([...condition.optionIds]),
        )
      })
    },
  )

  it.each(quizLines.map((line) => [line.slug, line] as const))(
    'maps the %s answers to the quote form options',
    (slug, line) => {
      const fields = quoteExtraFields[slug] ?? []

      for (const question of line.questions) {
        if (!question.quoteField) {
          expect(question.options.every((option) => option.quoteValue === undefined)).toBe(true)
          continue
        }

        const field = fields.find((item) => item.id === question.quoteField)

        expect(field).toBeDefined()

        for (const option of question.options) {
          expect(option.quoteValue).toBeDefined()

          if (field?.kind === 'choice' || field?.kind === 'select') {
            expect(field.options).toContain(option.quoteValue)
          }
        }
      }
    },
  )

  it.each(quizLines.map((line) => [line.slug, line] as const))(
    'builds a complete diagnosis on every %s path',
    (slug, line) => {
      const insurance = insuranceOf(slug)

      for (const answers of answerPaths(line)) {
        const answered = answeredQuestions(line, answers)
        const diagnosis = buildDiagnosis(insurance, line, answers)

        expect(answered.length).toBeGreaterThanOrEqual(3)
        expect(answered.length).toBeLessThanOrEqual(5)
        expect(diagnosis.coverages.length).toBeGreaterThanOrEqual(2)
        expect(diagnosis.coverages.length).toBeLessThanOrEqual(4)
        expect(diagnosis.factors.length).toBeGreaterThan(0)
        expect(diagnosis.checklist.length).toBeGreaterThan(0)

        for (const { option } of answered) {
          const inFactors = diagnosis.factors.some((factor) => factor.answer.option === option)
          const inCoverages = (option.covers ?? []).some((cover) =>
            diagnosis.coverages.some((coverage) => coverage.reasons.includes(cover.because)),
          )

          expect(inFactors || inCoverages).toBe(true)
        }
      }
    },
  )
})

describe('visibleQuestions', () => {
  it('shows only the branch of the chosen item', () => {
    expect(visibleQuestions(diversos, {}).map((question) => question.id)).toEqual(['which'])
    expect(visibleQuestions(diversos, { which: 'bike' }).map((question) => question.id)).toEqual([
      'which',
      'riding',
      'bikeValue',
    ])
  })

  it('shows every question of a line without conditions', () => {
    expect(visibleQuestions(auto, {})).toHaveLength(auto.questions.length)
  })
})

describe('withAnswer', () => {
  it('stores the answer of a question', () => {
    expect(withAnswer(auto, { use: 'work' }, 'young', 'no')).toEqual({ use: 'work', young: 'no' })
  })

  it('drops the answers of a branch that is no longer shown', () => {
    const bike: QuizAnswers = { which: 'bike', riding: 'city', bikeValue: 'low' }

    expect(withAnswer(diversos, bike, 'which', 'travel')).toEqual({ which: 'travel' })
  })

  it('ignores unknown questions and options', () => {
    expect(withAnswer(auto, { use: 'work' }, 'color', 'red')).toEqual({ use: 'work' })
    expect(withAnswer(auto, { use: 'work' }, 'young', 'maybe')).toEqual({ use: 'work' })
  })
})

describe('buildDiagnosis', () => {
  const diagnosis = buildDiagnosis(insuranceOf('auto'), auto, autoAnswers)

  it('cites the answers behind each coverage, merging repeated coverages', () => {
    expect(diagnosis.coverages.map((coverage) => [coverage.id, coverage.reasons.length])).toEqual([
      ['rental', 1],
      ['thirdParty', 2],
    ])
    expect(diagnosis.coverages.map((coverage) => coverageReason(coverage))).toEqual([
      'Porque você depende do carro para trabalhar.',
      'Porque alguém de 18 a 25 anos também dirige o carro e você se preocupa em causar danos a outras pessoas numa batida.',
    ])
  })

  it('ties each price factor to its answer', () => {
    expect(diagnosis.factors.map((factor) => answerLabel(factor.answer))).toEqual([
      'Uso: Trabalho',
      'Condutor de 18 a 25 anos: Sim',
      'Seguro atual: Sim, quero renovar',
    ])
  })

  it('adds the documents asked by the answers to the checklist', () => {
    expect(diagnosis.checklist).toEqual([
      ...auto.checklist,
      'Apólice atual, que mostra a sua classe de bônus',
    ])
  })
})

describe('quizPrefill', () => {
  it('maps the answers to the quote form fields', () => {
    expect(quizPrefill(auto, autoAnswers)).toEqual({
      use: 'Trabalho',
      young: 'Sim',
      insured: 'Sim, renovação',
    })
  })

  it('leaves out questions without a matching field', () => {
    expect(quizPrefill(diversos, { which: 'bike', riding: 'city' })).toEqual({ which: 'Bike' })
  })
})

describe('quizMessage', () => {
  it('summarizes the diagnosis without repeating the prefilled fields', () => {
    const diagnosis = buildDiagnosis(insuranceOf('auto'), auto, autoAnswers)

    expect(quizMessage(diagnosis, answeredQuestions(auto, autoAnswers))).toBe(
      [
        'Fiz o diagnóstico de Auto no site.',
        'Maior preocupação: Causar dano a outra pessoa',
        'Coberturas para conversar: Carro reserva; Danos a terceiros (RCF).',
      ].join('\n'),
    )
  })
})

describe('joinPhrases', () => {
  it('joins phrases the Portuguese way', () => {
    expect(joinPhrases([])).toBe('')
    expect(joinPhrases(['a'])).toBe('a')
    expect(joinPhrases(['a', 'b'])).toBe('a e b')
    expect(joinPhrases(['a', 'b', 'c'])).toBe('a, b e c')
  })

  it('joins phrases the English way for English pages', () => {
    expect(joinPhrases(['a', 'b'], 'en')).toBe('a and b')
    expect(joinPhrases(['a', 'b', 'c'], 'en')).toBe('a, b, and c')
  })
})

describe('diagnosisCountLabel', () => {
  it('counts the answers on the sheet', () => {
    expect(diagnosisCountLabel(0)).toBe('Nenhuma resposta anotada')
    expect(diagnosisCountLabel(1)).toBe('1 resposta anotada')
    expect(diagnosisCountLabel(3)).toBe('3 respostas anotadas')
  })

  it('uses the copy it receives', () => {
    expect(diagnosisCountLabel(0, en.quiz)).toBe('No answers yet')
    expect(diagnosisCountLabel(2, en.quiz)).toBe('2 answers noted')
  })
})

describe('questionProgressLabel', () => {
  it('numbers the steps from one', () => {
    expect(questionProgressLabel(0, 5)).toBe('Pergunta 1 de 5')
    expect(questionProgressLabel(4, 5)).toBe('Pergunta 5 de 5')
  })

  it('omits the total while it is still unknown', () => {
    expect(questionProgressLabel(0)).toBe('Pergunta 1')
  })

  it('uses the copy it receives', () => {
    expect(questionProgressLabel(1, 4, en.quiz)).toBe('Question 2 of 4')
    expect(questionProgressLabel(1, undefined, en.quiz)).toBe('Question 2')
  })
})

describe('optionLetter', () => {
  it('letters the options from A', () => {
    expect(optionLetter(0)).toBe('A')
    expect(optionLetter(3)).toBe('D')
  })
})

describe('quizStartStep', () => {
  it('skips the line step when the quiz starts on a known line', () => {
    expect(quizStartStep('auto')).toBe(1)
  })

  it('starts on the line step without a known line', () => {
    expect(quizStartStep(undefined)).toBe(0)
    expect(quizStartStep('barco')).toBe(0)
  })
})

describe('lineFeedback', () => {
  it('names the chosen line', () => {
    expect(lineFeedback('Auto')).toBe('Vamos analisar o ramo Auto.')
    expect(lineFeedback('Truck', en.quiz)).toBe('Let’s look at Truck insurance.')
  })
})

describe('localized quiz lines', () => {
  it('finds lines in the list it receives', () => {
    const lines = quizLines.map((line) => ({ ...line, checklist: [] }))

    expect(quizLineFor('auto', lines)?.checklist).toEqual([])
    expect(quizStartStep('auto', [])).toBe(0)
  })

  it('explains a coverage with the copy and the list format of the page', () => {
    const coverage = { id: 'rental', name: 'Rental car', description: '', reasons: ['a', 'b'] }

    expect(coverageReason(coverage, en.quiz, 'en')).toBe('Because a and b.')
  })
})
