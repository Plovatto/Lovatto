export type DeckDirection = -1 | 0 | 1

export type CardMotion = 'shift' | 'exit-back' | 'enter-front'

export function wrapIndex(index: number, total: number): number {
  return ((index % total) + total) % total
}

export function deckDepth(cardIndex: number, activeIndex: number, total: number): number {
  return wrapIndex(cardIndex - activeIndex, total)
}

export function cardMotion(depth: number, total: number, direction: DeckDirection): CardMotion {
  if (direction === 1 && depth === total - 1) {
    return 'exit-back'
  }

  if (direction === -1 && depth === 0) {
    return 'enter-front'
  }

  return 'shift'
}

interface SwipeOptions {
  distance?: number
  momentum?: number
}

export function swipeDirection(
  offsetX: number,
  velocityX: number,
  { distance = 90, momentum = 0.2 }: SwipeOptions = {},
): DeckDirection {
  const projected = offsetX + velocityX * momentum

  if (projected <= -distance) {
    return 1
  }

  if (projected >= distance) {
    return -1
  }

  return 0
}
