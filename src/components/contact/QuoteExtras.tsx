import { ExtraControl } from '@/components/contact/ExtraControl'
import { type QuoteExtraField, quoteExtraFields } from '@/data/quote-fields'
import { useCopyValue, useUi } from '@/i18n/CopyProvider'
import { extraFieldsFor } from '@/lib/quote-form'

interface QuoteExtrasProps {
  insurance: string
  answers: Readonly<Record<string, string>>
  errors: Readonly<Record<string, string>>
  idPrefix: string
  onAnswerChange: (field: QuoteExtraField, value: string) => void
  onAnswerBlur: (field: QuoteExtraField) => void
}

export function extraControlId(idPrefix: string, fieldId: string): string {
  return `${idPrefix}-extra-${fieldId}`
}

function fieldClasses(field: QuoteExtraField): string {
  const span = field.wide ? 'sm:col-span-2' : ''
  const stacking = field.kind === 'select' ? 'relative z-10 focus-within:z-20' : ''

  return `${span} ${stacking}`.trim()
}

export function QuoteExtras({
  insurance,
  answers,
  errors,
  idPrefix,
  onAnswerChange,
  onAnswerBlur,
}: QuoteExtrasProps) {
  const ui = useUi()
  const quoteFields = useCopyValue('quoteFields', quoteExtraFields)

  return (
    <div
      role="group"
      aria-label={ui.quote.extras}
      className="grid items-end gap-y-6 sm:grid-cols-2 sm:gap-x-6"
    >
      {extraFieldsFor(insurance, quoteFields).map((field) => (
        <div key={field.id} className={fieldClasses(field)}>
          <ExtraControl
            field={field}
            id={extraControlId(idPrefix, field.id)}
            value={answers[field.id] ?? ''}
            error={errors[field.id]}
            onValueChange={(value) => onAnswerChange(field, value)}
            onBlur={() => onAnswerBlur(field)}
          />
        </div>
      ))}
    </div>
  )
}
