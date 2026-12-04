import { describe, expect, it } from 'vitest'

import { cascadeStep, pointerTilt } from '@/lib/tilt'

describe('pointerTilt', () => {
  it('does not tilt when the pointer is at the center', () => {
    const tilt = pointerTilt(100, 50, 200, 100)

    expect(tilt.rotateX).toBeCloseTo(0)
    expect(tilt.rotateY).toBeCloseTo(0)
    expect(tilt.xPercent).toBe(50)
    expect(tilt.yPercent).toBe(50)
  })

  it('tilts toward the pointer at the corners', () => {
    const topLeft = pointerTilt(0, 0, 200, 100, 8)
    const bottomRight = pointerTilt(200, 100, 200, 100, 8)

    expect(topLeft).toEqual({ rotateX: 8, rotateY: -8, xPercent: 0, yPercent: 0 })
    expect(bottomRight).toEqual({ rotateX: -8, rotateY: 8, xPercent: 100, yPercent: 100 })
  })

  it('clamps pointers outside the box and survives empty boxes', () => {
    expect(pointerTilt(-50, 500, 200, 100, 6).xPercent).toBe(0)
    expect(pointerTilt(-50, 500, 200, 100, 6).yPercent).toBe(100)
    expect(pointerTilt(10, 10, 0, 0).xPercent).toBe(50)
  })
})

describe('cascadeStep', () => {
  it('grows along the diagonals of a grid', () => {
    const steps = Array.from({ length: 8 }, (_, index) => cascadeStep(index, 4))

    expect(steps).toEqual([0, 1, 2, 3, 1, 2, 3, 4])
  })

  it('follows the row order in a single column', () => {
    expect(cascadeStep(3, 1)).toBe(3)
  })
})
