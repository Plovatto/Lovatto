import { m } from 'motion/react'

import { selectionSpring } from '@/components/contact/field-styles'
import { Icon } from '@/components/icons/Icon'
import { stampSpring } from '@/components/stamp-styles'
import { useUi } from '@/i18n/CopyProvider'
import { quoteSteps } from '@/lib/quote-form'

interface QuoteStepTabsProps {
  current: number
  isDone: (step: number) => boolean
  onSelect: (step: number) => void
}

function badgeClasses(active: boolean, done: boolean): string {
  if (active) {
    return 'border-brand bg-brand text-on-brand'
  }

  return done ? 'border-brand text-accent' : 'border-transparent text-graphite group-hover:text-ink'
}

export function QuoteStepTabs({ current, isDone, onSelect }: QuoteStepTabsProps) {
  const ui = useUi()

  return (
    <ol aria-label={ui.quote.stepsLabel} className="grid grid-cols-3 border-b border-stone">
      {quoteSteps.map((step, index) => {
        const active = index === current
        const done = !active && isDone(index)

        return (
          <li key={step.id} className="min-w-0">
            <button
              type="button"
              aria-current={active ? 'step' : undefined}
              onClick={() => onSelect(index)}
              className={`group relative flex w-full cursor-pointer flex-col items-start gap-1.5 pt-0.5 pb-3 text-left text-[13px] leading-5 font-semibold transition-colors duration-200 ease-out-quart hover:text-ink sm:min-h-11 sm:flex-row sm:items-center sm:gap-2 ${active ? 'text-ink' : 'text-graphite'}`}
            >
              <span
                aria-hidden="true"
                className={`flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] tabular-nums transition-colors duration-200 ease-out-quart ${badgeClasses(active, done)}`}
              >
                {done ? (
                  <m.span
                    initial={{ opacity: 0, scale: 1.6, rotate: -32 }}
                    animate={{ opacity: 1, scale: 1, rotate: -10 }}
                    transition={stampSpring}
                    className="flex"
                  >
                    <Icon name="check" className="size-3" />
                  </m.span>
                ) : (
                  String(index + 1).padStart(2, '0')
                )}
              </span>
              <span className="truncate">{ui.quote.steps[step.id]}</span>
              {done ? <span className="sr-only">{ui.quote.stepDone}</span> : undefined}
              {active ? (
                <m.span
                  aria-hidden="true"
                  layoutId="quote-step-underline"
                  transition={selectionSpring}
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand"
                />
              ) : undefined}
            </button>
          </li>
        )
      })}
    </ol>
  )
}
