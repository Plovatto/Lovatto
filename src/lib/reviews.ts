export function roundedReviewCount(count: number): number {
  return count < 10 ? count : Math.floor(count / 10) * 10
}

export function rotateList<T>(items: readonly T[], offset: number): T[] {
  if (items.length === 0) {
    return []
  }

  const start = ((offset % items.length) + items.length) % items.length
  return [...items.slice(start), ...items.slice(0, start)]
}
