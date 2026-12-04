import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  type PanInfo,
  type TargetAndTransition,
  type Transition,
  domMax,
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import {
  type FocusEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

import { DeckControls } from '@/components/hero/DeckControls'
import { PolicyCard, type PolicyGlare, policyTones } from '@/components/hero/PolicyCard'
import { ProtectedStamp } from '@/components/hero/ProtectedStamp'
import { RotatingSeal } from '@/components/hero/RotatingSeal'
import { Icon } from '@/components/icons/Icon'
import { contact } from '@/data/contact'
import { insurances } from '@/data/insurances'
import { cssVariable } from '@/lib/css-variable'
import {
  type CardMotion,
  type DeckDirection,
  cardMotion,
  deckDepth,
  swipeDirection,
  wrapIndex,
} from '@/lib/deck'
import { type Box, pointerRatio } from '@/lib/pointer'

const cycleSeconds = 4
const total = insurances.length

const slots = [
  { x: 0, y: 0, rotate: -3, opacity: 1 },
  { x: 84, y: -100, rotate: 9, opacity: 1 },
  { x: -75, y: -56, rotate: -14, opacity: 1 },
]

const hiddenSlot = { x: -40, y: -70, rotate: -8, opacity: 0 }

const shiftTransition: Transition = {
  type: 'spring',
  stiffness: 210,
  damping: 24,
  mass: 0.9,
  opacity: { duration: 0.35 },
  zIndex: { duration: 0 },
}

const flightTimes = [0, 0.45, 1]
const flightTransition: Transition = {
  duration: 0.95,
  times: flightTimes,
  ease: ['easeOut', [0.16, 1, 0.3, 1]],
  zIndex: { duration: 0.95, times: [0, 0.44, 0.45, 1], ease: 'linear' },
}

const tiltSpring = { stiffness: 160, damping: 18, mass: 0.6 }

const enterFrontZ = [0, 0, total + 1, total]

function cardTarget(depth: number, motion: CardMotion): TargetAndTransition {
  const slot = slots[depth] ?? hiddenSlot
  const zIndex = total - depth

  if (motion === 'exit-back') {
    return {
      x: [null, -330, slot.x],
      y: [null, 34, slot.y],
      rotate: [null, -22, slot.rotate],
      opacity: [null, 1, slot.opacity],
      zIndex: [total + 1, total + 1, zIndex, zIndex],
      transition: flightTransition,
    }
  }

  if (motion === 'enter-front') {
    return {
      x: [null, -330, slot.x],
      y: [null, 34, slot.y],
      rotate: [null, -18, slot.rotate],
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

type Playback = 'auto' | 'paused' | 'playing'

export default function HeroDeck() {
  const slidesId = useId()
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

  const [deck, setDeck] = useState<DeckState>({ active: 0, direction: 0, arrivals: 0 })
  const [playback, setPlayback] = useState<Playback>('auto')
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const autoplay = playback === 'playing' || (playback === 'auto' && hydrated && !prefersReduced)
  const focusPaused = focused && playback === 'auto'
  const rotating = autoplay && inView && !documentHidden && !hovered && !focusPaused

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
    setHovered(true)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || prefersReduced || !stageBox.current) {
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
    setHovered(false)
    resetTilt()
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setFocused(false)
    }
  }

  const handleDragEnd = (_event: unknown, info: PanInfo) => {
    go(swipeDirection(info.offset.x, info.velocity.x))
  }

  const togglePlayback = () => {
    setPlayback(autoplay ? 'paused' : 'playing')
  }

  const current = insurances[deck.active]
  const impactDelay = deck.arrivals === 0 ? 1.5 : deck.direction === -1 ? 0.8 : 0.38

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <div
          ref={regionRef}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Seguros da Lovatto"
          className="relative flex flex-col items-center gap-4"
          onFocus={() => setFocused(true)}
          onBlur={handleBlur}
        >
          <div className="relative h-[410px] w-full min-[1400px]:h-[574px] sm:h-[560px] lg:h-[434px] xl:h-[560px]">
            <div
              className="absolute top-0 left-1/2 h-[700px] w-[560px] origin-top -translate-x-1/2 scale-[0.586] perspective-[1400px] min-[1400px]:scale-[0.82] sm:scale-[0.8] lg:scale-[0.62] xl:scale-[0.8]"
              onPointerEnter={handlePointerEnter}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <m.div className="absolute inset-0 transform-3d" style={{ rotateX, rotateY }}>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[340px] left-[286px] -translate-z-[60px]"
                >
                  {(prefersReduced ? [] : [0, 1]).map((ring) => (
                    <m.span
                      key={`ring-${ring}-${deck.arrivals}`}
                      className="absolute top-1/2 left-1/2 -mt-[260px] -ml-[260px] size-[520px] rounded-full border-2 border-brand/70 shadow-[0_0_60px_rgba(215,40,47,0.35),inset_0_0_60px_rgba(215,40,47,0.25)]"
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
                <m.div
                  id={slidesId}
                  className="absolute inset-0"
                  initial={false}
                  animate={deck.arrivals % 2 === 0 ? 'even' : 'odd'}
                  variants={{
                    even: { x: [0, -7, 6, -4, 2, 0] },
                    odd: { x: [0, -7, 6, -4, 2, 0] },
                  }}
                  transition={{ delay: impactDelay + 0.12, duration: 0.45 }}
                >
                  {insurances.map((insurance, index) => {
                    const depth = deckDepth(index, deck.active, total)
                    const isFront = depth === 0
                    const motion = prefersReduced
                      ? 'shift'
                      : cardMotion(depth, total, deck.direction)
                    const stamped = isFront || (deck.direction === 1 && depth === total - 1)
                    const tone = policyTones[index % policyTones.length] ?? 'cream'

                    return (
                      <m.div
                        key={insurance.slug}
                        role={isFront ? 'group' : undefined}
                        aria-roledescription={isFront ? 'slide' : undefined}
                        aria-label={
                          isFront ? `${index + 1} de ${total}: ${insurance.name}` : undefined
                        }
                        aria-hidden={isFront ? undefined : true}
                        className={`absolute top-[162px] left-[131px] ${isFront ? 'cursor-grab touch-pan-y active:cursor-grabbing' : 'pointer-events-none'}`}
                        initial={false}
                        animate={cardTarget(depth, motion)}
                        drag={isFront ? 'x' : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.6}
                        onDragEnd={handleDragEnd}
                      >
                        <div
                          className="hero-card-drop"
                          style={cssVariable('--i', Math.max(0, 2 - index))}
                        >
                          <PolicyCard
                            insurance={insurance}
                            tone={tone}
                            glare={isFront ? glare : undefined}
                          >
                            <AnimatePresence>
                              {stamped ? (
                                <ProtectedStamp
                                  key="stamp"
                                  tone={tone}
                                  delay={isFront ? impactDelay : 0}
                                  splatter={!prefersReduced}
                                />
                              ) : undefined}
                            </AnimatePresence>
                          </PolicyCard>
                        </div>
                      </m.div>
                    )
                  })}
                </m.div>
                <div className="absolute top-[442px] left-[51px] translate-z-[70px]">
                  <div className="hero-pop" style={cssVariable('--delay', '1000ms')}>
                    <RotatingSeal href="#contato" />
                  </div>
                </div>
              </m.div>
              <div className="absolute top-[618px] left-[250px]">
                <div className="hero-pop" style={cssVariable('--delay', '1250ms')}>
                  <a
                    href={`tel:+${contact.claims.phone}`}
                    className="hero-float hero-loop flex items-center gap-2.5 rounded-full border border-white/16 bg-white/10 py-2.5 pr-[18px] pl-2.5 text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/16"
                  >
                    <span className="rounded-full bg-brand p-2">
                      <Icon name="phone" className="size-3.5" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[11px] font-medium text-white/60">
                        {contact.claims.label}
                      </span>
                      <span className="text-sm font-bold">{contact.claims.display}</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <DeckControls
            index={deck.active}
            total={total}
            playing={autoplay}
            rotating={rotating}
            cycleSeconds={cycleSeconds}
            slidesId={slidesId}
            onPrevious={() => go(-1)}
            onNext={() => go(1)}
            onToggle={togglePlayback}
          />
          <p className="sr-only" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
            {current
              ? `Seguro ${current.name}, ${deck.active + 1} de ${total}. ${current.description}`
              : undefined}
          </p>
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
