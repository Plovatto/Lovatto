import { useEffect, useState } from 'react'

import { hasScrolledPast } from '@/lib/scroll'

export function useScrolledPast(ratio: number): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frame = 0

    function update() {
      frame = 0
      setScrolled(hasScrolledPast(window.scrollY, window.innerHeight, ratio))
    }

    function handleScroll() {
      if (!frame) {
        frame = requestAnimationFrame(update)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(frame)
    }
  }, [ratio])

  return scrolled
}
