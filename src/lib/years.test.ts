import { describe, expect, it } from 'vitest'

import { yearsSince } from '@/lib/years'

describe('yearsSince', () => {
  it('counts the calendar years since the start year', () => {
    expect(yearsSince(2015, new Date(2026, 11, 3))).toBe(11)
  })

  it('counts a new year from the first day of january', () => {
    expect(yearsSince(2015, new Date(2027, 0, 1))).toBe(12)
  })

  it('never returns a negative number', () => {
    expect(yearsSince(2030, new Date(2026, 0, 1))).toBe(0)
  })
})
