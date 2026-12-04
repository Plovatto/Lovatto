import { describe, expect, it } from 'vitest'

import { hasScrolledPast, resolveNavVisibility } from '@/lib/scroll'

describe('resolveNavVisibility', () => {
  it('keeps the bar visible near the top of the page', () => {
    expect(resolveNavVisibility({ anchorY: 300, hidden: true }, 40)).toEqual({
      anchorY: 40,
      hidden: false,
    })
  })

  it('hides the bar when scrolling down past the threshold', () => {
    expect(resolveNavVisibility({ anchorY: 200, hidden: false }, 260)).toEqual({
      anchorY: 260,
      hidden: true,
    })
  })

  it('shows the bar again when scrolling up past the threshold', () => {
    expect(resolveNavVisibility({ anchorY: 600, hidden: true }, 560)).toEqual({
      anchorY: 560,
      hidden: false,
    })
  })

  it('ignores movement smaller than the threshold and keeps the anchor', () => {
    const state = { anchorY: 400, hidden: false }

    expect(resolveNavVisibility(state, 404)).toBe(state)
  })

  it('accumulates small movements until they cross the threshold', () => {
    const afterFirst = resolveNavVisibility({ anchorY: 400, hidden: false }, 404)
    const afterSecond = resolveNavVisibility(afterFirst, 410)

    expect(afterSecond).toEqual({ anchorY: 410, hidden: true })
  })

  it('accepts custom thresholds', () => {
    expect(
      resolveNavVisibility({ anchorY: 500, hidden: false }, 520, { threshold: 30, topOffset: 0 }),
    ).toEqual({ anchorY: 500, hidden: false })
  })
})

describe('hasScrolledPast', () => {
  it('is false before the ratio of the viewport height', () => {
    expect(hasScrolledPast(500, 800, 0.8)).toBe(false)
  })

  it('is true at and after the ratio of the viewport height', () => {
    expect(hasScrolledPast(640, 800, 0.8)).toBe(true)
    expect(hasScrolledPast(900, 800, 0.8)).toBe(true)
  })
})
