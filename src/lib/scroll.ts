export interface NavScrollState {
  anchorY: number
  hidden: boolean
}

interface NavScrollOptions {
  threshold?: number
  topOffset?: number
}

export function resolveNavVisibility(
  state: NavScrollState,
  currentY: number,
  { threshold = 8, topOffset = 80 }: NavScrollOptions = {},
): NavScrollState {
  if (currentY <= topOffset) {
    return { anchorY: currentY, hidden: false }
  }

  const delta = currentY - state.anchorY

  if (Math.abs(delta) < threshold) {
    return state
  }

  return { anchorY: currentY, hidden: delta > 0 }
}

export function hasScrolledPast(scrollY: number, viewportHeight: number, ratio: number): boolean {
  return scrollY >= viewportHeight * ratio
}
