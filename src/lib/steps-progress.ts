const EPSILON = 1e-6

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}

export function segmentProgress(progress: number, index: number, count: number): number {
  const segments = count - 1
  if (segments <= 0) return clamp01(progress)
  return clamp01(progress * segments - index)
}

export function activeStepCount(progress: number, count: number): number {
  if (progress <= 0) return 0
  const reached = Math.floor(clamp01(progress) * (count - 1) + EPSILON) + 1
  return Math.min(count, reached)
}
