export interface PointerTilt {
  rotateX: number
  rotateY: number
  xPercent: number
  yPercent: number
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}

export function pointerTilt(
  offsetX: number,
  offsetY: number,
  width: number,
  height: number,
  maxDegrees = 6,
): PointerTilt {
  const x = width > 0 ? clamp01(offsetX / width) : 0.5
  const y = height > 0 ? clamp01(offsetY / height) : 0.5

  return {
    rotateX: (0.5 - y) * 2 * maxDegrees,
    rotateY: (x - 0.5) * 2 * maxDegrees,
    xPercent: x * 100,
    yPercent: y * 100,
  }
}

export function cascadeStep(index: number, columns: number): number {
  return Math.floor(index / columns) + (index % columns)
}
