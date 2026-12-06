import type { Insurance } from '@/data/insurances'
import {
  type QuizCoverage,
  type QuizLine,
  type QuizOption,
  type QuizQuestion,
  quizLines,
} from '@/data/quiz'
import type { Dictionary } from '@/i18n/dictionary'
import { formatCopy, pluralCopy } from '@/i18n/format'
import { localeSettings } from '@/i18n/locales'
import { pt } from '@/i18n/pt'

export type QuizUiCopy = Dictionary['quiz']

const defaultLang = localeSettings.pt.htmlLang

export type QuizAnswers = Readonly<Record<string, string>>

export interface QuizAnswer {
  question: QuizQuestion
  option: QuizOption
}

export interface DiagnosisCoverage extends QuizCoverage {
  id: string
  reasons: readonly string[]
}

export interface DiagnosisFactor {
  text: string
  answer: QuizAnswer
}

export interface Diagnosis {
  insurance: Insurance
  coverages: readonly DiagnosisCoverage[]
  factors: readonly DiagnosisFactor[]
  checklist: readonly string[]
}

export function quizLineFor(
  slug: string,
  lines: readonly QuizLine[] = quizLines,
): QuizLine | undefined {
  return lines.find((line) => line.slug === slug)
}

export function visibleQuestions(line: QuizLine, answers: QuizAnswers): QuizQuestion[] {
  const visible: QuizQuestion[] = []

  for (const question of line.questions) {
    const condition = question.showWhen
    const shown =
      !condition ||
      (visible.some((item) => item.id === condition.questionId) &&
        condition.optionIds.includes(answers[condition.questionId] ?? ''))

    if (shown) {
      visible.push(question)
    }
  }

  return visible
}

export function answeredQuestions(line: QuizLine, answers: QuizAnswers): QuizAnswer[] {
  return visibleQuestions(line, answers).flatMap((question) => {
    const option = question.options.find((item) => item.id === answers[question.id])

    return option ? [{ question, option }] : []
  })
}

export function withAnswer(
  line: QuizLine,
  answers: QuizAnswers,
  questionId: string,
  optionId: string,
): QuizAnswers {
  const next = { ...answers, [questionId]: optionId }

  return Object.fromEntries(
    answeredQuestions(line, next).map(({ question, option }): [string, string] => [
      question.id,
      option.id,
    ]),
  )
}

function unique(items: readonly string[]): string[] {
  return [...new Set(items)]
}

export function buildDiagnosis(
  insurance: Insurance,
  line: QuizLine,
  answers: QuizAnswers,
): Diagnosis {
  const answered = answeredQuestions(line, answers)
  const reasons = new Map<string, string[]>()

  for (const { option } of answered) {
    for (const { coverage, because } of option.covers ?? []) {
      reasons.set(coverage, unique([...(reasons.get(coverage) ?? []), because]))
    }
  }

  return {
    insurance,
    coverages: [...reasons].flatMap(([id, coverageReasons]) => {
      const coverage = line.coverages[id]

      return coverage ? [{ id, ...coverage, reasons: coverageReasons }] : []
    }),
    factors: answered.flatMap((answer) =>
      answer.option.factor ? [{ text: answer.option.factor, answer }] : [],
    ),
    checklist: unique([
      ...line.checklist,
      ...answered.flatMap(({ option }) => option.checklist ?? []),
    ]),
  }
}

export function joinPhrases(phrases: readonly string[], lang: string = defaultLang): string {
  return new Intl.ListFormat(lang, { style: 'long', type: 'conjunction' }).format(phrases)
}

export function coverageReason(
  coverage: DiagnosisCoverage,
  copy: QuizUiCopy = pt.quiz,
  lang: string = defaultLang,
): string {
  return formatCopy(copy.result.reason, { reasons: joinPhrases(coverage.reasons, lang) })
}

export function answerLabel({ question, option }: QuizAnswer): string {
  return `${question.tag}: ${option.label}`
}

export function quizPrefill(line: QuizLine, answers: QuizAnswers): Record<string, string> {
  return Object.fromEntries(
    answeredQuestions(line, answers).flatMap(({ question, option }): [string, string][] =>
      question.quoteField && option.quoteValue ? [[question.quoteField, option.quoteValue]] : [],
    ),
  )
}

export function quizMessage(
  diagnosis: Diagnosis,
  answered: readonly QuizAnswer[],
  copy: QuizUiCopy = pt.quiz,
): string {
  const coverages = diagnosis.coverages.map((coverage) => coverage.name).join('; ')

  return [
    formatCopy(copy.message.intro, { name: diagnosis.insurance.name }),
    ...answered.filter(({ question }) => !question.quoteField).map(answerLabel),
    formatCopy(copy.message.coverages, { coverages }),
  ].join('\n')
}

export function diagnosisCountLabel(count: number, copy: QuizUiCopy = pt.quiz): string {
  return pluralCopy(copy.sheet.count, count)
}

export function questionProgressLabel(
  index: number,
  total?: number,
  copy: QuizUiCopy = pt.quiz,
): string {
  const position = index + 1

  return total === undefined
    ? formatCopy(copy.question, { position })
    : formatCopy(copy.questionOf, { position, total })
}

export function optionLetter(index: number): string {
  return String.fromCharCode(65 + index)
}

export function quizStartStep(
  slug: string | undefined,
  lines: readonly QuizLine[] = quizLines,
): number {
  return slug !== undefined && quizLineFor(slug, lines) ? 1 : 0
}

export function lineFeedback(name: string, copy: QuizUiCopy = pt.quiz): string {
  return formatCopy(copy.lineFeedback, { name })
}
