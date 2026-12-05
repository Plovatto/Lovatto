interface ChoiceFieldProps {
  id: string
  legend: string
  value: string
  options: readonly string[]
  onValueChange: (value: string) => void
}

export function ChoiceField({ id, legend, value, options, onValueChange }: ChoiceFieldProps) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="float-left mb-1.5 w-full text-[13px] leading-5 text-graphite">
        {legend}
      </legend>
      <div className="clear-left flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="min-w-0 flex-1 cursor-pointer">
            <input
              type="radio"
              name={id}
              value={option}
              checked={value === option}
              onChange={() => onValueChange(option)}
              onClick={() => {
                if (value === option) {
                  onValueChange('')
                }
              }}
              className="peer sr-only"
            />
            <span className="flex min-h-11 items-center justify-center rounded-lg border border-stone bg-cream/60 px-3.5 py-2 text-center text-[14px] leading-[1.25] text-ink transition-[border-color,background-color,color] duration-200 ease-out-quart peer-checked:border-brand peer-checked:bg-blush peer-checked:font-semibold peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand hover:border-ink/30">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
