import { describe, expect, it } from 'vitest'

import { cssVariable } from '@/lib/css-variable'

describe('cssVariable', () => {
  it('builds an inline style with a single custom property', () => {
    expect(cssVariable('--delay', '120ms')).toEqual({ '--delay': '120ms' })
  })

  it('keeps numeric values as numbers', () => {
    expect(cssVariable('--i', 2)).toEqual({ '--i': 2 })
  })
})
