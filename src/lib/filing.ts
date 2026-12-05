import { wrapIndex } from '@/lib/deck'

const keySteps: Partial<Record<string, number>> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
}

export function filingNumber(index: number): string {
  return String(index + 1).padStart(2, '0')
}

export function tabKeyTarget(key: string, index: number, total: number): number | undefined {
  const step = keySteps[key]

  if (step !== undefined) {
    return wrapIndex(index + step, total)
  }

  if (key === 'Home') {
    return 0
  }

  if (key === 'End') {
    return total - 1
  }

  return undefined
}

export function snapIndex(scrollLeft: number, span: number, total: number): number {
  if (span <= 0 || total <= 0) {
    return 0
  }

  return Math.min(total - 1, Math.max(0, Math.round(scrollLeft / span)))
}
