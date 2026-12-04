import { insurances } from '@/data/insurances'
import { isValidPhone } from '@/lib/phone-mask'

export interface QuoteValues {
  name: string
  phone: string
  insurance: string
  message: string
  consent: boolean
}

export type QuoteField = 'name' | 'phone' | 'insurance' | 'consent'
export type QuoteErrors = Partial<Record<QuoteField, string>>

export const quoteFieldOrder: readonly QuoteField[] = ['name', 'phone', 'insurance', 'consent']

export const emptyQuoteValues: QuoteValues = {
  name: '',
  phone: '',
  insurance: '',
  message: '',
  consent: false,
}

export function isInsuranceSlug(value: string): boolean {
  return insurances.some((insurance) => insurance.slug === value)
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
