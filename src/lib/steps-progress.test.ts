import { describe, expect, it } from 'vitest'

import {
  activeStepIndex,
  clamp01,
  railProgress,
  sliceProgress,
  stampedStepCount,
  typedText,
} from '@/lib/steps-progress'

describe('clamp01', () => {
  it('keeps values inside the unit range', () => {
    expect(clamp01(-0.4)).toBe(0)
    expect(clamp01(0.4)).toBe(0.4)
    expect(clamp01(3)).toBe(1)
  })
})

describe('sliceProgress', () => {
  it('splits the total progress into one slice per step', () => {
    expect(sliceProgress(0.5, 0, 3)).toBe(1)
    expect(sliceProgress(0.5, 1, 3)).toBe(0.5)
    expect(sliceProgress(0.5, 2, 3)).toBe(0)
  })

  it('finishes every slice once the span is reached', () => {
    expect(sliceProgress(0.25, 1, 3, 0.5)).toBe(0.5)
    expect(sliceProgress(0.5, 2, 3, 0.5)).toBe(1)
    expect(sliceProgress(0.9, 2, 3, 0.5)).toBe(1)
  })
})

describe('activeStepIndex', () => {
  it('starts on the first step', () => {
    expect(activeStepIndex(-1, 3)).toBe(0)
    expect(activeStepIndex(0, 3)).toBe(0)
    expect(activeStepIndex(0.33, 3)).toBe(0)
  })

  it('moves to the next step when its slice begins', () => {
    expect(activeStepIndex(0.34, 3)).toBe(1)
    expect(activeStepIndex(0.7, 3)).toBe(2)
    expect(activeStepIndex(0.25, 3, 0.5)).toBe(1)
  })

  it('stays on the last step until the end', () => {
    expect(activeStepIndex(1, 3)).toBe(2)
    expect(activeStepIndex(0.6, 3, 0.5)).toBe(2)
  })
})

describe('stampedStepCount', () => {
  it('stamps nothing before the first slice reaches the threshold', () => {
    expect(stampedStepCount(0, 3, 0.5)).toBe(0)
    expect(stampedStepCount(0.1, 3, 0.5)).toBe(0)
  })

  it('stamps each step once its slice reaches the threshold', () => {
    expect(stampedStepCount(0.2, 3, 0.5)).toBe(1)
    expect(stampedStepCount(0.5, 3, 0.5)).toBe(2)
    expect(stampedStepCount(1, 3, 0.5)).toBe(3)
  })

  it('lifts the stamps again when the progress goes back', () => {
    expect(stampedStepCount(0.5, 3, 0.5)).toBe(2)
    expect(stampedStepCount(0.2, 3, 0.5)).toBe(1)
  })
})

describe('railProgress', () => {
  it('reaches each node when its step begins', () => {
    expect(railProgress(0, 3)).toBe(0)
    expect(railProgress(1 / 3, 3)).toBeCloseTo(0.5)
    expect(railProgress(2 / 3, 3)).toBeCloseTo(1)
  })

  it('stays full after the last node', () => {
    expect(railProgress(0.9, 3)).toBe(1)
  })

  it('follows the span with a single step', () => {
    expect(railProgress(0.4, 1, 0.8)).toBe(0.5)
  })
})

describe('typedText', () => {
  it('types the text as the progress grows', () => {
    expect(typedText('Auto', 0)).toBe('')
    expect(typedText('Auto', 0.4)).toBe('Au')
    expect(typedText('Auto', 1)).toBe('Auto')
  })

  it('never types past the end', () => {
    expect(typedText('Auto', 2)).toBe('Auto')
    expect(typedText('Auto', -1)).toBe('')
  })
})
