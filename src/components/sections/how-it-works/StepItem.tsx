import { useInView } from 'motion/react'
import { useRef } from 'react'

import { StepStamp } from '@/components/sections/how-it-works/StepStamp'
import type { Step } from '@/data/steps'
import { cssVariable } from '@/lib/css-variable'

const MOBILE_STAMP_TILT = -8

interface StepItemProps {
  step: Step
  index: number
  current: boolean
  reached: boolean
  settled: boolean
}

export function StepItem({ step, index, current, reached, settled }: StepItemProps) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -40% 0px' })
  const stamped = settled || inView
  const dimmed = current ? '' : 'lg:text-graphite/50'

  return (
    <li
      ref={ref}
      data-motion="slide"
      style={cssVariable('--i', index + 1)}
      className="relative pl-10 lg:pb-6 lg:pl-12"
    >
      <span
        aria-hidden="true"
        className={`absolute top-[39px] left-0 z-10 size-3.5 rounded-full border-2 transition-colors duration-300 lg:top-[13px] ${
          stamped ? 'border-brand bg-brand' : 'border-stone bg-paper'
        } ${reached ? 'lg:border-brand lg:bg-brand' : 'lg:border-stone lg:bg-paper'}`}
      />
      <div className="flex flex-col gap-3 rounded-2xl bg-cream p-6 lg:gap-2 lg:bg-transparent lg:p-0">
        <div className="flex items-start justify-between gap-4">
          <span
            aria-hidden="true"
            className={`text-[44px] leading-none font-extrabold tracking-[-0.05em] text-accent tabular-nums transition-colors duration-500 lg:text-[40px] ${
              current ? '' : 'lg:text-graphite/40'
            }`}
          >
            {step.number}
          </span>
          <StepStamp
            label={step.stamp}
            on={stamped}
            size="sm"
            tilt={MOBILE_STAMP_TILT}
            className="mt-2 lg:hidden"
          />
        </div>
        <h3
          className={`text-2xl font-bold tracking-[-0.02em] text-ink transition-colors duration-500 ${dimmed}`}
        >
          {step.title}
        </h3>
        <p className={`leading-[1.6] text-graphite transition-colors duration-500 ${dimmed}`}>
          {step.description}
        </p>
      </div>
    </li>
  )
}
