import { describe, expect, it } from 'vitest'

import { hasScrolledPast } from '@/lib/scroll'

describe('hasScrolledPast', () => {
  it('is false before the ratio of the viewport height', () => {
    expect(hasScrolledPast(500, 800, 0.8)).toBe(false)
  })

  it('is true at and after the ratio of the viewport height', () => {
    expect(hasScrolledPast(640, 800, 0.8)).toBe(true)
    expect(hasScrolledPast(900, 800, 0.8)).toBe(true)
  })
})
