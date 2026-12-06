import { AnimatePresence, m } from 'motion/react'

import { quizFieldLabelClasses, quizStepTransition } from '@/components/insurance/quiz/quiz-styles'
import { QuizStamp } from '@/components/insurance/quiz/QuizStamp'
import { QuizTypedText } from '@/components/insurance/quiz/QuizTypedText'
import { useUi } from '@/i18n/CopyProvider'

interface QuizSheetFieldProps {
  label: string
  value: string | undefined
  current: boolean
}

export function QuizSheetField({ label, value, current }: QuizSheetFieldProps) {
  const ui = useUi()

  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={quizStepTransition}
      className="flex flex-col gap-1.5"
    >
      <dt
        className={`flex min-h-6 items-center justify-between gap-3 transition-colors duration-300 ${quizFieldLabelClasses} ${current ? 'text-accent' : 'text-graphite'}`}
      >
        {label}
        <span aria-hidden="true" className="grid w-8 shrink-0 place-items-center">
          <AnimatePresence initial={false}>
            {value ? <QuizStamp key={value} className="text-accent" /> : undefined}
          </AnimatePresence>
        </span>
      </dt>
      <dd className="relative min-h-[1.9em] pb-1.5 font-mono text-sm leading-[1.4] text-ink">
        {value ? (
          <QuizTypedText key={`text-${value}`} text={value} />
        ) : (
          <span className="sr-only">{ui.quiz.sheet.unanswered}</span>
        )}
        {current && !value ? (
          <span
            aria-hidden="true"
            className="inline-block h-[1.1em] w-px translate-y-[0.2em] animate-pulse bg-accent motion-reduce:animate-none"
          />
        ) : undefined}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-stone" />
        {value ? (
          <m.span
            key={`rule-${value}`}
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-ink/60"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, ease: quizStepTransition.ease }}
          />
        ) : undefined}
      </dd>
    </m.div>
  )
}
