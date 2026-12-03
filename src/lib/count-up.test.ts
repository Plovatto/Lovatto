import { describe, expect, it } from 'vitest'

import { countUpValue, easeOutExpo } from '@/lib/count-up'

describe('easeOutExpo', () => {
  it('starts at zero and ends exactly at one', () => {
    expect(easeOutExpo(0)).toBe(0)
    expect(easeOutExpo(1)).toBe(1)
  })

  it('clamps progress outside the range', () => {
    expect(easeOutExpo(-0.5)).toBe(0)
    expect(easeOutExpo(1.5)).toBe(1)
  })

  it('moves fast at the start and slows down at the end', () => {
    expect(easeOutExpo(0.5)).toBeCloseTo(0.96875)
    expect(easeOutExpo(0.1)).toBeGreaterThan(0.4)
  })

  it('never decreases', () => {
    const samples = Array.from({ length: 21 }, (_, step) => easeOutExpo(step / 20))

    samples.slice(1).forEach((value, index) => {
      expect(value).toBeGreaterThanOrEqual(samples[index] ?? 0)
    })
  })
})

describe('countUpValue', () => {
  it('starts at zero', () => {
    expect(countUpValue(100, 0)).toBe(0)
  })

  it('lands exactly on the target', () => {
    expect(countUpValue(100, 1)).toBe(100)
    expect(countUpValue(11, 1)).toBe(11)
  })

  it('returns whole numbers along the way', () => {
    expect(countUpValue(11, 0.25)).toBe(9)
    expect(Number.isInteger(countUpValue(8, 0.37))).toBe(true)
  })
})
