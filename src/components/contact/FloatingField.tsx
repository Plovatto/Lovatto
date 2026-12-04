import type { ChangeEvent, HTMLInputTypeAttribute } from 'react'

import { FieldError } from '@/components/contact/FieldError'
import { controlClasses, peerLabelClasses } from '@/components/contact/field-styles'

interface FloatingFieldProps {
  id: string
  label: string
  value: string
  onValueChange: (value: string) => void
  onBlur?: () => void
  error?: string | undefined
  type?: HTMLInputTypeAttribute
  inputMode?: 'text' | 'numeric' | 'tel'
  autoComplete?: string
  maxLength?: number
  multiline?: boolean
}

export function FloatingField({
  id,
  label,
  value,
  onValueChange,
  onBlur,
  error,
  type = 'text',
  inputMode,
  autoComplete,
  maxLength,
  multiline = false,
}: FloatingFieldProps) {
  const errorId = `${id}-error`

  const shared = {
    id,
    value,
    placeholder: ' ',
    autoComplete,
    maxLength,
    onBlur,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    className: `peer ${controlClasses}`,
  }

  return (
    <div>
      <div className="relative">
        {multiline ? (
          <textarea
            {...shared}
            rows={4}
            className={`${shared.className} min-h-[132px] resize-y`}
            onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
              onValueChange(event.target.value)
            }
          />
        ) : (
          <input
            {...shared}
            type={type}
            inputMode={inputMode}
            onChange={(event: ChangeEvent<HTMLInputElement>) => onValueChange(event.target.value)}
          />
        )}
        <label htmlFor={id} className={peerLabelClasses}>
          {label}
        </label>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}
