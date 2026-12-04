import {
  LazyMotion,
  MotionConfig,
  type MotionValue,
  domAnimation,
  m,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useId, useRef, useState } from 'react'

import { steps } from '@/data/steps'
import { activeStepCount, segmentProgress } from '@/lib/steps-progress'

const DASHES = '6 8'

interface LineProps {
  progress: MotionValue<number>
  vertical?: boolean
  className?: string
}

function DashedLine({ progress, vertical = false, className }: LineProps) {
  const maskId = useId().replace(/:/g, '')
  const coords = vertical
    ? { x1: 1, y1: 0, x2: 1, y2: '100%' }
    : { x1: 0, y1: 1, x2: '100%', y2: 1 }

  return (
    <svg aria-hidden="true" focusable="false" className={`size-full overflow-visible ${className}`}>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="9999" height="9999">
          <m.line {...coords} stroke="white" strokeWidth={6} style={{ pathLength: progress }} />
        </mask>
      </defs>
      <line
        {...coords}
        stroke="var(--color-stone)"
        strokeWidth={2}
        strokeDasharray={DASHES}
        strokeLinecap="round"
      />
      <line
        {...coords}
        stroke="var(--color-brand)"
        strokeWidth={2}
        strokeDasharray={DASHES}
        strokeLinecap="round"
        mask={`url(#${maskId})`}
      />
    </svg>
  )
}

interface SegmentProps {
  progress: MotionValue<number>
  index: number
}

function Segment({ progress, index }: SegmentProps) {
  const local = useTransform(progress, (value) => segmentProgress(value, index, steps.length))

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-16 left-[-20px] h-[calc(100%+27px)] w-0.5 md:top-[-36px] md:left-[43px] md:h-0.5 md:w-[calc(100%+27px)]"
    >
      <DashedLine progress={local} vertical className="md:hidden" />
      <DashedLine progress={local} className="hidden md:block" />
    </span>
  )
}

export function HowItWorksSteps() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 80%', 'end 60%'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const settled = useMotionValue(1)
  const progress = reduced ? settled : smooth
  const [liveActive, setLiveActive] = useState(() => activeStepCount(smooth.get(), steps.length))
  const active = reduced ? steps.length : liveActive

  useMotionValueEvent(smooth, 'change', (value) => {
    setLiveActive(activeStepCount(value, steps.length))
  })

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ol
          ref={listRef}
          className="relative flex flex-col gap-6 pl-9 md:grid md:grid-cols-3 md:pl-0"
        >
          {steps.map((step, index) => {
            const on = index < active
            const last = index === steps.length - 1

            return (
              <li
                key={step.number}
                className={`relative flex flex-col gap-5 rounded-[28px] border-[1.5px] p-7 transition-[background-color,border-color,box-shadow] duration-500 ease-out-quart md:p-9 ${
                  on
                    ? 'border-brand bg-white shadow-[0_24px_48px_-16px_rgba(214,41,46,0.12)]'
                    : 'border-transparent bg-cream shadow-[0_24px_48px_-16px_rgba(214,41,46,0)]'
                }`}
              >
                <m.span
                  aria-hidden="true"
                  animate={{ scale: on ? 1.5 : 1 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                  className={`absolute top-[57px] left-[-26px] z-10 size-3.5 rounded-full border-2 transition-colors duration-300 md:top-[-42px] md:left-9 ${
                    on ? 'border-brand bg-brand' : 'border-stone bg-white'
                  }`}
                />
                {!last && <Segment progress={progress} index={index} />}
                <div className="flex items-center justify-between">
                  <m.span
                    aria-hidden="true"
                    animate={{ scale: on ? 1 : 0.82 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className={`origin-left font-serif text-[72px] leading-none italic transition-[color,-webkit-text-stroke-color] duration-500 [-webkit-text-stroke:1.5px_var(--color-brand)] ${
                      on ? 'text-brand' : 'text-transparent'
                    }`}
                  >
                    {step.number}
                  </m.span>
                  <m.span
                    {...(last && on
                      ? { animate: { scale: [1, 1.35, 0.94, 1], rotate: [0, -9, 4, 0] } }
                      : {})}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      last ? 'bg-brand text-white' : 'bg-white text-graphite'
                    }`}
                  >
                    {step.badge}
                  </m.span>
                </div>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-ink">{step.title}</h3>
                <p className="leading-[1.6] text-graphite">{step.description}</p>
              </li>
            )
          })}
        </ol>
      </LazyMotion>
    </MotionConfig>
  )
}
