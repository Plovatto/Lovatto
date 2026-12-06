import { AnimatePresence, m } from 'motion/react'

import type { IconName } from '@/components/icons/icons'
import { InsuranceIcon } from '@/components/insurance/InsuranceIcon'
import { filingBarClasses, filingNumberClasses } from '@/components/insurance/filing-styles'
import { quizRowSpring } from '@/components/insurance/quiz/quiz-styles'
import { QuizStamp } from '@/components/insurance/quiz/QuizStamp'

import '@/styles/insurance-lines.css'

export interface QuizChoice {
  id: string
  label: string
  icon?: IconName | undefined
}

interface QuizChoiceRowProps {
  choice: QuizChoice
  name: string
  marker: string
  checked: boolean
  onSelect: (choice: QuizChoice) => void
  onPress: (choice: QuizChoice) => void
  onRepeat: (choice: QuizChoice) => void
}

export function QuizChoiceRow({
  choice,
  name,
  marker,
  checked,
  onSelect,
  onPress,
  onRepeat,
}: QuizChoiceRowProps) {
  return (
    <m.label
      data-active={checked}
      tabIndex={-1}
      whileTap={{ scale: 0.985 }}
      transition={quizRowSpring}
      className="group relative flex min-h-16 cursor-pointer items-center gap-3 border-b border-ink/15 py-3 pr-2 pl-4 transition-colors duration-300 ease-out-quart select-none hover:bg-ink/[0.035] has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-brand data-[active=true]:bg-brand/[0.06]"
    >
      <input
        type="radio"
        name={name}
        value={choice.id}
        checked={checked}
        onChange={() => onSelect(choice)}
        onPointerDown={() => onPress(choice)}
        onClick={() => onRepeat(choice)}
        className="absolute inset-0 z-10 cursor-pointer appearance-none opacity-0"
      />
      <span aria-hidden="true" className={filingBarClasses} />
      <span aria-hidden="true" className={`${filingNumberClasses} w-6 shrink-0`}>
        {marker}
      </span>
      {choice.icon ? (
        <InsuranceIcon
          name={choice.icon}
          className="insurance-icon size-6 shrink-0 text-graphite transition-colors duration-300 ease-out-quart group-hover:text-accent group-data-[active=true]:text-accent"
        />
      ) : undefined}
      <span className="min-w-0 flex-1 text-[1.0625rem] leading-snug font-semibold tracking-[-0.015em] text-ink transition-[translate] duration-500 ease-out-expo group-hover:translate-x-0.5 group-data-[active=true]:translate-x-1.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-data-[active=true]:translate-x-0">
        {choice.label}
      </span>
      <span className="grid size-9 shrink-0 place-items-center">
        <AnimatePresence>
          {checked ? <QuizStamp key="stamp" className="text-accent" /> : undefined}
        </AnimatePresence>
      </span>
    </m.label>
  )
}
