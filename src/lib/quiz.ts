import type { Insurance } from '@/data/insurances'
import {
  type QuizCoverage,
  type QuizLine,
  type QuizOption,
  type QuizQuestion,
  quizLines,
} from '@/data/quiz'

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

export function quizLineFor(slug: string): QuizLine | undefined {
  return quizLines.find((line) => line.slug === slug)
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

export function joinPhrases(phrases: readonly string[]): string {
  const last = phrases[phrases.length - 1] ?? ''

  return phrases.length > 1 ? `${phrases.slice(0, -1).join(', ')} e ${last}` : last
}

export function coverageReason(coverage: DiagnosisCoverage): string {
  return `Porque ${joinPhrases(coverage.reasons)}.`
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

export function quizMessage(diagnosis: Diagnosis, answered: readonly QuizAnswer[]): string {
  return [
    `Fiz o diagnóstico de ${diagnosis.insurance.name} no site.`,
    ...answered.filter(({ question }) => !question.quoteField).map(answerLabel),
    `Coberturas para conversar: ${diagnosis.coverages.map((coverage) => coverage.name).join('; ')}.`,
  ].join('\n')
}

export function diagnosisCountLabel(count: number): string {
  if (count === 0) {
    return 'Nenhuma resposta anotada'
  }

  return count === 1 ? '1 resposta anotada' : `${count} respostas anotadas`
}

export function questionProgressLabel(index: number, total?: number): string {
  return total === undefined ? `Pergunta ${index + 1}` : `Pergunta ${index + 1} de ${total}`
}

export function optionLetter(index: number): string {
  return String.fromCharCode(65 + index)
}

export function quizStartStep(slug: string | undefined): number {
  return slug !== undefined && quizLineFor(slug) ? 1 : 0
}

export function lineFeedback(name: string): string {
  return `Vamos analisar o ramo ${name}.`
}
