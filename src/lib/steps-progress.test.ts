import { describe, expect, it } from 'vitest'

import { activeStepCount, clamp01, segmentProgress } from '@/lib/steps-progress'

describe('clamp01', () => {
  it('keeps values inside the unit range', () => {
    expect(clamp01(-0.4)).toBe(0)
    expect(clamp01(0.4)).toBe(0.4)
    expect(clamp01(3)).toBe(1)
  })
})

describe('segmentProgress', () => {
  it('splits the total progress across the connector segments', () => {
    expect(segmentProgress(0.25, 0, 3)).toBe(0.5)
    expect(segmentProgress(0.25, 1, 3)).toBe(0)
    expect(segmentProgress(0.75, 0, 3)).toBe(1)
    expect(segmentProgress(0.75, 1, 3)).toBe(0.5)
  })

  it('falls back to the total progress with a single step', () => {
    expect(segmentProgress(0.6, 0, 1)).toBe(0.6)
  })
})

describe('activeStepCount', () => {
  it('has no active step before the line starts drawing', () => {
    expect(activeStepCount(0, 3)).toBe(0)
    expect(activeStepCount(-0.2, 3)).toBe(0)
  })

  it('lights each step as the line reaches its node', () => {
    expect(activeStepCount(0.01, 3)).toBe(1)
    expect(activeStepCount(0.49, 3)).toBe(1)
    expect(activeStepCount(0.5, 3)).toBe(2)
    expect(activeStepCount(0.99, 3)).toBe(2)
    expect(activeStepCount(1, 3)).toBe(3)
  })

  it('never exceeds the number of steps', () => {
    expect(activeStepCount(4, 3)).toBe(3)
  })
})
