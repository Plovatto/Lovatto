import { describe, expect, it } from 'vitest'

import { isValidPhone, maskPhone, phoneDigits } from '@/lib/phone-mask'

describe('phoneDigits', () => {
  it('keeps only digits and caps at eleven', () => {
    expect(phoneDigits('(54) 98100-4100 99')).toBe('54981004100')
  })

  it('drops the country code when the number is longer than eleven digits', () => {
    expect(phoneDigits('+55 (54) 98100-4100')).toBe('54981004100')
  })

  it('keeps 55 as an area code on short input', () => {
    expect(phoneDigits('55')).toBe('55')
  })
})

describe('maskPhone', () => {
  it('formats progressively while typing', () => {
    expect(maskPhone('')).toBe('')
    expect(maskPhone('5')).toBe('(5')
    expect(maskPhone('54')).toBe('(54')
    expect(maskPhone('549')).toBe('(54) 9')
    expect(maskPhone('549810')).toBe('(54) 9810')
    expect(maskPhone('5498100')).toBe('(54) 9810-0')
  })

  it('formats ten digits as a landline', () => {
    expect(maskPhone('5481004100')).toBe('(54) 8100-4100')
  })

  it('formats eleven digits as a mobile number', () => {
    expect(maskPhone('54981004100')).toBe('(54) 98100-4100')
  })

  it('is stable when applied twice', () => {
    expect(maskPhone(maskPhone('54981004100'))).toBe('(54) 98100-4100')
  })

  it('ignores letters and extra digits', () => {
    expect(maskPhone('ab54981004100777')).toBe('(54) 98100-4100')
  })
})

describe('isValidPhone', () => {
  it('accepts mobile and landline numbers', () => {
    expect(isValidPhone('(54) 98100-4100')).toBe(true)
    expect(isValidPhone('(54) 3282-1234')).toBe(true)
  })

  it('rejects incomplete numbers', () => {
    expect(isValidPhone('(54) 98100-410')).toBe(false)
    expect(isValidPhone('')).toBe(false)
  })

  it('rejects invalid area codes', () => {
    expect(isValidPhone('(04) 98100-4100')).toBe(false)
    expect(isValidPhone('(50) 98100-4100')).toBe(false)
  })

  it('requires the nine prefix on eleven digits', () => {
    expect(isValidPhone('(54) 88100-4100')).toBe(false)
  })
})
