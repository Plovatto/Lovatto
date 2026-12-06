import type { FaqItem } from '@/data/faq'
import type { Insurance } from '@/data/insurances'
import type { SectionLink } from '@/data/navigation'
import type { QuizLine, QuizOption, QuizQuestion } from '@/data/quiz'
import type { QuoteExtraField, QuoteExtraFieldMap } from '@/data/quote-fields'
import type { Review } from '@/data/reviews'
import type { Step } from '@/data/steps'
import type {
  ContentCopy,
  QuizCopy,
  QuizLineCopy,
  QuizOptionCopy,
  QuizQuestionCopy,
  QuoteFieldCopy,
} from '@/i18n/content-types'

export function localizeInsurances(
  items: readonly Insurance[],
  copy: ContentCopy['insurances'],
): Insurance[] {
  return items.map((item) => ({ ...item, ...copy[item.slug] }))
}

export function localizeNavLinks(
  links: readonly SectionLink[],
  labels: ContentCopy['navigation']['links'],
): SectionLink[] {
  return links.map((link) => ({ ...link, label: labels[link.href] ?? link.label }))
}

export function localizeSteps(steps: readonly Step[], copy: ContentCopy['steps']): Step[] {
  return steps.map((step) => ({ ...step, ...copy[step.number] }))
}

export function localizeFaq(items: readonly FaqItem[], copy: ContentCopy['faq']): FaqItem[] {
  return items.map((item, index) => copy[index] ?? item)
}

export function localizeReviews(
  reviews: readonly Review[],
  texts: ContentCopy['reviews']['texts'],
): Review[] {
  return reviews.map((review) => ({ ...review, text: texts[review.id] ?? review.text }))
}

function localizeQuoteField(
  field: QuoteExtraField,
  copy: QuoteFieldCopy | undefined,
): QuoteExtraField {
  if (!copy) {
    return field
  }

  const placeholder = copy.placeholder === undefined ? {} : { placeholder: copy.placeholder }

  if (field.kind === 'select' || field.kind === 'choice') {
    const optionLabels = copy.options === undefined ? {} : { optionLabels: copy.options }

    return { ...field, label: copy.label, ...optionLabels }
  }

  return { ...field, label: copy.label, ...placeholder }
}

export function localizeQuoteFields(
  fields: QuoteExtraFieldMap,
  copy: ContentCopy['quoteFields'],
): QuoteExtraFieldMap {
  return Object.fromEntries(
    Object.entries(fields).map(([slug, list]) => [
      slug,
      list.map((field) => localizeQuoteField(field, copy[slug]?.[field.id])),
    ]),
  )
}

function localizeOption(option: QuizOption, copy: QuizOptionCopy | undefined): QuizOption {
  if (!copy) {
    return option
  }

  const covers = option.covers?.map((cover) => ({
    ...cover,
    because: copy.because?.[cover.coverage] ?? cover.because,
  }))

  return {
    ...option,
    label: copy.label,
    consequence: copy.consequence,
    ...(covers === undefined ? {} : { covers }),
    ...(copy.factor === undefined ? {} : { factor: copy.factor }),
    ...(copy.checklist === undefined ? {} : { checklist: copy.checklist }),
  }
}

function localizeQuestion(
  question: QuizQuestion,
  copy: QuizQuestionCopy | undefined,
): QuizQuestion {
  if (!copy) {
    return question
  }

  return {
    ...question,
    tag: copy.tag,
    title: copy.title,
    hint: copy.hint,
    options: question.options.map((option) => localizeOption(option, copy.options[option.id])),
  }
}

function localizeQuizLine(line: QuizLine, copy: QuizLineCopy | undefined): QuizLine {
  if (!copy) {
    return line
  }

  return {
    ...line,
    coverages: Object.fromEntries(
      Object.entries(line.coverages).map(([id, coverage]) => [id, copy.coverages[id] ?? coverage]),
    ),
    questions: line.questions.map((question) =>
      localizeQuestion(question, copy.questions[question.id]),
    ),
    checklist: copy.checklist,
  }
}

export function localizeQuizLines(lines: readonly QuizLine[], copy: QuizCopy): QuizLine[] {
  return lines.map((line) => localizeQuizLine(line, copy[line.slug]))
}
