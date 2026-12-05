import { describe, expect, it } from 'vitest'

import { readIntroState, shouldPlayIntro, unrotatedBox } from '@/lib/intro'

describe('shouldPlayIntro', () => {
  const firstVisit = { seen: false, hash: '', reducedMotion: false }

  it('plays on the first visit of the session at the top of the page', () => {
    expect(shouldPlayIntro(firstVisit)).toBe(true)
  })

  it('treats an empty hash as the top of the page', () => {
    expect(shouldPlayIntro({ ...firstVisit, hash: '#' })).toBe(true)
  })

  it('skips once the session has already seen it', () => {
    expect(shouldPlayIntro({ ...firstVisit, seen: true })).toBe(false)
  })

  it('skips when landing on a section through a hash', () => {
    expect(shouldPlayIntro({ ...firstVisit, hash: '#contato' })).toBe(false)
  })

  it('skips when the visitor prefers reduced motion', () => {
    expect(shouldPlayIntro({ ...firstVisit, reducedMotion: true })).toBe(false)
  })
})

describe('readIntroState', () => {
  it('is none when the intro never started', () => {
    expect(readIntroState(undefined)).toBe('none')
  })

  it('is pending while the intro plays or reveals the page', () => {
    expect(readIntroState('intro')).toBe('pending')
    expect(readIntroState('reveal')).toBe('pending')
  })

  it('is done once the intro hands off', () => {
    expect(readIntroState('done')).toBe('done')
  })
})

describe('unrotatedBox', () => {
  it('keeps an unrotated box and only scales it', () => {
    expect(unrotatedBox({ left: 10, top: 20, width: 155, height: 210 }, 310, 420, 0)).toEqual({
      left: 10,
      top: 20,
      width: 155,
      height: 210,
    })
  })

  it('recovers the real size of a rotated box from its bounds, centered on them', () => {
    const radians = (30 * Math.PI) / 180
    const width = 100 * Math.cos(radians) + 200 * Math.sin(radians)
    const height = 100 * Math.sin(radians) + 200 * Math.cos(radians)
    const box = unrotatedBox({ left: 0, top: 0, width, height }, 100, 200, -30)

    expect(box.width).toBeCloseTo(100)
    expect(box.height).toBeCloseTo(200)
    expect(box.left + box.width / 2).toBeCloseTo(width / 2)
    expect(box.top + box.height / 2).toBeCloseTo(height / 2)
  })

  it('collapses to the center when the source has no size', () => {
    expect(unrotatedBox({ left: 0, top: 0, width: 40, height: 40 }, 0, 0, 0)).toEqual({
      left: 20,
      top: 20,
      width: 0,
      height: 0,
    })
  })
})
