import { ChoiceField } from '@/components/contact/ChoiceField'
import { FloatingField } from '@/components/contact/FloatingField'
import { SelectField } from '@/components/contact/SelectField'
import type { QuoteExtraField } from '@/data/quote-fields'

const CEP_MAX_LENGTH = 9

interface ExtraControlProps {
  field: QuoteExtraField
  id: string
  value: string
  onValueChange: (value: string) => void
}

export function ExtraControl({ field, id, value, onValueChange }: ExtraControlProps) {
  switch (field.kind) {
    case 'choice':
      return (
        <ChoiceField
          id={id}
          legend={field.label}
          value={value}
          options={field.options}
          onValueChange={onValueChange}
        />
      )
    case 'select':
      return (
        <SelectField
          id={id}
          label={field.label}
          value={value}
          options={field.options.map((option) => ({ value: option, label: option }))}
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
          hint="00000-000"
          value={value}
          onValueChange={onValueChange}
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
          onValueChange={onValueChange}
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
          onValueChange={onValueChange}
        />
      )
  }
}
