import type { ReactNode } from 'react'

import { type QuoteValues, extraFieldsFor, insuranceStep, stepOfField } from '@/lib/quote-form'
import { extraAnswerLines, insuranceNameOf } from '@/lib/quote-message'

interface QuoteSummaryProps {
  values: QuoteValues
  onEdit: (step: number) => void
}

interface SummaryRowProps {
  term: string
  editLabel: string
  onEdit: () => void
  children: ReactNode
}

function SummaryRow({ term, editLabel, onEdit, children }: SummaryRowProps) {
  return (
    <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 py-3">
      <dt className="font-mono text-[11px] tracking-[0.12em] text-graphite uppercase">{term}</dt>
      <dd className="flex min-w-0 flex-col gap-0.5 text-[13px] leading-[1.45] text-graphite">
        {children}
      </dd>
      <dd>
        <button
          type="button"
          onClick={onEdit}
          aria-label={editLabel}
          className="cursor-pointer text-[13px] font-bold text-accent underline-offset-2 hover:underline"
        >
          editar
        </button>
      </dd>
    </div>
  )
}

export function QuoteSummary({ values, onEdit }: QuoteSummaryProps) {
  const details = extraAnswerLines(extraFieldsFor(values.insurance), values.extras)
  const message = values.message.trim()

  return (
    <dl className="divide-y divide-dashed divide-stone border-y border-dashed border-stone">
      <SummaryRow
        term="Você"
        editLabel="Editar seus dados"
        onEdit={() => onEdit(stepOfField('name'))}
      >
        <span className="truncate text-[14px] font-semibold text-ink">{values.name.trim()}</span>
        <span className="tabular-nums">{values.phone}</span>
      </SummaryRow>
      <SummaryRow
        term="Seguro"
        editLabel="Editar detalhes do seguro"
        onEdit={() => onEdit(insuranceStep)}
      >
        <span className="text-[14px] font-semibold text-ink">
          {insuranceNameOf(values.insurance)}
        </span>
        {details.length > 0 ? (
          <span className="line-clamp-2">{details.join(' · ')}</span>
        ) : undefined}
        {message ? <span className="line-clamp-2">Mensagem: {message}</span> : undefined}
      </SummaryRow>
    </dl>
  )
}
