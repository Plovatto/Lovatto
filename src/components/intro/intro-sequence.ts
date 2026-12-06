import { cssEasing, easeInOutCubic } from '@/components/motion/easing'
import { type IntroPhase, endIntro, introConfig, readIntroState, unrotatedBox } from '@/lib/intro'
import type { Box } from '@/lib/pointer'

const flightMilliseconds = 800
const markFadeMilliseconds = 240
const sheetDelayMilliseconds = 120
const flatFadeStart = 0.35

const flightTiming: KeyframeAnimationOptions = {
  duration: flightMilliseconds,
  easing: cssEasing(easeInOutCubic),
  fill: 'both',
}

interface IntroParts {
  sheet: HTMLElement
  card: HTMLElement
  flat: HTMLElement
  word: SVGSVGElement
  mark: SVGSVGElement
  emblem: SVGRectElement
  navLogo: HTMLElement
  face: HTMLElement
}

function settled(element: Element): Promise<unknown> {
  return Promise.allSettled(
    element.getAnimations({ subtree: true }).map((animation) => animation.finished),
  )
}

function findParts(overlay: HTMLElement): IntroParts | null {
  const sheet = overlay.querySelector<HTMLElement>('.intro-sheet')
  const card = overlay.querySelector<HTMLElement>('.intro-card')
  const flat = overlay.querySelector<HTMLElement>('.intro-card-flat')
  const word = overlay.querySelector<SVGSVGElement>('.intro-word')
  const mark = overlay.querySelector<SVGSVGElement>('.intro-mark')
  const emblem = mark?.querySelector<SVGRectElement>('.logo-mark rect') ?? null
  const navLogo = document.querySelector<HTMLElement>('[data-intro-logo]')
  const face = document.querySelector<HTMLElement>('[data-intro-card] [data-policy-card]')

  if (!sheet || !card || !flat || !word || !mark || !emblem || !navLogo || !face) {
    return null
  }

  return { sheet, card, flat, word, mark, emblem, navLogo, face }
}

function rotationWithin(element: Element, boundary: Element | null): number {
  let degrees = 0

  for (let node: Element | null = element; node && node !== boundary; node = node.parentElement) {
    const { a, b } = new DOMMatrixReadOnly(getComputedStyle(node).transform)

    degrees += (Math.atan2(b, a) * 180) / Math.PI
  }

  return degrees
}

function placeBox(element: HTMLElement, box: Box): void {
  element.style.left = `${box.left}px`
  element.style.top = `${box.top}px`
  element.style.width = `${box.width}px`
  element.style.height = `${box.height}px`
}

function fromBoxKeyframe(from: Box, box: Box, radius: number): Keyframe {
  const scaleX = box.width > 0 ? from.width / box.width : 1
  const scaleY = box.height > 0 ? from.height / box.height : 1
  const shiftX = from.left + from.width / 2 - (box.left + box.width / 2)
  const shiftY = from.top + from.height / 2 - (box.top + box.height / 2)
  const corner = (scale: number) => (scale > 0 ? radius / scale : radius)

  return {
    transform: `translate(${shiftX}px, ${shiftY}px) scale(${scaleX}, ${scaleY}) rotate(0deg)`,
    borderRadius: `${corner(scaleX)}px / ${corner(scaleY)}px`,
  }
}

function toBoxKeyframe(radius: number, degrees: number): Keyframe {
  return {
    transform: `translate(0px, 0px) scale(1, 1) rotate(${degrees}deg)`,
    borderRadius: `${radius}px`,
  }
}

function fly({ sheet, card, flat, word, mark, emblem, navLogo, face }: IntroParts): Animation[] {
  const wordFrom = word.getBoundingClientRect()
  const wordTo = navLogo.getBoundingClientRect()
  const wordScale = wordFrom.width > 0 ? wordTo.width / wordFrom.width : 1
  const wordShift = `translate(${wordTo.left - wordFrom.left}px, ${wordTo.top - wordFrom.top}px)`

  const emblemBox = emblem.getBoundingClientRect()
  const emblemRadius = (emblem.rx.baseVal.value / emblem.width.baseVal.value) * emblemBox.width

  const degrees = rotationWithin(face, face.closest('.hero'))
  const cardBox = unrotatedBox(
    face.getBoundingClientRect(),
    face.offsetWidth,
    face.offsetHeight,
    degrees,
  )
  const cardScale = face.offsetWidth > 0 ? cardBox.width / face.offsetWidth : 1
  const cardRadius = Number.parseFloat(getComputedStyle(face).borderTopLeftRadius) * cardScale

  placeBox(card, cardBox)
  card.style.visibility = 'visible'

  return [
    word.animate({ transform: ['none', `${wordShift} scale(${wordScale})`] }, flightTiming),
    mark.animate({ opacity: [1, 0] }, { duration: markFadeMilliseconds, fill: 'both' }),
    card.animate(
      [fromBoxKeyframe(emblemBox, cardBox, emblemRadius), toBoxKeyframe(cardRadius, degrees)],
      flightTiming,
    ),
    flat.animate(
      { opacity: [1, 0] },
      {
        ...flightTiming,
        delay: flightMilliseconds * flatFadeStart,
        duration: flightMilliseconds * (1 - flatFadeStart),
      },
    ),
    sheet.animate(
      { opacity: [1, 0] },
      {
        ...flightTiming,
        delay: sheetDelayMilliseconds,
        duration: flightMilliseconds - sheetDelayMilliseconds,
      },
    ),
  ]
}

export function playIntro(): void {
  const root = document.documentElement
  const overlay = document.querySelector<HTMLElement>('[data-intro-overlay]')

  if (!overlay) {
    return
  }

  const dismiss = () => settled(overlay).then(() => overlay.remove())

  if (readIntroState(root.dataset.intro) !== 'pending') {
    dismiss()
    return
  }

  const flights: Animation[] = []

  window.addEventListener(
    introConfig.doneEvent,
    () => {
      flights.forEach((flight) => flight.finish())
      dismiss()
    },
    { once: true },
  )

  Promise.all([settled(overlay), document.fonts.ready]).then(() => {
    const parts = root.dataset.intro === 'intro' ? findParts(overlay) : null

    if (!parts) {
      endIntro(introConfig)
      return
    }

    root.dataset.intro = 'reveal' satisfies IntroPhase
    root.dataset.introFlight = ''
    flights.push(...fly(parts))
    Promise.allSettled(flights.map((flight) => flight.finished)).then(() => endIntro(introConfig))
  })
}
