export const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

export const finePointerQuery = '(hover: hover) and (pointer: fine)'

export const desktopQuery = '(min-width: 64rem)'

export function prefersReducedMotion(): boolean {
  return window.matchMedia(reducedMotionQuery).matches
}
