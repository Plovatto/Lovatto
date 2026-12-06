import { describe, expect, it } from 'vitest'

import { faqItems } from '@/data/faq'
import { insurances } from '@/data/insurances'
import { navLinks } from '@/data/navigation'
import { quizLines } from '@/data/quiz'
import { quoteExtraFields } from '@/data/quote-fields'
import { reviews } from '@/data/reviews'
import { steps } from '@/data/steps'
import { en } from '@/i18n/en'
import { enContent } from '@/i18n/en-content'
import { enQuiz } from '@/i18n/en-quiz'
import { pt } from '@/i18n/pt'

function leaves(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') {
    return [[path, value]]
  }

  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      leaves(child, path ? `${path}.${key}` : key),
    )
  }

  return []
}

function placeholders(text: string): string[] {
  return [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1] ?? '').sort()
}

function sortedKeys(record: object): string[] {
  return Object.keys(record).sort()
}

describe('English dictionary', () => {
  const english = new Map(leaves(en))

  it('translates every Portuguese string with the same placeholders', () => {
    for (const [path, text] of leaves(pt)) {
      const translation = english.get(path)

      expect(translation, path).toBeTruthy()
      expect(placeholders(translation ?? ''), path).toEqual(placeholders(text))
    }

    expect(english.size).toBe(leaves(pt).length)
  })
})

describe('English content', () => {
  it('has no empty strings', () => {
    for (const [path, text] of [...leaves(enContent), ...leaves(enQuiz)]) {
      expect(text.trim(), path).not.toBe('')
    }
  })

  it('covers every insurance line', () => {
    expect(sortedKeys(enContent.insurances)).toEqual(insurances.map((item) => item.slug).sort())
  })

  it('covers every navigation link', () => {
    expect(sortedKeys(enContent.navigation.links)).toEqual(navLinks.map((link) => link.href).sort())
  })

  it('covers every step with the same fields', () => {
    expect(sortedKeys(enContent.steps)).toEqual(steps.map((step) => step.number).sort())

    for (const step of steps) {
      expect(enContent.steps[step.number]?.fields.length, step.number).toBe(step.fields.length)
    }
  })

  it('covers every question of the FAQ', () => {
    expect(enContent.faq).toHaveLength(faqItems.length)
  })

  it('translates every review', () => {
    expect(sortedKeys(enContent.reviews.texts)).toEqual(reviews.map((review) => review.id).sort())
  })

  it('covers every quote field with matching placeholders and options', () => {
    expect(sortedKeys(enContent.quoteFields)).toEqual(sortedKeys(quoteExtraFields))

    for (const [slug, fields] of Object.entries(quoteExtraFields)) {
      const copy = enContent.quoteFields[slug] ?? {}

      expect(sortedKeys(copy), slug).toEqual(fields.map((field) => field.id).sort())

      for (const field of fields) {
        const fieldCopy = copy[field.id]
        const name = `${slug}.${field.id}`
        const hasPlaceholder = 'placeholder' in field && field.placeholder !== undefined
        const options = 'options' in field ? field.options.length : undefined

        expect(fieldCopy?.placeholder !== undefined, name).toBe(hasPlaceholder)
        expect(fieldCopy?.options?.length, name).toBe(options)
      }
    }
  })
})

describe('English quiz', () => {
  it('covers every line', () => {
    expect(sortedKeys(enQuiz)).toEqual(quizLines.map((line) => line.slug).sort())
  })

  it('mirrors every coverage, question, option and checklist', () => {
    for (const line of quizLines) {
      const copy = enQuiz[line.slug]

      expect(copy, line.slug).toBeDefined()
      expect(sortedKeys(copy?.coverages ?? {}), line.slug).toEqual(sortedKeys(line.coverages))
      expect(copy?.checklist.length, line.slug).toBe(line.checklist.length)
      expect(sortedKeys(copy?.questions ?? {}), line.slug).toEqual(
        line.questions.map((question) => question.id).sort(),
      )

      for (const question of line.questions) {
        const questionCopy = copy?.questions[question.id]
        const questionPath = `${line.slug}.${question.id}`

        expect(sortedKeys(questionCopy?.options ?? {}), questionPath).toEqual(
          question.options.map((option) => option.id).sort(),
        )

        for (const option of question.options) {
          const optionCopy = questionCopy?.options[option.id]
          const optionPath = `${questionPath}.${option.id}`

          expect(sortedKeys(optionCopy?.because ?? {}), optionPath).toEqual(
            (option.covers ?? []).map((cover) => cover.coverage).sort(),
          )
          expect(optionCopy?.factor === undefined, optionPath).toBe(option.factor === undefined)
          expect(optionCopy?.checklist?.length, optionPath).toBe(option.checklist?.length)
        }
      }
    }
  })
})
