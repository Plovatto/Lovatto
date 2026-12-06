import { FieldError } from '@/components/contact/FieldError'
import { focusLineClasses } from '@/components/contact/field-styles'
import { Icon } from '@/components/icons/Icon'
import { useUi } from '@/i18n/CopyProvider'

interface ConsentCheckboxProps {
  id: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  error?: string | undefined
}

export function ConsentCheckbox({ id, checked, onCheckedChange, error }: ConsentCheckboxProps) {
  const ui = useUi()
  const errorId = `${id}-error`
  const signed = checked || Boolean(error)

  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 pb-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onCheckedChange(event.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="mt-px flex size-[18px] shrink-0 items-center justify-center rounded-md border border-stone bg-cream text-white transition-colors duration-200 peer-checked:border-brand peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-brand peer-aria-invalid:border-brand"
        >
          <Icon
            name="check"
            className={`size-3.5 transition-[opacity,scale] duration-200 ease-out-quart ${checked ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
          />
        </span>
        <span className="text-[13px] leading-[1.5] text-graphite">
          {ui.quote.consentStart}{' '}
          <strong className="font-semibold text-ink">{ui.quote.consentPolicy}</strong>{' '}
          {ui.quote.consentEnd}
        </span>
      </label>
      <span aria-hidden="true" className="relative block h-px bg-ink/25">
        <span className={`${focusLineClasses} ${signed ? 'scale-x-100' : 'scale-x-0'}`} />
      </span>
      <FieldError id={errorId} message={error} />
    </div>
  )
}
