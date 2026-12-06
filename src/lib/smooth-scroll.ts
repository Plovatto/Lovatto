import Lenis from 'lenis'

import { reducedMotionQuery } from '@/lib/media'
import { anchorScrollDuration, easeInOutCubicProgress } from '@/lib/scroll'
import { holdStage, landStage, resumeStage } from '@/lib/stage'

const lockedClass = 'scroll-locked'

const interruptions = ['wheel', 'touchmove', 'keydown']

const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '])

const listenerOptions = { capture: true, passive: true }

const flightGraceMilliseconds = 400

let lenis: Lenis | null = null
let initialized = false
let flights = 0
let flightTimer: number | undefined

function syncWithMotionPreference(query: MediaQueryList | MediaQueryListEvent): void {
  if (query.matches) {
    lenis?.destroy()
    lenis = null
    return
  }

  lenis ??= new Lenis({ autoRaf: true })
}

function endFlight(): void {
  window.clearTimeout(flightTimer)
  interruptions.forEach((type) =>
    window.removeEventListener(type, interruptFlight, listenerOptions),
  )
}

function interruptFlight(event: Event): void {
  if (event instanceof KeyboardEvent && !scrollKeys.has(event.key)) {
    return
  }

  flights += 1
  endFlight()
  lenis?.scrollTo(window.scrollY, { immediate: true })
  resumeStage()
}

function flyTo(instance: Lenis, target: HTMLElement): void {
  const flight = ++flights
  const duration = anchorScrollDuration(target.getBoundingClientRect().top, window.innerHeight)
  const land = () => {
    if (flight === flights) {
      flights += 1
      endFlight()
      landStage(target)
    }
  }

  endFlight()
  holdStage(target)
  interruptions.forEach((type) => window.addEventListener(type, interruptFlight, listenerOptions))
  flightTimer = window.setTimeout(land, duration * 1000 + flightGraceMilliseconds)
  instance.scrollTo(target, { duration, easing: easeInOutCubicProgress, onComplete: land })
}

function scrollToHash(hash: string): boolean {
  const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null

  if (!target) {
    return false
  }

  if (lenis) {
    flyTo(lenis, target)
  } else {
    target.scrollIntoView({ block: 'start' })
  }

  return true
}

function handleAnchorClick(event: MouseEvent): void {
  const isModified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

  if (event.defaultPrevented || event.button !== 0 || isModified) {
    return
  }

  if (!(event.target instanceof Element)) {
    return
  }

  const hash = event.target.closest('a[href^="#"]')?.getAttribute('href')

  if (hash && scrollToHash(hash)) {
    event.preventDefault()
    history.pushState(null, '', hash)
  }
}

function isReload(): boolean {
  const [entry] = performance.getEntriesByType('navigation')

  return entry instanceof PerformanceNavigationTiming && entry.type === 'reload'
}

function returnToTopOnReload(): void {
  history.scrollRestoration = 'manual'

  if (!isReload()) {
    return
  }

  if (location.hash) {
    history.replaceState(null, '', `${location.pathname}${location.search}`)
  }

  window.scrollTo(0, 0)
}

export function initSmoothScroll(): void {
  if (initialized) {
    return
  }

  initialized = true
  returnToTopOnReload()

  const reducedMotion = window.matchMedia(reducedMotionQuery)

  syncWithMotionPreference(reducedMotion)
  reducedMotion.addEventListener('change', syncWithMotionPreference)
  document.addEventListener('click', handleAnchorClick)
}

export function stopScrolling(): void {
  lenis?.stop()
  document.documentElement.classList.add(lockedClass)
}

export function startScrolling(): void {
  lenis?.start()
  document.documentElement.classList.remove(lockedClass)
}
