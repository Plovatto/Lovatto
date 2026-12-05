import { insurances } from '@/data/insurances'
import { type QuoteExtraField, quoteExtraFields } from '@/data/quote-fields'
import { isValidPhone } from '@/lib/phone-mask'

export const CEP_DIGITS = 8
const CEP_PREFIX_DIGITS = 5
const DEFAULT_TEXT_MAX_LENGTH = 80

export interface QuoteValues {
  name: string
  phone: string
  insurance: string
  message: string
  consent: boolean
  extras: Readonly<Record<string, string>>
}

export type QuoteField = 'name' | 'phone' | 'insurance' | 'consent'
export type QuoteErrors = Partial<Record<QuoteField, string>>

export interface QuoteStep {
  id: 'you' | 'insurance' | 'send'
  label: string
  fields: readonly QuoteField[]
}

export const quoteSteps: readonly QuoteStep[] = [
  { id: 'you', label: 'Você', fields: ['name', 'phone', 'insurance'] },
  { id: 'insurance', label: 'Seu seguro', fields: [] },
  { id: 'send', label: 'Enviar', fields: ['consent'] },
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

export function extraFieldsFor(insurance: string): readonly QuoteExtraField[] {
  return quoteExtraFields[insurance] ?? []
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

export function validateQuote(values: QuoteValues): QuoteErrors {
  const errors: QuoteErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Conte como podemos te chamar.'
  }

  if (!isValidPhone(values.phone)) {
    errors.phone = 'Informe um WhatsApp válido com DDD.'
  }

  if (!isInsuranceSlug(values.insurance)) {
    errors.insurance = 'Escolha o tipo de seguro.'
  }

  if (!values.consent) {
    errors.consent = 'Aceite a Política de Privacidade para continuar.'
  }

  return errors
}

export function firstInvalidField(errors: QuoteErrors): QuoteField | undefined {
  return quoteFieldOrder.find((field) => errors[field] !== undefined)
}

export function stepErrors(values: QuoteValues, step: number): QuoteErrors {
  const errors = validateQuote(values)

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
