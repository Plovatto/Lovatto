import { describe, expect, it } from 'vitest'

import {
  anchorScrollDuration,
  anchorScrollTiming,
  easeInOutCubicProgress,
  hasScrolledPast,
} from '@/lib/scroll'

describe('hasScrolledPast', () => {
  it('is false before the ratio of the viewport height', () => {
    expect(hasScrolledPast(500, 800, 0.8)).toBe(false)
  })

  it('is true at and after the ratio of the viewport height', () => {
    expect(hasScrolledPast(640, 800, 0.8)).toBe(true)
    expect(hasScrolledPast(900, 800, 0.8)).toBe(true)
  })
})

describe('anchorScrollDuration', () => {
  it('grows with the distance in screens', () => {
    expect(anchorScrollDuration(1600, 800)).toBeGreaterThan(anchorScrollDuration(800, 800))
  })

  it('ignores the direction of the jump', () => {
    expect(anchorScrollDuration(-2400, 800)).toBe(anchorScrollDuration(2400, 800))
  })

  it('stays within the minimum and maximum duration', () => {
    expect(anchorScrollDuration(0, 800)).toBe(anchorScrollTiming.minSeconds)
    expect(anchorScrollDuration(80000, 800)).toBe(anchorScrollTiming.maxSeconds)
    expect(anchorScrollDuration(800, 0)).toBe(anchorScrollTiming.minSeconds)
  })
})

describe('easeInOutCubicProgress', () => {
  it('starts at zero, crosses the middle and ends at one', () => {
    expect(easeInOutCubicProgress(0)).toBe(0)
    expect(easeInOutCubicProgress(0.5)).toBe(0.5)
    expect(easeInOutCubicProgress(1)).toBe(1)
  })

  it('starts and ends slowly', () => {
    expect(easeInOutCubicProgress(0.1)).toBeLessThan(0.1)
    expect(easeInOutCubicProgress(0.9)).toBeGreaterThan(0.9)
  })
})
