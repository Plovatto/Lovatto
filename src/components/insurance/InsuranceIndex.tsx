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

import { useMediaQuery } from '@/components/hooks/useMediaQuery'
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
import { useCopyValue, useUi } from '@/i18n/CopyProvider'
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
const sideBySideQuery = '(min-width: 48rem)'
const pinnableQuery = '(min-height: 30rem)'

const trackClasses = 'h-[340svh] motion-reduce:h-auto md:h-[300vh] md:motion-reduce:h-auto'

const pinClasses =
  'sticky top-[calc(var(--nav-height)+0.5rem)] h-[calc(100svh-var(--nav-height)-0.5rem)] pb-16 motion-reduce:static motion-reduce:h-auto motion-reduce:pb-0 md:h-auto md:pb-0 md:top-[max(calc(var(--nav-height)_+_2rem),calc(50svh_+_var(--nav-height)_/_2_-_14rem))]'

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
  const ui = useUi()
  const localizedInsurances = useCopyValue('insurances', insurances)
  const [selection, setSelection] = useState<Selection>({ index: 0, direction: 1, touched: false })
  const track = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const hoverTimer = useRef<number | undefined>(undefined)
  const idleTimer = useRef<number | undefined>(undefined)
  const autoplayTimer = useRef<number | undefined>(undefined)
  const engaged = useRef(false)
  const scrollIndex = useRef<number | undefined>(undefined)
  const reducedMotion = useReducedMotion()
  const sideBySide = useMediaQuery(sideBySideQuery, true)
  const pinnable = useMediaQuery(pinnableQuery, true)
  const scrollDriven = pinnable && reducedMotion !== true
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const current = localizedInsurances[selection.index]

  useEffect(
    () => () => {
      window.clearTimeout(hoverTimer.current)
      window.clearTimeout(idleTimer.current)
      window.clearInterval(autoplayTimer.current)
    },
    [],
  )

  useEffect(() => {
    const tab = tabs.current[selection.index]
    const list = tab?.parentElement

    if (sideBySide || !tab || !list || list.scrollWidth <= list.clientWidth) {
      return
    }

    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: reducedMotion === true ? 'auto' : 'smooth',
    })
  }, [selection.index, reducedMotion, sideBySide])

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

    if (!scrollDriven) {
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
    if (!scrollDriven) {
      return
    }

    const index = activeStepIndex(progress, total)

    if (index !== scrollIndex.current) {
      scrollIndex.current = index
      show(index)
    }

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
      className={`relative ${pinnable ? trackClasses : ''}`}
    >
      <div className={`flex flex-col justify-center-safe md:block ${pinnable ? pinClasses : ''}`}>
        <div
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="flex min-h-0 w-full flex-1 flex-col gap-4 md:grid md:max-w-[880px] md:grid-cols-[minmax(0,1fr)_248px] md:items-start md:gap-10 lg:gap-14 xl:grid-cols-[minmax(0,1fr)_272px] xl:gap-20"
        >
          <div className="relative flex flex-col gap-3 md:block md:pl-5 md:motion-reduce:pl-0">
            <StepsRail
              progress={scrollYProgress}
              className={`inset-y-0 hidden ${pinnable ? 'md:block md:motion-reduce:hidden' : ''}`}
            />
            <div
              role="tablist"
              aria-orientation={sideBySide ? 'vertical' : 'horizontal'}
              aria-label={ui.insuranceLines.tabs}
              className="relative -mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 sm:ml-0 sm:pl-0 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:px-0"
            >
              {localizedInsurances.map((insurance, index) => {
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
                    className="group relative flex min-h-11 shrink-0 cursor-pointer touch-manipulation items-center gap-2 rounded-full border border-stone px-4 text-left text-graphite transition-colors duration-300 ease-out-quart focus-visible:-outline-offset-2 data-[active=true]:border-ink data-[active=true]:bg-ink data-[active=true]:text-cream md:grid md:min-h-0 md:w-full md:grid-cols-[2.25rem_minmax(0,1fr)_auto] md:gap-x-2 md:rounded-sm md:border-0 md:py-3 md:pr-2 md:pl-4 md:text-graphite/60 md:hover:text-graphite md:data-[active=true]:bg-transparent md:data-[active=true]:text-ink"
                  >
                    <span
                      aria-hidden="true"
                      data-motion="rule"
                      style={cssVariable('--i', index)}
                      className={`absolute inset-x-0 top-0 max-md:hidden ${filingRuleClasses}`}
                    />
                    <span aria-hidden="true" className={`max-md:hidden ${filingBarClasses}`} />
                    <span
                      data-motion="type"
                      style={cssVariable('--i', index + 1)}
                      className={`${filingNumberClasses} max-md:group-data-[active=true]:text-cream/70`}
                    >
                      {filingNumber(index)}
                    </span>
                    <span className="word-mask justify-self-start transition-[translate] duration-500 ease-out-expo md:group-data-[active=true]:translate-x-1.5">
                      <span
                        data-motion="word"
                        style={cssVariable('--i', index + 1)}
                        className="text-sm font-semibold whitespace-nowrap md:text-[1.375rem] md:leading-[1.1] md:tracking-[-0.025em] xl:text-[1.5rem]"
                      >
                        {insurance.name}
                      </span>
                    </span>
                    <InsuranceIcon
                      name={insurance.icon}
                      className="insurance-icon size-6 scale-75 text-accent opacity-0 transition-[opacity,scale] duration-500 ease-out-expo group-data-[active=true]:scale-100 group-data-[active=true]:opacity-100 max-md:hidden"
                    />
                  </button>
                )
              })}
              <span
                aria-hidden="true"
                data-motion="rule"
                style={cssVariable('--i', total)}
                className={`max-md:hidden ${filingRuleClasses}`}
              />
            </div>
            <StepsRail
              axis="x"
              progress={scrollYProgress}
              className={`motion-reduce:hidden md:hidden ${pinnable ? 'block' : 'hidden'}`}
            />
          </div>
          <div
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId(current.slug)}
            className="filing-panel flex flex-1 flex-col items-center justify-center-safe gap-4 md:items-start md:justify-start md:gap-5"
          >
            <div
              data-motion="deal"
              style={cssVariable('--i', 2)}
              className="filing-frame relative perspective-[1400px]"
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
                  <div className="origin-top-left scale-(--card-scale)">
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
            <div
              data-motion="stamp"
              style={cssVariable('--i', 4)}
              className="w-full max-w-[max(calc(310px*var(--card-scale)),16.5rem)] md:max-w-[calc(310px*var(--card-scale))]"
            >
              <QuoteLink insurance={current} size="sm" className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
