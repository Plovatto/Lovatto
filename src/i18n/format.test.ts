import { describe, expect, it } from 'vitest'

import { formatCopy, pluralCopy } from '@/i18n/format'

describe('formatCopy', () => {
  it('fills every placeholder', () => {
    const values = { position: 1, total: 8, name: 'Auto' }

    expect(formatCopy('{position} of {total}: {name}', values)).toBe('1 of 8: Auto')
  })

  it('keeps unknown placeholders untouched', () => {
    expect(formatCopy('Hi {name}', {})).toBe('Hi {name}')
  })
})

describe('pluralCopy', () => {
  const copy = { zero: 'None', one: '1 item', other: '{count} items' }

  it('picks the form for the count', () => {
    expect(pluralCopy(copy, 0)).toBe('None')
    expect(pluralCopy(copy, 1)).toBe('1 item')
    expect(pluralCopy(copy, 4)).toBe('4 items')
  })
})
