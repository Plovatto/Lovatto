export type ListboxSide = 'bottom' | 'top'

export interface ListboxPlacementInput {
  triggerTop: number
  triggerBottom: number
  viewportTop: number
  viewportBottom: number
  contentHeight: number
  maxHeight: number
  gap: number
  margin: number
}

export interface ListboxPlacement {
  side: ListboxSide
  top: number
  maxHeight: number
}

export function placeListbox(input: ListboxPlacementInput): ListboxPlacement {
  const { triggerTop, triggerBottom, viewportTop, viewportBottom, contentHeight, maxHeight } = input
  const roomBelow = Math.max(viewportBottom - triggerBottom - input.gap - input.margin, 0)
  const roomAbove = Math.max(triggerTop - viewportTop - input.gap - input.margin, 0)
  const wanted = Math.min(contentHeight, maxHeight)
  const side: ListboxSide = roomBelow >= wanted || roomBelow >= roomAbove ? 'bottom' : 'top'
  const height = Math.min(wanted, side === 'bottom' ? roomBelow : roomAbove)

  return {
    side,
    top: side === 'bottom' ? triggerBottom + input.gap : triggerTop - input.gap - height,
    maxHeight: Math.min(maxHeight, side === 'bottom' ? roomBelow : roomAbove),
  }
}
