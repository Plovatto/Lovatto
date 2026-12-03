import { describe, expect, it } from 'vitest'

import { pointerRatio } from '@/lib/pointer'

const box = { left: 100, top: 50, width: 400, height: 200 }

describe('pointerRatio', () => {
  it('is zero at the center of the box', () => {
    expect(pointerRatio(300, 150, box)).toEqual({ x: 0, y: 0 })
  })

  it('goes from -0.5 at the top left to 0.5 at the bottom right', () => {
    expect(pointerRatio(100, 50, box)).toEqual({ x: -0.5, y: -0.5 })
    expect(pointerRatio(500, 250, box)).toEqual({ x: 0.5, y: 0.5 })
  })

  it('is proportional inside the box', () => {
    expect(pointerRatio(400, 100, box)).toEqual({ x: 0.25, y: -0.25 })
  })

  it('clamps positions outside the box', () => {
    expect(pointerRatio(0, 400, box)).toEqual({ x: -0.5, y: 0.5 })
  })

  it('returns the center for an empty box', () => {
    expect(pointerRatio(10, 10, { left: 0, top: 0, width: 0, height: 0 })).toEqual({ x: 0, y: 0 })
  })
})
