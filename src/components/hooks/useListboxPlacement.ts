import { type RefObject, useCallback, useEffect, useLayoutEffect, useState } from 'react'

import { type ListboxPlacement, placeListbox } from '@/lib/listbox-placement'

const MAX_HEIGHT = 288
const GAP = 8
const MARGIN = 8

export interface AnchoredListbox extends ListboxPlacement {
  left: number
  width: number
}

export function useListboxPlacement(
  open: boolean,
  triggerRef: RefObject<HTMLElement | null>,
  listRef: RefObject<HTMLElement | null>,
  onDismiss: () => void,
): AnchoredListbox | null {
  const [placement, setPlacement] = useState<AnchoredListbox | null>(null)

  const measure = useCallback(() => {
    const trigger = triggerRef.current
    const list = listRef.current

    if (!trigger || !list) {
      return
    }

    const rect = trigger.getBoundingClientRect()
    const viewport = window.visualViewport
    const viewportTop = viewport?.offsetTop ?? 0
    const viewportHeight = viewport?.height ?? window.innerHeight
    const contentHeight = list.scrollHeight + list.offsetHeight - list.clientHeight
    const next: AnchoredListbox = {
      ...placeListbox({
        triggerTop: rect.top,
        triggerBottom: rect.bottom,
        viewportTop,
        viewportBottom: viewportTop + viewportHeight,
        contentHeight,
        maxHeight: MAX_HEIGHT,
        gap: GAP,
        margin: MARGIN,
      }),
      left: rect.left,
      width: rect.width,
    }

    setPlacement((current) =>
      current &&
      current.side === next.side &&
      current.top === next.top &&
      current.maxHeight === next.maxHeight &&
      current.left === next.left &&
      current.width === next.width
        ? current
        : next,
    )
  }, [triggerRef, listRef])

  useLayoutEffect(() => {
    if (open) {
      measure()
    }
  }, [open, measure])

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const handleScroll = (event: Event) => {
      if (!(event.target instanceof Node) || !listRef.current?.contains(event.target)) {
        onDismiss()
      }
    }

    const viewport = window.visualViewport

    window.addEventListener('scroll', handleScroll, { capture: true, passive: true })
    window.addEventListener('resize', measure)
    viewport?.addEventListener('resize', measure)

    return () => {
      window.removeEventListener('scroll', handleScroll, { capture: true })
      window.removeEventListener('resize', measure)
      viewport?.removeEventListener('resize', measure)
    }
  }, [open, measure, listRef, onDismiss])

  return placement
}
