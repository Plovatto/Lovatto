import { type MotionValue, m, useAnimate, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'

import { easeOutExpo } from '@/components/motion/easing'
import { StepStamp } from '@/components/sections/how-it-works/StepStamp'
import { type StepField, steps as defaultSteps } from '@/data/steps'
import { useCopyValue, useUi } from '@/i18n/CopyProvider'
import { formatCopy } from '@/i18n/format'
import { cssVariable } from '@/lib/css-variable'
import { sliceProgress, stepTimeline, typedText } from '@/lib/steps-progress'

const stampTilts: readonly number[] = [-9, 7, -12]

interface SheetFieldProps {
  progress: MotionValue<number>
  stepIndex: number
  fieldIndex: number
  fieldCount: number
  field: StepField
}

function SheetField({ progress, stepIndex, fieldIndex, fieldCount, field }: SheetFieldProps) {
  const fill = useTransform(progress, (value) =>
    sliceProgress(
      sliceProgress(value, stepIndex, defaultSteps.length, stepTimeline.span),
      fieldIndex,
      fieldCount,
      stepTimeline.fillEnd,
    ),
  )
  const typed = useTransform(fill, (value) => typedText(field.value, value))

  return (
    <div className="grid grid-cols-[7rem_minmax(0,1fr)] items-end gap-3">
      <span className="pb-1.5 font-mono text-[10px] tracking-[0.16em] text-graphite uppercase">
        {field.label}
      </span>
      <span className="relative block min-h-[1.9em] pb-1.5 font-mono text-[15px] leading-[1.4] text-ink">
        <m.span>{typed}</m.span>
        <span className="absolute inset-x-0 bottom-0 h-px bg-stone" />
        <m.span
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-ink/60"
          style={{ scaleX: fill }}
        />
      </span>
    </div>
  )
}

interface PolicySheetProps {
  progress: MotionValue<number>
  stamped: number
  className: string
}

export function PolicySheet({ progress, stamped, className }: PolicySheetProps) {
  const ui = useUi()
  const steps = useCopyValue('steps', defaultSteps)
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const previous = useRef(stamped)

  useEffect(() => {
    if (stamped > previous.current) {
      animate(
        scope.current,
        { scale: [1, 0.985, 1], rotate: [0, -0.4, 0] },
        { duration: 0.32, delay: 0.05, ease: easeOutExpo },
      )
    }
    previous.current = stamped
  }, [stamped, animate, scope])

  return (
    <div
      aria-hidden="true"
      data-motion="sheet"
      style={cssVariable('--i', 2)}
      className={`w-full max-w-[440px] justify-self-end ${className}`}
    >
      <div
        ref={scope}
        className="relative flex flex-col rounded-2xl bg-cream p-8 shadow-[0_32px_60px_-24px_rgba(24,22,26,0.28)] ring-1 ring-ink/10 xl:p-10"
      >
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-graphite uppercase">
          <span>{ui.policy.proposal}</span>
          <span className="tabular-nums">{formatCopy(ui.policy.number, { number: '0427' })}</span>
        </div>
        <span className="mt-5 h-px bg-ink/15" />
        {steps.map((step, stepIndex) => {
          const last = stepIndex === steps.length - 1

          return (
            <div
              key={step.number}
              className={`relative flex flex-col gap-3 py-5 ${last ? 'pb-24' : 'border-b border-dashed border-stone'}`}
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                Item {step.number}
              </span>
              {step.fields.map((field, fieldIndex) => (
                <SheetField
                  key={field.label}
                  progress={progress}
                  stepIndex={stepIndex}
                  fieldIndex={fieldIndex}
                  fieldCount={step.fields.length}
                  field={field}
                />
              ))}
              <StepStamp
                label={step.stamp}
                on={stamped > stepIndex}
                size={last ? 'md' : 'sm'}
                tilt={stampTilts[stepIndex] ?? 0}
                className={`absolute right-0 z-10 ${last ? 'bottom-4' : 'top-4'}`}
              />
            </div>
          )
        })}
        <div className="mt-6 flex flex-col gap-2">
          <span className="h-px w-1/2 bg-ink/30" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-graphite uppercase">
            Lovatto Corretora de Seguros
          </span>
        </div>
      </div>
    </div>
  )
}
