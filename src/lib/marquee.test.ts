import { describe, expect, it } from 'vitest'

import { marqueePlaybackRate } from '@/lib/marquee'

describe('marqueePlaybackRate', () => {
  it('plays at normal speed when the page is not scrolling', () => {
    expect(marqueePlaybackRate(0)).toBe(1)
  })

  it('speeds up while scrolling down', () => {
    expect(marqueePlaybackRate(1000)).toBeCloseTo(2.5)
  })

  it('slows down and reverses while scrolling up fast enough', () => {
    expect(marqueePlaybackRate(-500)).toBeCloseTo(0.25)
    expect(marqueePlaybackRate(-2000)).toBeLessThan(0)
  })

  it('clamps extreme velocities', () => {
    expect(marqueePlaybackRate(100000)).toBe(8)
    expect(marqueePlaybackRate(-100000)).toBe(-3)
  })
})
