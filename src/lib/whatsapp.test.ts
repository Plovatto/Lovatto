import { describe, expect, it } from 'vitest'

import { whatsappUrl } from '@/lib/whatsapp'

describe('whatsappUrl', () => {
  it('keeps only the digits of a formatted phone number', () => {
    expect(whatsappUrl('+55 (54) 98100-4100')).toBe('https://wa.me/5554981004100')
  })

  it('encodes the message with accents and line breaks', () => {
    const url = new URL(whatsappUrl('5554981004100', 'Olá!\nQuero uma cotação de seguro.'))

    expect(url.searchParams.get('text')).toBe('Olá!\nQuero uma cotação de seguro.')
  })

  it('leaves out the text parameter when the message is blank', () => {
    expect(whatsappUrl('5554981004100', '   ')).toBe('https://wa.me/5554981004100')
  })
})
