import { describe, expect, it } from 'vitest'

import type { QuoteValues } from '@/lib/quote-form'
import { buildQuoteMessage, quoteWhatsappUrl } from '@/lib/quote-message'

const values: QuoteValues = {
  name: '  Maria Souza ',
  phone: '(54) 98100-4100',
  insurance: 'moto',
  message: ' Quero cobertura contra roubo. ',
  consent: true,
}

describe('buildQuoteMessage', () => {
  it('builds a multi-line message with every field', () => {
    expect(buildQuoteMessage(values)).toBe(
      [
        'Olá, Simone! Vim pelo site e quero fazer uma cotação.',
        '',
        'Nome: Maria Souza',
        'WhatsApp: (54) 98100-4100',
        'Seguro: Moto',
        'Mensagem: Quero cobertura contra roubo.',
      ].join('\n'),
    )
  })

  it('leaves out the message line when it is blank', () => {
    expect(buildQuoteMessage({ ...values, message: '  ' })).not.toContain('Mensagem')
  })
})

describe('quoteWhatsappUrl', () => {
  it('points to the broker with the message encoded', () => {
    const url = new URL(quoteWhatsappUrl(values))

    expect(url.origin + url.pathname).toBe('https://wa.me/5554981004100')
    expect(url.searchParams.get('text')).toBe(buildQuoteMessage(values))
  })
})
