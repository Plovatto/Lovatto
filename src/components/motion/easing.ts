export type CubicBezier = [number, number, number, number]

export const easeOutExpo: CubicBezier = [0.16, 1, 0.3, 1]

export const easeInOutCubic: CubicBezier = [0.65, 0, 0.35, 1]

export function cssEasing(ease: CubicBezier): string {
  return `cubic-bezier(${ease.join(', ')})`
}
