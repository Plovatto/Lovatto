export interface Box {
  left: number
  top: number
  width: number
  height: number
}

export interface PointerRatio {
  x: number
  y: number
}

function centeredRatio(position: number, start: number, size: number): number {
  if (size <= 0) {
    return 0
  }

  return Math.min(0.5, Math.max(-0.5, (position - start) / size - 0.5))
}

export function pointerRatio(clientX: number, clientY: number, box: Box): PointerRatio {
  return {
    x: centeredRatio(clientX, box.left, box.width),
    y: centeredRatio(clientY, box.top, box.height),
  }
}
