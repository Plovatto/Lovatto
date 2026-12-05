import { type ReactNode, useCallback, useState } from 'react'

const fadeClasses = '[mask-image:linear-gradient(to_bottom,#000_calc(100%-2rem),transparent)]'

interface ScrollFadeProps {
  className?: string
  contentClassName?: string
  children: ReactNode
}

interface OverflowState {
  scrollable: boolean
  atEnd: boolean
}

export function ScrollFade({ className = '', contentClassName = '', children }: ScrollFadeProps) {
  const [overflow, setOverflow] = useState<OverflowState>({ scrollable: false, atEnd: true })

  const observe = useCallback((element: HTMLDivElement | null) => {
    if (!element) {
      return undefined
    }

    const update = () => {
      const scrollable = element.scrollHeight > element.clientHeight + 1
      const atEnd = element.scrollTop + element.clientHeight >= element.scrollHeight - 1

      setOverflow((current) =>
        current.scrollable === scrollable && current.atEnd === atEnd
          ? current
          : { scrollable, atEnd },
      )
    }

    const observer = new ResizeObserver(update)

    observer.observe(element)

    if (element.firstElementChild) {
      observer.observe(element.firstElementChild)
    }

    element.addEventListener('scroll', update, { passive: true })

    return () => {
      observer.disconnect()
      element.removeEventListener('scroll', update)
    }
  }, [])

  const scrollClasses = overflow.scrollable
    ? `overflow-y-auto overscroll-contain [scrollbar-width:thin] ${overflow.atEnd ? '' : fadeClasses}`
    : ''

  return (
    <div
      ref={observe}
      data-lenis-prevent={overflow.scrollable ? '' : undefined}
      className={`-m-1 p-1 ${scrollClasses} ${className}`}
    >
      <div className={contentClassName}>{children}</div>
    </div>
  )
}
