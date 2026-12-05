import { describe, expect, it } from 'vitest'

import { rotateList, roundedReviewCount } from '@/lib/reviews'

describe('roundedReviewCount', () => {
  it('rounds down to the nearest ten', () => {
    expect(roundedReviewCount(133)).toBe(130)
    expect(roundedReviewCount(130)).toBe(130)
  })

  it('keeps small counts as they are', () => {
    expect(roundedReviewCount(7)).toBe(7)
  })
})

describe('rotateList', () => {
  it('starts the list at the given offset', () => {
    expect(rotateList(['a', 'b', 'c', 'd'], 1)).toEqual(['b', 'c', 'd', 'a'])
  })

  it('wraps offsets larger than the list', () => {
    expect(rotateList(['a', 'b', 'c'], 4)).toEqual(['b', 'c', 'a'])
  })

  it('accepts negative offsets', () => {
    expect(rotateList(['a', 'b', 'c'], -1)).toEqual(['c', 'a', 'b'])
  })

  it('returns an empty list when there is nothing to rotate', () => {
    expect(rotateList([], 3)).toEqual([])
  })

  it('does not change the original list', () => {
    const items = ['a', 'b']
    rotateList(items, 1)
    expect(items).toEqual(['a', 'b'])
  })
})
