import { FieldError } from '@/components/contact/FieldError'
import { focusLineClasses, microLabelClasses } from '@/components/contact/field-styles'
import { Icon } from '@/components/icons/Icon'

interface ConsentCheckboxProps {
  id: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  error?: string | undefined
}

export function ConsentCheckbox({ id, checked, onCheckedChange, error }: ConsentCheckboxProps) {
  const errorId = `${id}-error`
  const signed = checked || Boolean(error)

  return (
    <div className="pt-2">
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
          Concordo com a <strong className="font-semibold text-ink">Política de Privacidade</strong>{' '}
          (LGPD).
        </span>
      </label>
      <span aria-hidden="true" className="relative block h-px bg-ink/25">
        <span className={`${focusLineClasses} ${signed ? 'scale-x-100' : 'scale-x-0'}`} />
      </span>
      <span aria-hidden="true" className={`mt-2 block ${microLabelClasses}`}>
        Aceite do proponente
      </span>
      <FieldError id={errorId} message={error} />
    </div>
  )
}
