import type { ReactNode } from 'react'

import { microLabelClasses } from '@/components/contact/field-styles'
import { insurances as defaultInsurances } from '@/data/insurances'
import { quoteExtraFields } from '@/data/quote-fields'
import { useCopyValue, useUi } from '@/i18n/CopyProvider'
import { type QuoteValues, extraFieldsFor, insuranceStep, stepOfField } from '@/lib/quote-form'
import { extraAnswerEntries, insuranceNameOf } from '@/lib/quote-message'

interface QuoteSummaryProps {
  values: QuoteValues
  onEdit: (step: number) => void
}

interface SummaryBlockProps {
  term: string
  editLabel: string
  editText: string
  onEdit: () => void
  children: ReactNode
}

function SummaryBlock({ term, editLabel, editText, onEdit, children }: SummaryBlockProps) {
  return (
    <div className="flex flex-col gap-2 px-4 py-3.5">
      <div className="flex items-center justify-between gap-3">
        <dt className={microLabelClasses}>{term}</dt>
        <button
          type="button"
          onClick={onEdit}
          aria-label={editLabel}
          className="-my-1 cursor-pointer rounded-full px-2 py-1 text-[12px] font-semibold text-accent transition-colors duration-200 ease-out-quart hover:bg-blush"
        >
          {editText}
        </button>
      </div>
      <dd className="flex min-w-0 flex-col gap-1">{children}</dd>
    </div>
  )
}

export function QuoteSummary({ values, onEdit }: QuoteSummaryProps) {
  const ui = useUi()
  const quoteFields = useCopyValue('quoteFields', quoteExtraFields)
  const insurances = useCopyValue('insurances', defaultInsurances)
  const details = extraAnswerEntries(extraFieldsFor(values.insurance, quoteFields), values.extras)
  const message = values.message.trim()

  return (
    <dl className="divide-y divide-dashed divide-stone rounded-xl border border-stone bg-cream/50">
      <SummaryBlock
        term={ui.quote.summaryYou}
        editLabel={ui.quote.editYou}
        editText={ui.quote.edit}
        onEdit={() => onEdit(stepOfField('name'))}
      >
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <span className="truncate text-[15px] font-semibold text-ink">{values.name.trim()}</span>
          <span className="text-[13px] text-graphite tabular-nums">{values.phone}</span>
        </span>
      </SummaryBlock>
      <SummaryBlock
        term={ui.quote.summaryInsurance}
        editLabel={ui.quote.editInsurance}
        editText={ui.quote.edit}
        onEdit={() => onEdit(insuranceStep)}
      >
        <span className="text-[15px] font-semibold text-ink">
          {insuranceNameOf(values.insurance, insurances)}
        </span>
        {details.length > 0 ? (
          <span className="mt-1 grid grid-cols-2 gap-x-4 gap-y-2">
            {details.map((entry) => (
              <span key={entry.label} className="flex min-w-0 flex-col">
                <span className="truncate text-[11.5px] leading-4 text-graphite">
                  {entry.label}
                </span>
                <span className="truncate text-[13px] leading-5 text-ink">{entry.value}</span>
              </span>
            ))}
          </span>
        ) : undefined}
        {message ? (
          <span className="mt-2 border-l-2 border-brand/40 pl-3 text-[13px] leading-[1.5] text-graphite italic">
            <span className="line-clamp-2 [overflow-wrap:anywhere]">{message}</span>
          </span>
        ) : undefined}
      </SummaryBlock>
    </dl>
  )
}
