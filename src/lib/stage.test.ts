import { describe, expect, it } from 'vitest'

import { isStage, nextStage, resolveDeparture, resolveStage } from '@/lib/stage'

describe('resolveStage', () => {
  it('is in while the section overlaps the middle band or is mostly visible', () => {
    expect(resolveStage(true, -2400, 270)).toBe('in')
  })

  it('is out above once the section has scrolled past the band', () => {
    expect(resolveStage(false, -900, 270)).toBe('out-above')
  })

  it('is out below while the section has not reached the band yet', () => {
    expect(resolveStage(false, 840, 270)).toBe('out-below')
  })
})

describe('resolveDeparture', () => {
  const area = { areaTop: 108, areaBottom: 864 }

  it('keeps an element that is inside the reading area', () => {
    expect(resolveDeparture({ top: 400, bottom: 520, ...area })).toBeUndefined()
  })

  it('keeps an element that is only scrolled away sideways', () => {
    expect(resolveDeparture({ top: 300, bottom: 420, ...area })).toBeUndefined()
  })

  it('departs upward once the element passes the top edge', () => {
    expect(resolveDeparture({ top: 20, bottom: 100, ...area })).toBe('above')
  })

  it('departs downward once the element drops past the bottom edge', () => {
    expect(resolveDeparture({ top: 880, bottom: 960, ...area })).toBe('below')
  })
})

describe('nextStage', () => {
  it('leaves a section untouched when it starts in view', () => {
    expect(nextStage(undefined, 'in')).toBeUndefined()
  })

  it('marks a section that starts out of view', () => {
    expect(nextStage(undefined, 'out-below')).toBe('out-below')
  })

  it('ignores repeated stages', () => {
    expect(nextStage('out-above', 'out-above')).toBeUndefined()
  })

  it('moves between stages in both directions', () => {
    expect(nextStage('in', 'out-above')).toBe('out-above')
    expect(nextStage('out-above', 'in')).toBe('in')
    expect(nextStage('in', 'out-below')).toBe('out-below')
  })
})

describe('isStage', () => {
  it('accepts only known stages', () => {
    expect(isStage('in')).toBe(true)
    expect(isStage('out-below')).toBe(true)
    expect(isStage('out')).toBe(false)
    expect(isStage(undefined)).toBe(false)
  })
})
