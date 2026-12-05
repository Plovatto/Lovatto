export const stepTimeline = {
  span: 0.82,
  fillEnd: 0.6,
  stampAt: 0.72,
} as const

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}

export function sliceProgress(progress: number, index: number, count: number, span = 1): number {
  return clamp01((progress / span) * count - index)
}

export function activeStepIndex(progress: number, count: number, span = 1): number {
  const reached = Math.floor(clamp01(progress / span) * count)
  return Math.max(0, Math.min(count - 1, reached))
}

export function stampedStepCount(
  progress: number,
  count: number,
  threshold: number,
  span = 1,
): number {
  return Array.from({ length: count }, (_, index) =>
    sliceProgress(progress, index, count, span),
  ).filter((value) => value >= threshold).length
}

export function railProgress(progress: number, count: number, span = 1): number {
  const reach = count > 1 ? (span * (count - 1)) / count : span
  return clamp01(progress / reach)
}

export function typedText(text: string, progress: number): string {
  return text.slice(0, Math.round(clamp01(progress) * text.length))
}
