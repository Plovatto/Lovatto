import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  type PanInfo,
  type TargetAndTransition,
  type Transition,
  domMax,
  animate,
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import {
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

import { PolicyCard, type PolicyGlare, policyToneFor } from '@/components/hero/PolicyCard'
import { ProtectedStamp } from '@/components/hero/ProtectedStamp'
import { useIntroState } from '@/components/hooks/useIntroState'
import { insurances } from '@/data/insurances'
import { CopyProvider, type IslandCopy, useCopyValue, useUi } from '@/i18n/CopyProvider'
import { formatCopy } from '@/i18n/format'
import { cssVariable } from '@/lib/css-variable'
import {
  type CardMotion,
  type DeckDirection,
  cardMotion,
  deckDepth,
  swipeDirection,
  wrapIndex,
} from '@/lib/deck'
import { introCardIndex } from '@/lib/intro'
import { type Box, pointerRatio } from '@/lib/pointer'

const cycleSeconds = 4.5
const firstImpactSeconds = 1.62
const introImpactSeconds = 0.2
const idleMilliseconds = 1800
const stageWidth = 560
const total = insurances.length

const slots = [
  { x: 0, y: 0, rotate: -3, opacity: 1 },
  { x: 84, y: -100, rotate: 9, opacity: 1 },
  { x: -75, y: -56, rotate: -14, opacity: 1 },
]

const hiddenSlot = { x: -40, y: -70, rotate: -8, opacity: 0 }

const shiftTransition: Transition = {
  type: 'spring',
  stiffness: 120,
  damping: 22,
  mass: 1,
  opacity: { duration: 0.35 },
  zIndex: { duration: 0 },
}

const flightTimes = [0, 0.45, 1]
const flightTransition: Transition = {
  duration: 1.25,
  times: flightTimes,
  ease: ['easeInOut', [0.22, 1, 0.36, 1]],
  zIndex: { duration: 1.25, times: [0, 0.44, 0.45, 1], ease: 'linear' },
}

const tiltSpring = { stiffness: 160, damping: 18, mass: 0.6 }

const dragRelease = { bounceStiffness: 520, bounceDamping: 34 }
const dragSettle: Transition = { type: 'spring', duration: 0.45, bounce: 0.2 }

const enterFrontZ = [0, 0, total + 1, total]

function cardTarget(depth: number, motion: CardMotion): TargetAndTransition {
  const slot = slots[depth] ?? hiddenSlot
  const zIndex = total - depth

  if (motion === 'exit-back') {
    return {
      x: [null, -250, slot.x],
      y: [null, 34, slot.y],
      rotate: [null, -14, slot.rotate],
      opacity: [null, 1, slot.opacity],
      zIndex: [total + 1, total + 1, zIndex, zIndex],
      transition: flightTransition,
    }
  }

  if (motion === 'enter-front') {
    return {
      x: [null, -250, slot.x],
      y: [null, 34, slot.y],
      rotate: [null, -12, slot.rotate],
      opacity: [null, 1, slot.opacity],
      zIndex: enterFrontZ,
      transition: flightTransition,
    }
  }

  return { ...slot, zIndex, transition: shiftTransition }
}

function subscribeToVisibility(onChange: () => void): () => void {
  document.addEventListener('visibilitychange', onChange)

  return () => document.removeEventListener('visibilitychange', onChange)
}

function subscribeToNothing(): () => void {
  return () => undefined
}

interface DeckState {
  active: number
  direction: DeckDirection
  arrivals: number
}

function isOverFrontCard(event: PointerEvent<HTMLDivElement>): boolean {
  return event.target instanceof Element && event.target.closest('[data-deck-front]') !== null
}

const deckKeys: Partial<Record<string, DeckDirection>> = {
  ArrowLeft: -1,
  ArrowRight: 1,
}

interface HeroDeckProps {
  copy?: IslandCopy | undefined
}

export default function HeroDeck({ copy }: HeroDeckProps) {
  return (
    <CopyProvider copy={copy}>
      <HeroDeckBody />
    </CopyProvider>
  )
}

function HeroDeckBody() {
  const ui = useUi()
  const localizedInsurances = useCopyValue('insurances', insurances)
  const regionRef = useRef<HTMLDivElement>(null)
  const stageBox = useRef<Box | null>(null)
  const inView = useInView(regionRef, { amount: 0.3 })
  const reducedMotion = useReducedMotion()
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  )
  const documentHidden = useSyncExternalStore(
    subscribeToVisibility,
    () => document.hidden,
    () => false,
  )
  const prefersReduced = hydrated && reducedMotion === true
  const intro = useIntroState()
  const introPending = intro === 'pending'

  const [deck, setDeck] = useState<DeckState>({
    active: introCardIndex,
    direction: 0,
    arrivals: 0,
  })
  const [idle, setIdle] = useState(true)
  const [focused, setFocused] = useState(false)
  const idleRef = useRef(true)
  const idleTimer = useRef<number | undefined>(undefined)
  const stageScale = useRef(1)
  const dragging = useRef(false)

  const autoplay = hydrated && !prefersReduced
  const rotating = autoplay && inView && !documentHidden && idle && !focused && !introPending

  const markActive = useCallback(() => {
    if (idleRef.current) {
      idleRef.current = false
      setIdle(false)
    }

    window.clearTimeout(idleTimer.current)
    idleTimer.current = window.setTimeout(() => {
      idleRef.current = true
      setIdle(true)
    }, idleMilliseconds)
  }, [])

  useEffect(() => () => window.clearTimeout(idleTimer.current), [])

  const dragOffset = useMotionValue(0)
  const dragTilt = useTransform(dragOffset, [-280, 0, 280], [-9, 0, 9])

  const toStagePoint = useCallback(
    (point: { x: number; y: number }) => ({
      x: point.x / stageScale.current,
      y: point.y / stageScale.current,
    }),
    [],
  )

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const glareOpacity = useMotionValue(0)
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-12, 12]), tiltSpring)
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [10, -10]), tiltSpring)
  const glare: PolicyGlare = {
    x: useTransform(rotateY, [-12, 12], ['-30%', '30%']),
    y: useTransform(rotateX, [10, -10], ['-30%', '30%']),
    opacity: useSpring(glareOpacity, tiltSpring),
  }

  const go = useCallback((direction: DeckDirection) => {
    if (direction === 0) {
      return
    }

    setDeck((current) => ({
      active: wrapIndex(current.active + direction, total),
      direction,
      arrivals: current.arrivals + 1,
    }))
  }, [])

  useEffect(() => {
    if (!rotating) {
      return
    }

    const timer = window.setTimeout(() => go(1), cycleSeconds * 1000)

    return () => window.clearTimeout(timer)
  }, [rotating, deck.active, go])

  const resetTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
    glareOpacity.set(0)
  }

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') {
      return
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()

    stageBox.current = { left, top, width, height }
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    stageScale.current = event.currentTarget.getBoundingClientRect().width / stageWidth || 1

    if (isOverFrontCard(event)) {
      markActive()
    }
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') {
      return
    }

    if (isOverFrontCard(event)) {
      markActive()
    }

    if (prefersReduced || dragging.current || !stageBox.current) {
      return
    }

    const ratio = pointerRatio(event.clientX, event.clientY, stageBox.current)

    pointerX.set(ratio.x)
    pointerY.set(ratio.y)
    glareOpacity.set(1)
  }

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') {
      return
    }

    stageBox.current = null
    resetTilt()
  }

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (event.target.matches(':focus-visible')) {
      setFocused(true)
    }
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setFocused(false)
    }
  }

  const handleDragStart = () => {
    dragging.current = true
    resetTilt()
    markActive()
  }

  const handleDrag = (_event: unknown, info: PanInfo) => {
    dragOffset.set(info.offset.x)
    markActive()
  }

  const handleDragEnd = (_event: unknown, info: PanInfo) => {
    dragging.current = false
    animate(dragOffset, 0, { ...dragSettle, velocity: info.velocity.x })
    go(swipeDirection(info.offset.x, info.velocity.x))
    markActive()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const direction = deckKeys[event.key]

    if (direction) {
      event.preventDefault()
      go(direction)
    }
  }

  const current = localizedInsurances[deck.active]
  const firstImpact = intro === 'none' ? firstImpactSeconds : introImpactSeconds
  const impactDelay = deck.arrivals === 0 ? firstImpact : deck.direction === -1 ? 0.8 : 0.38
  const impacting = !prefersReduced && !introPending

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user" transformPagePoint={toStagePoint}>
        <div
          ref={regionRef}
          role="region"
          aria-roledescription={ui.deck.roleDescription}
          aria-label={ui.deck.label}
          className="relative flex flex-col items-center gap-4"
          onFocus={handleFocus}
          onBlur={handleBlur}
        >
          <div className="hero-deck-frame relative h-[410px] w-full min-[1400px]:h-[574px] sm:h-[560px] lg:h-[434px] xl:h-[560px]">
            <div
              className="hero-deck-scene absolute top-0 left-1/2 h-[700px] w-[560px] origin-top -translate-x-1/2 scale-[0.586] perspective-[1400px] min-[1400px]:scale-[0.82] sm:scale-[0.8] lg:scale-[0.62] xl:scale-[0.8]"
              onPointerEnter={handlePointerEnter}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <m.div className="absolute inset-0 transform-3d" style={{ rotateX, rotateY }}>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[340px] left-[286px] -translate-z-[60px]"
                >
                  {(impacting ? [0] : []).map((ring) => (
                    <m.span
                      key={`ring-${ring}-${deck.arrivals}`}
                      className="absolute top-1/2 left-1/2 -mt-[260px] -ml-[260px] size-[520px] rounded-full border-2 border-brand/45"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1.25] }}
                      transition={{
                        delay: impactDelay + ring * 0.18,
                        duration: 1.3,
                        ease: 'easeOut',
                      }}
                    />
                  ))}
                </div>
                <div className="absolute inset-0">
                  {localizedInsurances.map((insurance, index) => {
                    const depth = deckDepth(index, deck.active, total)
                    const isFront = depth === 0
                    const motion = prefersReduced
                      ? 'shift'
                      : cardMotion(depth, total, deck.direction)
                    const stamped = isFront || (deck.direction === 1 && depth === total - 1)
                    const tone = policyToneFor(index)

                    return (
                      <m.div
                        key={insurance.slug}
                        role={isFront ? 'group' : undefined}
                        aria-roledescription={isFront ? 'slide' : undefined}
                        aria-label={
                          isFront
                            ? formatCopy(ui.deck.slide, {
                                position: index + 1,
                                total,
                                name: insurance.name,
                              })
                            : undefined
                        }
                        aria-hidden={isFront ? undefined : true}
                        tabIndex={isFront ? 0 : undefined}
                        onKeyDown={isFront ? handleKeyDown : undefined}
                        className={`absolute top-[162px] left-[131px] ${isFront ? 'cursor-grab touch-pan-y active:cursor-grabbing' : 'pointer-events-none'}`}
                        initial={false}
                        animate={cardTarget(depth, motion)}
                        data-cursor={isFront ? 'drag' : undefined}
                        data-deck-front={isFront ? '' : undefined}
                        drag={isFront ? 'x' : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={1}
                        dragTransition={dragRelease}
                        whileDrag={{ scale: 1.03 }}
                        onDragStart={handleDragStart}
                        onDrag={handleDrag}
                        onDragEnd={handleDragEnd}
                      >
                        <div
                          className="hero-card-drop"
                          style={cssVariable('--i', Math.max(0, 2 - index))}
                          data-intro-card={index === introCardIndex ? '' : undefined}
                        >
                          <m.div style={{ rotate: isFront ? dragTilt : 0 }}>
                            <PolicyCard
                              insurance={insurance}
                              tone={tone}
                              glare={isFront ? glare : undefined}
                            >
                              <AnimatePresence>
                                {stamped && !introPending ? (
                                  <ProtectedStamp
                                    key="stamp"
                                    tone={tone}
                                    delay={isFront ? impactDelay : 0}
                                    splatter={!prefersReduced}
                                  />
                                ) : undefined}
                              </AnimatePresence>
                            </PolicyCard>
                          </m.div>
                        </div>
                      </m.div>
                    )
                  })}
                </div>
              </m.div>
            </div>
          </div>
          <p className="sr-only" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
            {current
              ? formatCopy(ui.deck.live, {
                  name: current.name,
                  position: deck.active + 1,
                  total,
                  description: current.description,
                })
              : undefined}
          </p>
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
