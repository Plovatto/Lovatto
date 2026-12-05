import { describe, expect, it } from 'vitest'

import { isTheme, oppositeTheme, resolveTheme, revealRadius } from '@/lib/theme'

describe('isTheme', () => {
  it('accepts only the known themes', () => {
    expect(isTheme('light')).toBe(true)
    expect(isTheme('dark')).toBe(true)
    expect(isTheme('sepia')).toBe(false)
    expect(isTheme(null)).toBe(false)
  })
})

describe('resolveTheme', () => {
  it('keeps the stored choice', () => {
    expect(resolveTheme('light')).toBe('light')
    expect(resolveTheme('dark')).toBe('dark')
  })

  it('falls back to the light theme without a valid stored choice', () => {
    expect(resolveTheme(null)).toBe('light')
    expect(resolveTheme('blue')).toBe('light')
  })
})

describe('oppositeTheme', () => {
  it('swaps light and dark', () => {
    expect(oppositeTheme('light')).toBe('dark')
    expect(oppositeTheme('dark')).toBe('light')
  })
})

describe('revealRadius', () => {
  it('reaches the farthest corner from the origin', () => {
    expect(revealRadius(0, 0, 300, 400)).toBe(500)
    expect(revealRadius(300, 400, 300, 400)).toBe(500)
  })

  it('measures from a point inside the area', () => {
    expect(revealRadius(270, 40, 300, 400)).toBe(Math.hypot(270, 360))
  })
})
