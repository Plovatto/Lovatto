import { type Locale, defaultLocale } from '@/i18n/locales'
import { type QuoteValues, extraFieldsFor } from '@/lib/quote-form'
import { type ExtraAnswerEntry, extraAnswerEntries, insuranceNameOf } from '@/lib/quote-message'

export const SEND_TIMEOUT_MS = 10_000

export const quoteEndpoint: string = import.meta.env.PUBLIC_QUOTE_ENDPOINT?.trim() ?? ''

export interface QuotePayload {
  name: string
  phone: string
  insurance: string
  insuranceName: string
  extras: ExtraAnswerEntry[]
  message: string
  consent: boolean
  elapsed: number
  website: string
  locale: Locale
}

export type SendFailure = 'no-endpoint' | 'timeout' | 'network' | 'rejected'

export type SendResult = { ok: true } | { ok: false; reason: SendFailure }

export type FetchLike = (input: string, init: RequestInit) => Promise<Response>

export function buildQuotePayload(
  values: QuoteValues,
  elapsed: number,
  honeypot = '',
  locale: Locale = defaultLocale,
): QuotePayload {
  return {
    name: values.name.trim(),
    phone: values.phone.trim(),
    insurance: values.insurance,
    insuranceName: insuranceNameOf(values.insurance),
    extras: extraAnswerEntries(extraFieldsFor(values.insurance), values.extras),
    message: values.message.trim(),
    consent: values.consent,
    elapsed: Math.max(0, Math.round(elapsed)),
    website: honeypot,
    locale,
  }
}

function isAccepted(body: unknown): boolean {
  return typeof body === 'object' && body !== null && 'ok' in body && body.ok === true
}

export async function sendQuote(
  endpoint: string | undefined,
  payload: QuotePayload,
  fetchImpl: FetchLike = fetch,
): Promise<SendResult> {
  if (!endpoint) {
    return { ok: false, reason: 'no-endpoint' }
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS)

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    if (!response.ok) {
      return { ok: false, reason: 'rejected' }
    }

    const body: unknown = await response.json()

    return isAccepted(body) ? { ok: true } : { ok: false, reason: 'rejected' }
  } catch {
    return { ok: false, reason: controller.signal.aborted ? 'timeout' : 'network' }
  } finally {
    clearTimeout(timer)
  }
}
