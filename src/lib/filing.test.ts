import { describe, expect, it } from 'vitest'

import { filingNumber, snapIndex, tabKeyTarget } from '@/lib/filing'

describe('filingNumber', () => {
  it('numbers from one with two digits', () => {
    expect(filingNumber(0)).toBe('01')
    expect(filingNumber(7)).toBe('08')
    expect(filingNumber(11)).toBe('12')
  })
})

describe('tabKeyTarget', () => {
  it('moves forward and backward with the arrow keys, wrapping around', () => {
    expect(tabKeyTarget('ArrowDown', 2, 8)).toBe(3)
    expect(tabKeyTarget('ArrowRight', 7, 8)).toBe(0)
    expect(tabKeyTarget('ArrowUp', 0, 8)).toBe(7)
    expect(tabKeyTarget('ArrowLeft', 4, 8)).toBe(3)
  })

  it('jumps to the edges with Home and End', () => {
    expect(tabKeyTarget('Home', 5, 8)).toBe(0)
    expect(tabKeyTarget('End', 1, 8)).toBe(7)
  })

  it('ignores other keys', () => {
    expect(tabKeyTarget('Enter', 3, 8)).toBeUndefined()
    expect(tabKeyTarget('a', 3, 8)).toBeUndefined()
  })
})

describe('snapIndex', () => {
  it('picks the slide nearest to the scroll position', () => {
    expect(snapIndex(0, 326, 8)).toBe(0)
    expect(snapIndex(150, 326, 8)).toBe(0)
    expect(snapIndex(170, 326, 8)).toBe(1)
    expect(snapIndex(326 * 5, 326, 8)).toBe(5)
  })

  it('stays inside the list', () => {
    expect(snapIndex(-40, 326, 8)).toBe(0)
    expect(snapIndex(99_999, 326, 8)).toBe(7)
  })

  it('falls back to the first slide without a measurable span', () => {
    expect(snapIndex(500, 0, 8)).toBe(0)
    expect(snapIndex(500, 326, 0)).toBe(0)
  })
})
