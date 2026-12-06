import { describe, expect, it } from 'vitest'

import { faqItems } from '@/data/faq'
import { insurances } from '@/data/insurances'
import { navLinks } from '@/data/navigation'
import { type QuizOption, quizLines } from '@/data/quiz'
import { quoteExtraFields } from '@/data/quote-fields'
import { reviews } from '@/data/reviews'
import { steps } from '@/data/steps'
import { enContent } from '@/i18n/en-content'
import { enQuiz } from '@/i18n/en-quiz'
import {
  localizeFaq,
  localizeInsurances,
  localizeNavLinks,
  localizeQuizLines,
  localizeQuoteFields,
  localizeReviews,
  localizeSteps,
} from '@/i18n/localize'

describe('localizeInsurances', () => {
  it('translates the copy and keeps slugs and icons', () => {
    const [first] = localizeInsurances(insurances, enContent.insurances)

    expect(first).toEqual({ ...insurances[0], ...enContent.insurances.auto })
    expect(localizeInsurances(insurances, {})).toEqual(insurances)
  })
})

describe('localizeNavLinks', () => {
  it('translates the labels and keeps the anchors', () => {
    const links = localizeNavLinks(navLinks, enContent.navigation.links)

    expect(links.map((link) => link.href)).toEqual(navLinks.map((link) => link.href))
    expect(links[0]?.label).toBe('Insurance')
  })
})

describe('localizeSteps, localizeFaq and localizeReviews', () => {
  it('keep order, numbers, ids and authors', () => {
    const localizedSteps = localizeSteps(steps, enContent.steps)
    const localizedReviews = localizeReviews(reviews, enContent.reviews.texts)

    expect(localizedSteps.map((step) => step.number)).toEqual(steps.map((step) => step.number))
    expect(localizedSteps[0]?.title).toBe('Choose your insurance')
    expect(localizeFaq(faqItems, enContent.faq)).toEqual(enContent.faq)
    expect(localizedReviews.map((review) => review.author)).toEqual(
      reviews.map((review) => review.author),
    )
    expect(localizedReviews[0]?.text).toBe(enContent.reviews.texts[reviews[0]?.id ?? ''])
  })
})

describe('localizeQuoteFields', () => {
  const fields = localizeQuoteFields(quoteExtraFields, enContent.quoteFields)

  it('keeps ids, kinds and option values', () => {
    for (const [slug, list] of Object.entries(quoteExtraFields)) {
      const localized = fields[slug] ?? []

      expect(localized.map((field) => [field.id, field.kind])).toEqual(
        list.map((field) => [field.id, field.kind]),
      )
      localized.forEach((field, index) => {
        const original = list[index]

        if ('options' in field && original && 'options' in original) {
          expect(field.options).toEqual(original.options)
          expect(field.optionLabels).toHaveLength(original.options.length)
        }
      })
    }
  })

  it('translates labels and placeholders', () => {
    const model = fields.moto?.find((field) => field.id === 'model')

    expect(model).toMatchObject({ label: 'Make and model', placeholder: 'e.g. CG 160' })
  })
})

describe('localizeQuizLines', () => {
  const lines = localizeQuizLines(quizLines, enQuiz)
  const coveredIds = (option: QuizOption) => option.covers?.map((cover) => cover.coverage)

  it('keeps the logic of every line', () => {
    lines.forEach((line, lineIndex) => {
      const original = quizLines[lineIndex]

      expect(line.slug).toBe(original?.slug)
      line.questions.forEach((question, questionIndex) => {
        const source = original?.questions[questionIndex]

        expect(question.id).toBe(source?.id)
        expect(question.showWhen).toEqual(source?.showWhen)
        expect(question.quoteField).toBe(source?.quoteField)
        expect(question.options.map((option) => [option.id, option.quoteValue])).toEqual(
          source?.options.map((option) => [option.id, option.quoteValue]),
        )
        expect(question.options.map(coveredIds)).toEqual(source?.options.map(coveredIds))
      })
    })
  })

  it('translates the visible text', () => {
    const auto = lines.find((line) => line.slug === 'auto')
    const first = auto?.questions[0]

    expect(first?.title).toBe(enQuiz.auto?.questions[first?.id ?? '']?.title)
    expect(auto?.checklist).toEqual(enQuiz.auto?.checklist)
  })
})
