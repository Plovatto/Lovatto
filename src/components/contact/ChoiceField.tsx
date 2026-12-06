import { m } from 'motion/react'

import { microLabelClasses, selectionSpring } from '@/components/contact/field-styles'

interface ChoiceFieldProps {
  id: string
  legend: string
  value: string
  options: readonly string[]
  optionLabels?: readonly string[] | undefined
  onValueChange: (value: string) => void
}

export function ChoiceField({
  id,
  legend,
  value,
  options,
  optionLabels,
  onValueChange,
}: ChoiceFieldProps) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0 pt-1">
      <legend className={`float-left mb-2 w-full leading-4 ${microLabelClasses}`}>{legend}</legend>
      <div className="clear-left flex rounded-full border border-ink/12 p-0.5 transition-colors duration-200 ease-out-quart hover:border-ink/25 has-focus-visible:border-ink/30">
        {options.map((option, index) => {
          const checked = value === option

          return (
            <label key={option} className="relative min-w-0 flex-1 cursor-pointer">
              <input
                type="radio"
                name={id}
                value={option}
                checked={checked}
                onChange={() => onValueChange(option)}
                onClick={() => {
                  if (checked) {
                    onValueChange('')
                  }
                }}
                className="peer sr-only"
              />
              {checked ? (
                <m.span
                  aria-hidden="true"
                  layoutId={`${id}-choice`}
                  transition={selectionSpring}
                  className="absolute inset-0 rounded-full bg-blush ring-1 ring-brand/35"
                />
              ) : undefined}
              <span className="relative flex min-h-8 items-center justify-center rounded-full px-3 text-center text-[13px] leading-[1.2] text-graphite transition-colors duration-200 ease-out-quart peer-checked:font-medium peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-brand hover:text-ink">
                {optionLabels?.[index] ?? option}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
