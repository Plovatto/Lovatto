import { type ChangeEvent, type HTMLInputTypeAttribute, useLayoutEffect, useRef } from 'react'

import { FieldError } from '@/components/contact/FieldError'
import {
  controlClasses,
  peerFocusLineClasses,
  peerLabelClasses,
} from '@/components/contact/field-styles'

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
  maxLength?: number | undefined
  multiline?: boolean
  hint?: string | undefined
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
  hint,
}: FloatingFieldProps) {
  const errorId = `${id}-error`
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useLayoutEffect(() => {
    const textarea = textareaRef.current

    if (!textarea) {
      return
    }

    textarea.style.height = 'auto'
    textarea.style.height = `${textarea.scrollHeight + textarea.offsetHeight - textarea.clientHeight}px`
  }, [value])

  const shared = {
    id,
    value,
    placeholder: hint ?? ' ',
    autoComplete,
    maxLength,
    onBlur,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    className: `peer block ${controlClasses}`,
  }

  return (
    <div>
      <div className="relative">
        {multiline ? (
          <textarea
            {...shared}
            ref={textareaRef}
            rows={2}
            className={`${shared.className} resize-none overflow-hidden break-words`}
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
        <span aria-hidden="true" className={peerFocusLineClasses} />
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}
