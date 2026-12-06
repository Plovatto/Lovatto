import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { QuoteValues } from '@/lib/quote-form'
import { type FetchLike, SEND_TIMEOUT_MS, buildQuotePayload, sendQuote } from '@/lib/quote-mail'

const values: QuoteValues = {
  name: '  Maria Souza ',
  phone: '(54) 98100-4100',
  insurance: 'moto',
  message: ' Quero cobertura contra roubo. ',
  consent: true,
  extras: { model: 'CG 160', year: '2021', displacement: 'Até 160cc', ignored: 'x' },
}

const endpoint = 'https://script.google.com/macros/s/abc/exec'
const payload = buildQuotePayload(values, 4200)

function jsonResponse(body: unknown, init?: ResponseInit): Response {
  return new Response(JSON.stringify(body), init)
}

describe('buildQuotePayload', () => {
  it('trims the fields and labels the answered extras', () => {
    expect(buildQuotePayload(values, 4200)).toEqual({
      name: 'Maria Souza',
      phone: '(54) 98100-4100',
      insurance: 'moto',
      insuranceName: 'Moto',
      extras: [
        { label: 'Marca e modelo', value: 'CG 160' },
        { label: 'Ano', value: '2021' },
        { label: 'Cilindrada', value: 'Até 160cc' },
      ],
      message: 'Quero cobertura contra roubo.',
      consent: true,
      elapsed: 4200,
      website: '',
      locale: 'pt',
    })
  })

  it('tells the broker the site language while keeping Portuguese labels', () => {
    const payload = buildQuotePayload(values, 4200, '', 'en')

    expect(payload.locale).toBe('en')
    expect(payload.insuranceName).toBe('Moto')
    expect(payload.extras[0]).toEqual({ label: 'Marca e modelo', value: 'CG 160' })
  })

  it('rounds the elapsed time, never goes negative and forwards the honeypot', () => {
    expect(buildQuotePayload(values, 1234.6).elapsed).toBe(1235)
    expect(buildQuotePayload(values, -5).elapsed).toBe(0)
    expect(buildQuotePayload(values, 3000, 'spam').website).toBe('spam')
  })
})

describe('sendQuote', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('fails without calling fetch when there is no endpoint', async () => {
    const fetchImpl = vi.fn<FetchLike>()

    expect(await sendQuote(undefined, payload, fetchImpl)).toEqual({
      ok: false,
      reason: 'no-endpoint',
    })
    expect(await sendQuote('', payload, fetchImpl)).toEqual({ ok: false, reason: 'no-endpoint' })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('posts the payload as text/plain JSON and reports success', async () => {
    const fetchImpl = vi.fn<FetchLike>().mockResolvedValue(jsonResponse({ ok: true }))

    expect(await sendQuote(endpoint, payload, fetchImpl)).toEqual({ ok: true })

    const [url, init] = fetchImpl.mock.calls[0] ?? []

    expect(url).toBe(endpoint)
    expect(init?.method).toBe('POST')
    expect(init?.headers).toEqual({ 'Content-Type': 'text/plain;charset=utf-8' })
    expect(JSON.parse(String(init?.body))).toEqual(payload)
  })

  it('reports a rejection when the script answers ok: false', async () => {
    const fetchImpl = vi
      .fn<FetchLike>()
      .mockResolvedValue(jsonResponse({ ok: false, error: 'invalid' }))

    expect(await sendQuote(endpoint, payload, fetchImpl)).toEqual({
      ok: false,
      reason: 'rejected',
    })
  })

  it('reports a rejection on a non-2xx status', async () => {
    const fetchImpl = vi.fn<FetchLike>().mockResolvedValue(jsonResponse({}, { status: 500 }))

    expect(await sendQuote(endpoint, payload, fetchImpl)).toEqual({
      ok: false,
      reason: 'rejected',
    })
  })

  it('reports a network failure when fetch throws', async () => {
    const fetchImpl = vi.fn<FetchLike>().mockRejectedValue(new TypeError('Failed to fetch'))

    expect(await sendQuote(endpoint, payload, fetchImpl)).toEqual({
      ok: false,
      reason: 'network',
    })
  })

  it('reports a network failure when the body is not JSON', async () => {
    const fetchImpl = vi.fn<FetchLike>().mockResolvedValue(new Response('<html></html>'))

    expect(await sendQuote(endpoint, payload, fetchImpl)).toEqual({
      ok: false,
      reason: 'network',
    })
  })

  it('aborts and reports a timeout when the script never answers', async () => {
    const fetchImpl = vi.fn<FetchLike>(
      (_url, init) =>
        new Promise<Response>((_resolve, reject) => {
          init.signal?.addEventListener('abort', () => reject(new DOMException('', 'AbortError')))
        }),
    )

    const pending = sendQuote(endpoint, payload, fetchImpl)

    await vi.advanceTimersByTimeAsync(SEND_TIMEOUT_MS)

    expect(await pending).toEqual({ ok: false, reason: 'timeout' })
  })
})
