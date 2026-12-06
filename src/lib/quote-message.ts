import { contact } from '@/data/contact'
import { type Insurance, insurances } from '@/data/insurances'
import type { QuoteExtraField } from '@/data/quote-fields'
import { type Locale, defaultLocale } from '@/i18n/locales'
import { type QuoteValues, extraFieldError, extraFieldsFor, optionLabel } from '@/lib/quote-form'
import { whatsappUrl } from '@/lib/whatsapp'

const siteLanguageNames: Readonly<Record<Locale, string>> = { pt: 'português', en: 'inglês' }

export function siteLanguageLine(locale: Locale): string | undefined {
  return locale === defaultLocale ? undefined : `Idioma do site: ${siteLanguageNames[locale]}`
}

export function cleanExtraAnswer(field: QuoteExtraField, raw: string): string {
  const value = raw.trim().replace(/\s+/g, ' ')

  return extraFieldError(field, value) === undefined ? value : ''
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

    return value
      ? [{ label: field.label.replace(/\?$/, ''), value: optionLabel(field, value) }]
      : []
  })
}

export function extraAnswerLines(
  fields: readonly QuoteExtraField[],
  answers: Readonly<Record<string, string>>,
): string[] {
  return extraAnswerEntries(fields, answers).map(({ label, value }) => `${label}: ${value}`)
}

export function insuranceNameOf(slug: string, items: readonly Insurance[] = insurances): string {
  return items.find((item) => item.slug === slug)?.name ?? slug
}

export function buildQuoteMessage(values: QuoteValues, locale: Locale = defaultLocale): string {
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

  const languageLine = siteLanguageLine(locale)

  if (languageLine) {
    lines.push('', languageLine)
  }

  return lines.join('\n')
}

export function quoteWhatsappUrl(values: QuoteValues, locale: Locale = defaultLocale): string {
  return whatsappUrl(contact.whatsapp.phone, buildQuoteMessage(values, locale))
}
