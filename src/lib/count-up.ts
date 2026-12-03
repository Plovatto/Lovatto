export function easeOutExpo(progress: number): number {
  if (progress <= 0) {
    return 0
  }

  if (progress >= 1) {
    return 1
  }

  return 1 - 2 ** (-10 * progress)
}

export function countUpValue(target: number, progress: number): number {
  return Math.round(target * easeOutExpo(progress))
}
