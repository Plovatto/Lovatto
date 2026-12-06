export function hasScrolledPast(scrollY: number, viewportHeight: number, ratio: number): boolean {
  return scrollY >= viewportHeight * ratio
}

export const anchorScrollTiming = {
  baseSeconds: 0.45,
  secondsPerScreen: 0.14,
  minSeconds: 0.6,
  maxSeconds: 1.3,
}

export function anchorScrollDuration(distance: number, viewportHeight: number): number {
  const { baseSeconds, secondsPerScreen, minSeconds, maxSeconds } = anchorScrollTiming
  const screens = viewportHeight > 0 ? Math.abs(distance) / viewportHeight : 0

  return Math.min(maxSeconds, Math.max(minSeconds, baseSeconds + screens * secondsPerScreen))
}

export function easeInOutCubicProgress(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2
}
