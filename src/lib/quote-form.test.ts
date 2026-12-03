import { describe, expect, it } from 'vitest'

import {
  type QuoteValues,
  emptyQuoteValues,
  firstInvalidField,
  isInsuranceSlug,
  validateQuote,
} from '@/lib/quote-form'

const valid: QuoteValues = {
  name: 'Maria Souza',
  phone: '(54) 98100-4100',
  insurance: 'auto',
  message: '',
  consent: true,
}

describe('validateQuote', () => {
  it('accepts a complete form with an empty message', () => {
    expect(validateQuote(valid)).toEqual({})
  })

  it('reports every required field on an empty form', () => {
    expect(Object.keys(validateQuote(emptyQuoteValues))).toEqual([
      'name',
      'phone',
      'insurance',
      'consent',
    ])
  })

  it('requires a name', () => {
    expect(validateQuote({ ...valid, name: '   ' }).name).toBeDefined()
  })

  it('rejects an invalid WhatsApp number', () => {
    expect(validateQuote({ ...valid, phone: '(54) 9810' }).phone).toBeDefined()
  })

  it('rejects an insurance outside the list', () => {
    expect(validateQuote({ ...valid, insurance: 'barco' }).insurance).toBeDefined()
  })

  it('requires the privacy consent', () => {
    expect(validateQuote({ ...valid, consent: false }).consent).toBeDefined()
  })
})

describe('isInsuranceSlug', () => {
  it('knows the slugs from the data', () => {
    expect(isInsuranceSlug('caminhao')).toBe(true)
    expect(isInsuranceSlug('')).toBe(false)
  })
})

describe('firstInvalidField', () => {
  it('follows the visual order of the form', () => {
    expect(firstInvalidField({ consent: 'x', phone: 'y' })).toBe('phone')
  })

  it('returns undefined when there are no errors', () => {
    expect(firstInvalidField({})).toBeUndefined()
  })
})
