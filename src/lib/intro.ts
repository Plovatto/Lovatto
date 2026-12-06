import type { Box } from '@/lib/pointer'

export type IntroPhase = 'intro' | 'reveal' | 'done'

export type IntroState = 'none' | 'pending' | 'done'

export interface IntroConfig {
  storageKey: string
  doneEvent: string
  skipEvents: readonly string[]
  maxMilliseconds: number
}

export const introConfig: IntroConfig = {
  storageKey: 'lovatto:intro-seen',
  doneEvent: 'lovatto:intro-done',
  skipEvents: ['pointerdown', 'keydown', 'wheel', 'touchstart'],
  maxMilliseconds: 2600,
}

export const introCardIndex = 0

export interface IntroConditions {
  seen: boolean
  hash: string
  reducedMotion: boolean
}

export function shouldPlayIntro({ seen, hash, reducedMotion }: IntroConditions): boolean {
  return !seen && hash.length <= 1 && !reducedMotion
}

export function readIntroState(phase: string | undefined): IntroState {
  if (phase === undefined) {
    return 'none'
  }

  return phase === 'done' ? 'done' : 'pending'
}

export function unrotatedBox(bounds: Box, width: number, height: number, degrees: number): Box {
  const radians = (degrees * Math.PI) / 180
  const span = width * Math.abs(Math.cos(radians)) + height * Math.abs(Math.sin(radians))
  const scale = span > 0 ? bounds.width / span : 0
  const scaledWidth = width * scale
  const scaledHeight = height * scale

  return {
    left: bounds.left + (bounds.width - scaledWidth) / 2,
    top: bounds.top + (bounds.height - scaledHeight) / 2,
    width: scaledWidth,
    height: scaledHeight,
  }
}

export function endIntro(config: IntroConfig): void {
  const root = document.documentElement

  if (root.dataset.intro === undefined || root.dataset.intro === 'done') {
    return
  }

  root.dataset.intro = 'done' satisfies IntroPhase
  window.dispatchEvent(new Event(config.doneEvent))
}

export function openIntroGate(
  config: IntroConfig,
  decide: typeof shouldPlayIntro,
  end: typeof endIntro,
): void {
  let seen: boolean

  try {
    seen = sessionStorage.getItem(config.storageKey) !== null
    sessionStorage.setItem(config.storageKey, '1')
  } catch {
    return
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!decide({ seen, hash: location.hash, reducedMotion })) {
    return
  }

  const root = document.documentElement
  const waiting: IntroPhase = 'intro'

  root.dataset.intro = waiting

  const finish = () => end(config)
  const options = { capture: true, passive: true }
  const timer = window.setTimeout(() => {
    if (root.dataset.intro === waiting) {
      finish()
    }
  }, config.maxMilliseconds)

  config.skipEvents.forEach((type) => window.addEventListener(type, finish, options))
  window.addEventListener(
    config.doneEvent,
    () => {
      window.clearTimeout(timer)
      config.skipEvents.forEach((type) => window.removeEventListener(type, finish, options))
    },
    { once: true },
  )
}

export function getIntroState(): IntroState {
  return readIntroState(document.documentElement.dataset.intro)
}

export function subscribeIntro(listener: () => void): () => void {
  window.addEventListener(introConfig.doneEvent, listener)

  return () => window.removeEventListener(introConfig.doneEvent, listener)
}
