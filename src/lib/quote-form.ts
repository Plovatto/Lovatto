import { insurances } from '@/data/insurances'
import {
  type QuoteExtraField,
  type QuoteExtraFieldMap,
  quoteExtraFields,
} from '@/data/quote-fields'
import type { Dictionary } from '@/i18n/dictionary'
import { formatCopy } from '@/i18n/format'
import { pt } from '@/i18n/pt'
import { isValidPhone } from '@/lib/phone-mask'

export type QuoteErrorMessages = Dictionary['quote']['errors']

export const CEP_DIGITS = 8
const CEP_PREFIX_DIGITS = 5
const DEFAULT_TEXT_MAX_LENGTH = 80
const MIN_LETTERS = 2
const MIN_TEXT_LENGTH = 2
const LETTER = /\p{L}/gu
const NAME_PATTERN = /^\p{L}[\p{L}\s'’.-]*$/u
const REPEATED_CHARACTER = /(.)\1{3,}/u
const REPEATED_DIGITS = /^(\d)\1+$/
const REPEATED_RUN = /(.)\1{7,}/u

export interface QuoteValues {
  name: string
  phone: string
  insurance: string
  message: string
  consent: boolean
  extras: Readonly<Record<string, string>>
}

export type QuoteField = 'name' | 'phone' | 'insurance' | 'extras' | 'message' | 'consent'
export type QuoteErrors = Partial<Record<QuoteField, string>>

export interface QuoteStep {
  id: keyof Dictionary['quote']['steps']
  fields: readonly QuoteField[]
}

export const quoteSteps: readonly QuoteStep[] = [
  { id: 'you', fields: ['name', 'phone', 'insurance'] },
  { id: 'insurance', fields: ['extras', 'message'] },
  { id: 'send', fields: ['consent'] },
]

export const insuranceStep = quoteSteps.findIndex((step) => step.id === 'insurance')
export const lastQuoteStep = quoteSteps.length - 1

export const quoteFieldOrder: readonly QuoteField[] = quoteSteps.flatMap((step) => step.fields)

export const emptyQuoteValues: QuoteValues = {
  name: '',
  phone: '',
  insurance: '',
  message: '',
  consent: false,
  extras: {},
}

export function isInsuranceSlug(value: string): boolean {
  return insurances.some((insurance) => insurance.slug === value)
}

export function extraFieldsFor(
  insurance: string,
  fields: QuoteExtraFieldMap = quoteExtraFields,
): readonly QuoteExtraField[] {
  return fields[insurance] ?? []
}

export function optionLabel(field: QuoteExtraField, value: string): string {
  if (field.kind !== 'select' && field.kind !== 'choice') {
    return value
  }

  return field.optionLabels?.[field.options.indexOf(value)] ?? value
}

export function maskCep(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, CEP_DIGITS)

  if (digits.length <= CEP_PREFIX_DIGITS) {
    return digits
  }

  return `${digits.slice(0, CEP_PREFIX_DIGITS)}-${digits.slice(CEP_PREFIX_DIGITS)}`
}

export function maskExtraValue(field: QuoteExtraField, raw: string): string {
  switch (field.kind) {
    case 'number':
      return raw.replace(/\D/g, '').slice(0, field.maxLength)
    case 'cep':
      return maskCep(raw)
    case 'text':
      return raw.slice(0, field.maxLength ?? DEFAULT_TEXT_MAX_LENGTH)
    case 'select':
    case 'choice':
      return raw
  }
}

export function withInsurance(values: QuoteValues, insurance: string): QuoteValues {
  if (values.insurance === insurance) {
    return values
  }

  return { ...values, insurance, extras: {} }
}

export function withExtraAnswer(
  values: QuoteValues,
  field: QuoteExtraField,
  raw: string,
): QuoteValues {
  return { ...values, extras: { ...values.extras, [field.id]: maskExtraValue(field, raw) } }
}

export function withExtraAnswers(
  values: QuoteValues,
  answers: Readonly<Record<string, string>>,
): QuoteValues {
  return extraFieldsFor(values.insurance).reduce((current, field) => {
    const answer = answers[field.id]

    return answer === undefined ? current : withExtraAnswer(current, field, answer)
  }, values)
}

function letterCount(value: string): number {
  return value.match(LETTER)?.length ?? 0
}

function looksLikeNoise(value: string): boolean {
  return REPEATED_CHARACTER.test(value.toLowerCase())
}

function isMeaningfulText(value: string, minLetters: number): boolean {
  return (
    letterCount(value) >= minLetters && value.length >= MIN_TEXT_LENGTH && !looksLikeNoise(value)
  )
}

export function nameError(
  name: string,
  messages: QuoteErrorMessages = pt.quote.errors,
): string | undefined {
  const value = name.trim()

  if (letterCount(value) < MIN_LETTERS) {
    return messages.nameMissing
  }

  if (!NAME_PATTERN.test(value)) {
    return messages.nameLetters
  }

  return looksLikeNoise(value) ? messages.nameCheck : undefined
}

function numberError(
  value: string,
  min: number,
  max: number,
  messages: QuoteErrorMessages,
): string | undefined {
  const number = Number(value)

  return Number.isInteger(number) && number >= min && number <= max
    ? undefined
    : formatCopy(messages.number, { min, max })
}

export function extraFieldError(
  field: QuoteExtraField,
  raw: string,
  messages: QuoteErrorMessages = pt.quote.errors,
): string | undefined {
  const value = raw.trim()

  if (!value) {
    return undefined
  }

  switch (field.kind) {
    case 'cep': {
      const digits = value.replace(/\D/g, '')

      return digits.length === CEP_DIGITS && !REPEATED_DIGITS.test(digits)
        ? undefined
        : messages.cep
    }
    case 'number':
      return numberError(value, field.min ?? 1, field.max ?? 10 ** field.maxLength - 1, messages)
    case 'text':
      return isMeaningfulText(value, field.minLetters ?? MIN_LETTERS) ? undefined : messages.text
    case 'select':
    case 'choice':
      return field.options.includes(value) ? undefined : messages.choice
  }
}

export function messageError(
  message: string,
  messages: QuoteErrorMessages = pt.quote.errors,
): string | undefined {
  const value = message.trim()

  if (!value) {
    return undefined
  }

  return letterCount(value) >= MIN_LETTERS && !REPEATED_RUN.test(value.toLowerCase())
    ? undefined
    : messages.message
}

export function extraErrors(
  values: QuoteValues,
  messages: QuoteErrorMessages = pt.quote.errors,
): Record<string, string> {
  return Object.fromEntries(
    extraFieldsFor(values.insurance).flatMap((field) => {
      const message = extraFieldError(field, values.extras[field.id] ?? '', messages)

      return message === undefined ? [] : [[field.id, message]]
    }),
  )
}

export function validateQuote(
  values: QuoteValues,
  messages: QuoteErrorMessages = pt.quote.errors,
): QuoteErrors {
  const errors: QuoteErrors = {}
  const invalidName = nameError(values.name, messages)

  if (invalidName) {
    errors.name = invalidName
  }

  if (!isValidPhone(values.phone)) {
    errors.phone = messages.phone
  }

  if (!isInsuranceSlug(values.insurance)) {
    errors.insurance = messages.insurance
  }

  if (Object.keys(extraErrors(values, messages)).length > 0) {
    errors.extras = messages.extras
  }

  const invalidMessage = messageError(values.message, messages)

  if (invalidMessage) {
    errors.message = invalidMessage
  }

  if (!values.consent) {
    errors.consent = messages.consent
  }

  return errors
}

export function firstInvalidField(errors: QuoteErrors): QuoteField | undefined {
  return quoteFieldOrder.find((field) => errors[field] !== undefined)
}

export function stepErrors(
  values: QuoteValues,
  step: number,
  messages: QuoteErrorMessages = pt.quote.errors,
): QuoteErrors {
  const errors = validateQuote(values, messages)

  return (quoteSteps[step]?.fields ?? []).reduce<QuoteErrors>((found, field) => {
    const message = errors[field]

    return message === undefined ? found : { ...found, [field]: message }
  }, {})
}

function isStepValid(values: QuoteValues, step: number): boolean {
  return firstInvalidField(stepErrors(values, step)) === undefined
}

export function reachableStep(values: QuoteValues, target: number): number {
  const blocking = quoteSteps.slice(0, target).findIndex((_, step) => !isStepValid(values, step))

  return blocking === -1 ? target : blocking
}

export function stepOfField(field: QuoteField): number {
  return quoteSteps.findIndex((step) => step.fields.includes(field))
}

export function withPassedSteps(
  passed: ReadonlySet<number>,
  from: number,
  to: number,
): ReadonlySet<number> {
  const next = new Set(passed)

  for (let step = from; step < to; step += 1) {
    next.add(step)
  }

  return next
}

export function isStepDone(
  values: QuoteValues,
  passed: ReadonlySet<number>,
  step: number,
): boolean {
  return passed.has(step) && isStepValid(values, step)
}
