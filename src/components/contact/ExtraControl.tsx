import { ChoiceField } from '@/components/contact/ChoiceField'
import { FloatingField } from '@/components/contact/FloatingField'
import { SelectField } from '@/components/contact/SelectField'
import type { QuoteExtraField } from '@/data/quote-fields'
import { useUi } from '@/i18n/CopyProvider'

const CEP_MAX_LENGTH = 9

interface ExtraControlProps {
  field: QuoteExtraField
  id: string
  value: string
  error?: string | undefined
  onValueChange: (value: string) => void
  onBlur: () => void
}

export function ExtraControl({
  field,
  id,
  value,
  error,
  onValueChange,
  onBlur,
}: ExtraControlProps) {
  const ui = useUi()

  switch (field.kind) {
    case 'choice':
      return (
        <ChoiceField
          id={id}
          legend={field.label}
          value={value}
          options={field.options}
          optionLabels={field.optionLabels}
          onValueChange={onValueChange}
        />
      )
    case 'select':
      return (
        <SelectField
          id={id}
          label={field.label}
          value={value}
          options={field.options.map((option, index) => ({
            value: option,
            label: field.optionLabels?.[index] ?? option,
          }))}
          onValueChange={onValueChange}
        />
      )
    case 'cep':
      return (
        <FloatingField
          id={id}
          label={field.label}
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={CEP_MAX_LENGTH}
          hint={ui.quote.cepHint}
          value={value}
          error={error}
          onValueChange={onValueChange}
          onBlur={onBlur}
        />
      )
    case 'number':
      return (
        <FloatingField
          id={id}
          label={field.label}
          inputMode="numeric"
          maxLength={field.maxLength}
          hint={field.placeholder}
          value={value}
          error={error}
          onValueChange={onValueChange}
          onBlur={onBlur}
        />
      )
    case 'text':
      return (
        <FloatingField
          id={id}
          label={field.label}
          maxLength={field.maxLength}
          hint={field.placeholder}
          value={value}
          error={error}
          onValueChange={onValueChange}
          onBlur={onBlur}
        />
      )
  }
}
