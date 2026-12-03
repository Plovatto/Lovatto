export function yearsSince(startYear: number, today: Date = new Date()): number {
  return Math.max(0, today.getFullYear() - startYear)
}
