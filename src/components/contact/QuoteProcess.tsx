import { microLabelClasses } from '@/components/contact/field-styles'
import { steps as defaultSteps } from '@/data/steps'
import { useCopyValue, useUi } from '@/i18n/CopyProvider'

export function QuoteProcess() {
  const ui = useUi()
  const steps = useCopyValue('steps', defaultSteps)

  return (
    <div className="flex flex-col gap-3 border-t border-stone pt-4">
      <p className={microLabelClasses}>{ui.quote.process}</p>
      <ol className="grid grid-cols-3 gap-3">
        {steps.map((step, index) => (
          <li key={step.number} className="flex min-w-0 flex-col gap-2">
            <span className="flex items-center gap-2">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-stone bg-paper font-mono text-[10px] text-accent tabular-nums">
                {step.number}
              </span>
              {index < steps.length - 1 ? (
                <span aria-hidden="true" className="flex-1 border-t border-dashed border-stone" />
              ) : undefined}
            </span>
            <span className="text-[13px] leading-[1.35] font-semibold text-balance text-ink">
              {step.title}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
