import Lenis from 'lenis'

const lockedClass = 'scroll-locked'

let lenis: Lenis | null = null
let initialized = false

function getNavOffset(): number {
  return Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
}

function syncWithMotionPreference(query: MediaQueryList | MediaQueryListEvent): void {
  if (query.matches) {
    lenis?.destroy()
    lenis = null
    return
  }

  lenis ??= new Lenis({ autoRaf: true })
}

function scrollToHash(hash: string): boolean {
  const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null

  if (!target) {
    return false
  }

  if (lenis) {
    lenis.scrollTo(target, { offset: -getNavOffset() })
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

export function initSmoothScroll(): void {
  if (initialized) {
    return
  }

  initialized = true

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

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
