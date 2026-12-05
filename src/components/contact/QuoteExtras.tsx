import { ExtraControl } from '@/components/contact/ExtraControl'
import type { QuoteExtraField } from '@/data/quote-fields'
import { extraFieldsFor } from '@/lib/quote-form'

interface QuoteExtrasProps {
  insurance: string
  answers: Readonly<Record<string, string>>
  idPrefix: string
  onAnswerChange: (field: QuoteExtraField, value: string) => void
}

function fieldClasses(field: QuoteExtraField): string {
  const span = field.wide ? 'sm:col-span-2' : ''
  const stacking = field.kind === 'select' ? 'relative z-10 focus-within:z-20' : ''

  return `${span} ${stacking}`.trim()
}

export function QuoteExtras({ insurance, answers, idPrefix, onAnswerChange }: QuoteExtrasProps) {
  return (
    <div
      role="group"
      aria-label="Detalhes para agilizar a cotação"
      className="grid gap-4 sm:grid-cols-2 sm:gap-x-3"
    >
      {extraFieldsFor(insurance).map((field) => (
        <div key={field.id} className={fieldClasses(field)}>
          <ExtraControl
            field={field}
            id={`${idPrefix}-extra-${field.id}`}
            value={answers[field.id] ?? ''}
            onValueChange={(value) => onAnswerChange(field, value)}
          />
        </div>
      ))}
    </div>
  )
}
