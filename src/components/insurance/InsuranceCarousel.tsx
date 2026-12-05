import { useInView, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { FilingCard } from '@/components/insurance/FilingCard'
import { QuoteLink } from '@/components/insurance/QuoteLink'
import { insurances } from '@/data/insurances'
import { cssVariable } from '@/lib/css-variable'
import { wrapIndex } from '@/lib/deck'
import { snapIndex } from '@/lib/filing'

const total = insurances.length
const autoplayMilliseconds = 3000
const pauseMilliseconds = 5000

function slideId(slug: string): string {
  return `seguro-ficha-${slug}`
}

function slideSpan(list: HTMLUListElement): number {
  const slides = list.querySelectorAll<HTMLElement>('[data-slide]')
  const first = slides[0]
  const second = slides[1]

  return first && second ? second.offsetLeft - first.offsetLeft : 0
}

export function InsuranceCarousel() {
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const list = useRef<HTMLUListElement>(null)
  const chips = useRef<(HTMLButtonElement | null)[]>([])
  const frame = useRef(0)
  const holding = useRef(false)
  const paused = useRef(false)
  const pauseTimer = useRef<number | undefined>(undefined)
  const inView = useInView(list, { amount: 0.6 })
  const reducedMotion = useReducedMotion()
  const scrollBehavior: ScrollBehavior = reducedMotion === true ? 'auto' : 'smooth'
  const autoplay = inView && reducedMotion !== true

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current)
      window.clearTimeout(pauseTimer.current)
    },
    [],
  )

  useEffect(() => {
    if (!autoplay) {
      return
    }

    const timer = window.setInterval(() => {
      const node = list.current

      if (!node || holding.current || paused.current || document.hidden) {
        return
      }

      const span = slideSpan(node)
      const next = wrapIndex(snapIndex(node.scrollLeft, span, total) + 1, total)

      node.scrollTo({ left: next * span, behavior: 'smooth' })
    }, autoplayMilliseconds)

    return () => window.clearInterval(timer)
  }, [autoplay])

  useEffect(() => {
    const chip = chips.current[active]
    const row = chip?.parentElement

    if (!chip || !row) {
      return
    }

    row.scrollTo({
      left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2,
      behavior: scrollBehavior,
    })
  }, [active, scrollBehavior])

  function handleScroll() {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const node = list.current

      if (!node) {
        return
      }

      setActive(snapIndex(node.scrollLeft, slideSpan(node), total))
      setTouched(true)
    })
  }

  const pause = useCallback(() => {
    paused.current = true
    window.clearTimeout(pauseTimer.current)
    pauseTimer.current = window.setTimeout(() => {
      paused.current = false
    }, pauseMilliseconds)
  }, [])

  const hold = useCallback(() => {
    holding.current = true
    pause()
  }, [pause])

  const release = useCallback(() => {
    holding.current = false
    pause()
  }, [pause])

  useEffect(() => {
    const node = list.current

    if (!node) {
      return
    }

    const listeners: [keyof HTMLElementEventMap, () => void][] = [
      ['pointerdown', hold],
      ['pointerup', release],
      ['pointercancel', release],
      ['wheel', pause],
      ['keydown', pause],
    ]

    for (const [type, listener] of listeners) {
      node.addEventListener(type, listener, { passive: true })
    }

    return () => {
      for (const [type, listener] of listeners) {
        node.removeEventListener(type, listener)
      }
    }
  }, [hold, release, pause])

  function goTo(index: number) {
    const node = list.current

    pause()
    setActive(index)
    setTouched(true)
    node?.scrollTo({ left: index * slideSpan(node), behavior: scrollBehavior })
  }

  return (
    <div data-stage-root suppressHydrationWarning className="flex flex-col gap-6">
      <div
        role="group"
        aria-label="Ramos de seguro"
        data-motion="slide"
        className="relative -mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 sm:ml-0 sm:pl-0"
      >
        {insurances.map((insurance, index) => (
          <button
            key={insurance.slug}
            ref={(node) => {
              chips.current[index] = node
            }}
            type="button"
            aria-controls={slideId(insurance.slug)}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => goTo(index)}
            className="min-h-11 shrink-0 cursor-pointer touch-manipulation rounded-full border border-stone px-4 text-sm font-semibold text-graphite transition-[background-color,border-color,color] duration-300 ease-out-quart focus-visible:-outline-offset-2 aria-[current=true]:border-ink aria-[current=true]:bg-ink aria-[current=true]:text-cream"
          >
            {insurance.name}
          </button>
        ))}
      </div>
      <ul
        ref={list}
        onScroll={handleScroll}
        onFocus={hold}
        onBlur={release}
        aria-label="Fichas de seguro"
        data-motion="deal"
        style={{ ...cssVariable('--tilt', '-2deg'), ...cssVariable('--i', 1) }}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 pt-2 pb-4 [--slide-w:273px] after:w-[max(0px,calc(100%-var(--slide-w)-1rem))] after:shrink-0 after:content-[''] min-[360px]:[--slide-w:310px] sm:ml-0 sm:scroll-pl-0 sm:pl-0"
      >
        {insurances.map((insurance, index) => (
          <li
            key={insurance.slug}
            id={slideId(insurance.slug)}
            data-slide
            aria-label={`${index + 1} de ${total}: ${insurance.name}`}
            className="filing-slide flex w-(--slide-w) shrink-0 snap-start flex-col items-start gap-4"
          >
            <div className="h-[370px] w-full min-[360px]:h-[420px]">
              <div className="origin-top-left scale-[0.8806] min-[360px]:scale-100">
                <FilingCard
                  insurance={insurance}
                  index={index}
                  stamped={index === active}
                  splatter={touched && reducedMotion !== true}
                />
              </div>
            </div>
            <QuoteLink insurance={insurance} size="sm" />
          </li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        data-motion="rule"
        style={cssVariable('--i', 2)}
        className="flex items-center gap-4"
      >
        <span className="relative h-px flex-1 overflow-hidden bg-ink/15">
          <span
            className="absolute inset-0 origin-left bg-brand transition-transform duration-500 ease-out-expo"
            style={{ transform: `scaleX(${(active + 1) / total})` }}
          />
        </span>
      </div>
    </div>
  )
}
