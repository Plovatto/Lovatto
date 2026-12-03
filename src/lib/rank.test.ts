import { describe, expect, it } from 'vitest'

import { rankByScore } from '@/lib/rank'

describe('rankByScore', () => {
  it('puts the highest score first without mutating the input', () => {
    const items = [
      { id: 'a', score: 40 },
      { id: 'b', score: 90 },
      { id: 'c', score: 70 },
    ]
    expect(rankByScore(items).map((item) => item.id)).toEqual(['b', 'c', 'a'])
    expect(items.map((item) => item.id)).toEqual(['a', 'b', 'c'])
  })

  it('keeps the original order for equal scores', () => {
    const items = [
      { id: 'a', score: 50 },
      { id: 'b', score: 50 },
    ]
    expect(rankByScore(items).map((item) => item.id)).toEqual(['a', 'b'])
  })
})
