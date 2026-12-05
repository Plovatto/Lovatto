import { contact } from '@/data/contact'
import { insurances } from '@/data/insurances'
import type { QuoteExtraField } from '@/data/quote-fields'
import { CEP_DIGITS, type QuoteValues, extraFieldsFor } from '@/lib/quote-form'
import { whatsappUrl } from '@/lib/whatsapp'

export function cleanExtraAnswer(field: QuoteExtraField, raw: string): string {
  const value = raw.trim().replace(/\s+/g, ' ')

  if (!value) {
    return ''
  }

  switch (field.kind) {
    case 'cep':
      return value.replace(/\D/g, '').length === CEP_DIGITS ? value : ''
    case 'select':
    case 'choice':
      return field.options.includes(value) ? value : ''
    case 'text':
    case 'number':
      return value
  }
}

export interface ExtraAnswerEntry {
  label: string
  value: string
}

export function extraAnswerEntries(
  fields: readonly QuoteExtraField[],
  answers: Readonly<Record<string, string>>,
): ExtraAnswerEntry[] {
  return fields.flatMap((field) => {
    const value = cleanExtraAnswer(field, answers[field.id] ?? '')

    return value ? [{ label: field.label.replace(/\?$/, ''), value }] : []
  })
}

export function extraAnswerLines(
  fields: readonly QuoteExtraField[],
  answers: Readonly<Record<string, string>>,
): string[] {
  return extraAnswerEntries(fields, answers).map(({ label, value }) => `${label}: ${value}`)
}

export function insuranceNameOf(slug: string): string {
  return insurances.find((item) => item.slug === slug)?.name ?? slug
}

export function buildQuoteMessage(values: QuoteValues): string {
  const message = values.message.trim()

  const lines = [
    `Olá, ${contact.brokerFirstName}! Vim pelo site e quero fazer uma cotação.`,
    '',
    `Nome: ${values.name.trim()}`,
    `WhatsApp: ${values.phone.trim()}`,
    `Seguro: ${insuranceNameOf(values.insurance)}`,
    ...extraAnswerLines(extraFieldsFor(values.insurance), values.extras),
  ]

  if (message) {
    lines.push(`Mensagem: ${message}`)
  }

  return lines.join('\n')
}

export function quoteWhatsappUrl(values: QuoteValues): string {
  return whatsappUrl(contact.whatsapp.phone, buildQuoteMessage(values))
}
