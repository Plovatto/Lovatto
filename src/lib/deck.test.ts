import { describe, expect, it } from 'vitest'

import { cardMotion, deckDepth, swipeDirection, wrapIndex } from '@/lib/deck'

describe('wrapIndex', () => {
  it('keeps indexes inside the range', () => {
    expect(wrapIndex(3, 8)).toBe(3)
  })

  it('wraps past the end back to the start', () => {
    expect(wrapIndex(8, 8)).toBe(0)
    expect(wrapIndex(10, 8)).toBe(2)
  })

  it('wraps negative indexes to the end', () => {
    expect(wrapIndex(-1, 8)).toBe(7)
    expect(wrapIndex(-9, 8)).toBe(7)
  })
})

describe('deckDepth', () => {
  it('puts the active card in front', () => {
    expect(deckDepth(5, 5, 8)).toBe(0)
  })

  it('stacks the following cards behind the active one', () => {
    expect(deckDepth(6, 5, 8)).toBe(1)
    expect(deckDepth(7, 5, 8)).toBe(2)
  })

  it('sends the previous card to the very back', () => {
    expect(deckDepth(4, 5, 8)).toBe(7)
    expect(deckDepth(7, 0, 8)).toBe(7)
  })
})

describe('cardMotion', () => {
  it('flies the old front card to the back when moving forward', () => {
    expect(cardMotion(7, 8, 1)).toBe('exit-back')
  })

  it('brings the back card to the front when moving backward', () => {
    expect(cardMotion(0, 8, -1)).toBe('enter-front')
  })

  it('shifts every other card one slot', () => {
    expect(cardMotion(0, 8, 1)).toBe('shift')
    expect(cardMotion(7, 8, -1)).toBe('shift')
    expect(cardMotion(3, 8, 1)).toBe('shift')
  })

  it('does not fly any card before the first move', () => {
    expect(cardMotion(7, 8, 0)).toBe('shift')
    expect(cardMotion(0, 8, 0)).toBe('shift')
  })
})

describe('swipeDirection', () => {
  it('goes to the next card on a long swipe to the left', () => {
    expect(swipeDirection(-120, 0)).toBe(1)
  })

  it('goes to the previous card on a long swipe to the right', () => {
    expect(swipeDirection(120, 0)).toBe(-1)
  })

  it('stays on the current card for short, slow drags', () => {
    expect(swipeDirection(-40, -100)).toBe(0)
    expect(swipeDirection(40, 100)).toBe(0)
  })

  it('switches cards on a short but fast fling', () => {
    expect(swipeDirection(-30, -800)).toBe(1)
    expect(swipeDirection(30, 800)).toBe(-1)
  })

  it('cancels a long drag that is flung back', () => {
    expect(swipeDirection(-100, 600)).toBe(0)
  })

  it('accepts custom thresholds', () => {
    expect(swipeDirection(-50, 0, { distance: 40 })).toBe(1)
    expect(swipeDirection(-50, -1000, { distance: 40, momentum: 0 })).toBe(1)
    expect(swipeDirection(-30, -1000, { distance: 40, momentum: 0 })).toBe(0)
  })
})
