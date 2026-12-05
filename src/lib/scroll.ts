export function hasScrolledPast(scrollY: number, viewportHeight: number, ratio: number): boolean {
  return scrollY >= viewportHeight * ratio
}
