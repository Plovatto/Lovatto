import {
  AnimatePresence,
  type Variants,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import {
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from 'react'

import { FilingCard } from '@/components/insurance/FilingCard'
import {
  filingBarClasses,
  filingNumberClasses,
  filingRuleClasses,
} from '@/components/insurance/filing-styles'
import { InsuranceIcon } from '@/components/insurance/InsuranceIcon'
import { QuoteLink } from '@/components/insurance/QuoteLink'
import { StepsRail } from '@/components/sections/how-it-works/StepsRail'
import { insurances } from '@/data/insurances'
import { cssVariable } from '@/lib/css-variable'
import { wrapIndex } from '@/lib/deck'
import { filingNumber, tabKeyTarget } from '@/lib/filing'
import { activeStepIndex } from '@/lib/steps-progress'

const total = insurances.length
const panelId = 'seguros-ficha'
const hoverIntentMilliseconds = 90
const scrollIdleMilliseconds = 2500
const manualHoldMilliseconds = 4000
const autoplayMilliseconds = 2800

const flipTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
  mass: 0.9,
  opacity: { duration: 0.22, ease: 'easeOut' },
} as const

const cardVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: 72 * direction,
    rotateX: -30 * direction,
    rotate: 3 * direction,
    scale: 0.94,
  }),
  center: { opacity: 1, y: 0, rotateX: 0, rotate: 0, scale: 1 },
  exit: (direction: number) => ({
    opacity: 0,
    y: -56 * direction,
    rotateX: 36 * direction,
    rotate: -4 * direction,
    scale: 0.9,
  }),
}

interface Selection {
  index: number
  direction: number
  touched: boolean
}

function tabId(slug: string): string {
  return `seguro-aba-${slug}`
}

export function InsuranceIndex() {
  const [selection, setSelection] = useState<Selection>({ index: 0, direction: 1, touched: false })
  const track = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const hoverTimer = useRef<number | undefined>(undefined)
  const idleTimer = useRef<number | undefined>(undefined)
  const autoplayTimer = useRef<number | undefined>(undefined)
  const engaged = useRef(false)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const current = insurances[selection.index]

  useEffect(
    () => () => {
      window.clearTimeout(hoverTimer.current)
      window.clearTimeout(idleTimer.current)
      window.clearInterval(autoplayTimer.current)
    },
    [],
  )

  function show(index: number, direction?: number) {
    setSelection((previous) =>
      previous.index === index
        ? previous
        : { index, direction: direction ?? (index > previous.index ? 1 : -1), touched: true },
    )
  }

  function isPinned(): boolean {
    const progress = scrollYProgress.get()

    return progress > 0 && progress < 1
  }

  function stopAutoplay() {
    window.clearTimeout(idleTimer.current)
    window.clearInterval(autoplayTimer.current)
  }

  function advance() {
    if (!isPinned()) {
      stopAutoplay()
      return
    }

    if (engaged.current || document.hidden) {
      return
    }

    setSelection((previous) => ({
      index: wrapIndex(previous.index + 1, total),
      direction: 1,
      touched: true,
    }))
  }

  function scheduleAutoplay(delay: number) {
    stopAutoplay()

    if (reducedMotion === true) {
      return
    }

    idleTimer.current = window.setTimeout(() => {
      autoplayTimer.current = window.setInterval(advance, autoplayMilliseconds)
    }, delay)
  }

  function select(index: number) {
    show(index)
    scheduleAutoplay(manualHoldMilliseconds)
  }

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (reducedMotion === true) {
      return
    }

    show(activeStepIndex(progress, total))
    scheduleAutoplay(scrollIdleMilliseconds)
  })

  function handleFocus(event: FocusEvent<HTMLDivElement>) {
    if (event.target.matches(':focus-visible')) {
      engaged.current = true
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      engaged.current = false
      scheduleAutoplay(manualHoldMilliseconds)
    }
  }

  function cancelHover() {
    window.clearTimeout(hoverTimer.current)
  }

  function handlePointerEnter(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (event.pointerType === 'touch') {
      return
    }

    cancelHover()
    hoverTimer.current = window.setTimeout(() => select(index), hoverIntentMilliseconds)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const target = tabKeyTarget(event.key, selection.index, insurances.length)

    if (target === undefined) {
      return
    }

    event.preventDefault()
    select(target)
    tabs.current[target]?.focus()
  }

  if (!current) {
    return null
  }

  return (
    <div
      ref={track}
      data-stage-root
      suppressHydrationWarning
      className="relative h-[300vh] motion-reduce:h-auto"
    >
      <div className="sticky top-[max(calc(var(--nav-height)_+_2rem),calc(50svh_+_var(--nav-height)_/_2_-_14rem))] motion-reduce:static">
        <div
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="grid w-full max-w-[880px] grid-cols-[minmax(0,1fr)_248px] items-start gap-14 xl:grid-cols-[minmax(0,1fr)_272px] xl:gap-20"
        >
          <div className="relative pl-5 motion-reduce:pl-0">
            <StepsRail progress={scrollYProgress} className="inset-y-0 motion-reduce:hidden" />
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Ramos de seguro"
              className="flex flex-col"
            >
              {insurances.map((insurance, index) => {
                const selected = index === selection.index

                return (
                  <button
                    key={insurance.slug}
                    ref={(node) => {
                      tabs.current[index] = node
                    }}
                    type="button"
                    role="tab"
                    id={tabId(insurance.slug)}
                    aria-selected={selected}
                    aria-controls={panelId}
                    tabIndex={selected ? 0 : -1}
                    data-active={selected}
                    onClick={() => select(index)}
                    onFocus={() => select(index)}
                    onKeyDown={handleKeyDown}
                    onPointerEnter={(event) => handlePointerEnter(event, index)}
                    onPointerLeave={cancelHover}
                    className="group relative grid w-full cursor-pointer grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-2 rounded-sm py-3 pr-2 pl-4 text-left text-graphite/60 transition-colors duration-300 ease-out-quart hover:text-graphite focus-visible:-outline-offset-2 data-[active=true]:text-ink"
                  >
                    <span
                      aria-hidden="true"
                      data-motion="rule"
                      style={cssVariable('--i', index)}
                      className={`absolute inset-x-0 top-0 ${filingRuleClasses}`}
                    />
                    <span aria-hidden="true" className={filingBarClasses} />
                    <span
                      data-motion="type"
                      style={cssVariable('--i', index + 1)}
                      className={filingNumberClasses}
                    >
                      {filingNumber(index)}
                    </span>
                    <span className="word-mask justify-self-start transition-[translate] duration-500 ease-out-expo group-data-[active=true]:translate-x-1.5">
                      <span
                        data-motion="word"
                        style={cssVariable('--i', index + 1)}
                        className="text-[1.375rem] leading-[1.1] font-semibold tracking-[-0.025em] xl:text-[1.5rem]"
                      >
                        {insurance.name}
                      </span>
                    </span>
                    <InsuranceIcon
                      name={insurance.icon}
                      className="insurance-icon size-6 scale-75 text-accent opacity-0 transition-[opacity,scale] duration-500 ease-out-expo group-data-[active=true]:scale-100 group-data-[active=true]:opacity-100"
                    />
                  </button>
                )
              })}
              <span
                aria-hidden="true"
                data-motion="rule"
                style={cssVariable('--i', total)}
                className={filingRuleClasses}
              />
            </div>
          </div>
          <div
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId(current.slug)}
            className="flex flex-col items-start gap-5"
          >
            <div
              data-motion="deal"
              style={cssVariable('--i', 2)}
              className="relative h-[336px] w-[248px] perspective-[1400px] xl:h-[368px] xl:w-[272px]"
            >
              <AnimatePresence initial={false} custom={selection.direction}>
                <m.div
                  key={current.slug}
                  custom={selection.direction}
                  variants={cardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={flipTransition}
                  className="absolute inset-0 origin-bottom"
                >
                  <div className="origin-top-left scale-[0.8] xl:scale-[0.877]">
                    <FilingCard
                      insurance={current}
                      index={selection.index}
                      stamped
                      splatter={selection.touched && reducedMotion !== true}
                    />
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
            <div data-motion="stamp" style={cssVariable('--i', 4)} className="w-full">
              <QuoteLink insurance={current} size="sm" className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
