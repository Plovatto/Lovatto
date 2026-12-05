import { useId, useState } from 'react'

import { InsuranceIcon } from '@/components/insurance/InsuranceIcon'
import { quizLabelClasses } from '@/components/insurance/quiz/quiz-styles'
import { insurances } from '@/data/insurances'
import { cssVariable } from '@/lib/css-variable'

import '@/styles/insurance-lines.css'

interface QuizLineChipsProps {
  onPick: (slug: string) => void
}

export function QuizLineChips({ onPick }: QuizLineChipsProps) {
  const [active, setActive] = useState<string | undefined>(undefined)
  const labelId = useId()

  return (
    <div className="flex min-w-0 items-center gap-4 pt-1">
      <span id={labelId} className={`${quizLabelClasses} hidden shrink-0 sm:inline`}>
        Ou comece por
      </span>
      <span aria-hidden="true" className="hidden h-px w-6 shrink-0 bg-ink/15 sm:block" />
      <div
        role="group"
        aria-labelledby={labelId}
        style={cssVariable('--stage-span', '1.4s')}
        className="-my-1 flex min-w-0 [scrollbar-width:none] gap-1 overflow-x-auto py-1 sm:overflow-visible"
      >
        {insurances.map((insurance, index) => (
          <span
            key={insurance.slug}
            data-motion="rise"
            style={cssVariable('--i', index + 1)}
            className="relative shrink-0"
          >
            <button
              type="button"
              aria-label={`Diagnóstico de ${insurance.name}`}
              data-active={active === insurance.slug}
              onClick={() => onPick(insurance.slug)}
              onPointerEnter={() => setActive(insurance.slug)}
              onPointerLeave={() => setActive(undefined)}
              onFocus={() => setActive(insurance.slug)}
              onBlur={() => setActive(undefined)}
              className="peer grid size-11 cursor-pointer touch-manipulation place-items-center rounded-full text-graphite transition-[background-color,color,translate,scale] duration-300 ease-out-quart select-none hover:-translate-y-0.5 hover:bg-ink/[0.05] hover:text-accent focus-visible:outline-offset-2 active:scale-90 data-[active=true]:text-accent motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              <InsuranceIcon name={insurance.icon} className="insurance-icon size-[22px]" />
            </button>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-full left-1/2 mt-1 hidden -translate-x-1/2 -translate-y-1 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-accent uppercase opacity-0 transition-[opacity,translate] duration-200 ease-out-quart peer-hover:translate-y-0 peer-hover:opacity-100 peer-focus-visible:translate-y-0 peer-focus-visible:opacity-100 sm:block"
            >
              {insurance.name}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
