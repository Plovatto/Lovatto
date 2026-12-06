import type { Insurance } from '@/data/insurances'
import type { QuizCoverage } from '@/data/quiz'
import type { StepField } from '@/data/steps'

export type InsuranceCopy = Pick<Insurance, 'name' | 'description' | 'benefit'>

export interface StepCopy {
  title: string
  description: string
  stamp: string
  fields: readonly StepField[]
}

export interface FaqItemCopy {
  question: string
  answer: string
}

export interface QuoteFieldCopy {
  label: string
  placeholder?: string
  options?: readonly string[]
}

export interface QuizOptionCopy {
  label: string
  consequence: string
  because?: Readonly<Record<string, string>>
  factor?: string
  checklist?: readonly string[]
}

export interface QuizQuestionCopy {
  tag: string
  title: string
  hint: string
  options: Readonly<Record<string, QuizOptionCopy>>
}

export interface QuizLineCopy {
  coverages: Readonly<Record<string, QuizCoverage>>
  questions: Readonly<Record<string, QuizQuestionCopy>>
  checklist: readonly string[]
}

export type QuizCopy = Readonly<Record<string, QuizLineCopy>>

export interface ContentCopy {
  insurances: Readonly<Record<string, InsuranceCopy>>
  navigation: {
    links: Readonly<Record<string, string>>
    cta: string
  }
  steps: Readonly<Record<string, StepCopy>>
  faq: readonly FaqItemCopy[]
  quoteFields: Readonly<Record<string, Readonly<Record<string, QuoteFieldCopy>>>>
  reviews: {
    translatedNote: string
    texts: Readonly<Record<string, string>>
  }
  contact: {
    hours: string
    whatsappMessage: string
    claimsLabel: string
  }
}
