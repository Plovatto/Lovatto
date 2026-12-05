import { AnimatePresence, m } from 'motion/react'

import { quizLabelBaseClasses, quizStepTransition } from '@/components/insurance/quiz/quiz-styles'

interface QuizProgressProps {
  label: string
  segments: number
  reached: number
}

export function QuizProgress({ label, segments, reached }: QuizProgressProps) {
  return (
    <div className="mb-8 flex items-center gap-5">
      <span className={`${quizLabelBaseClasses} shrink-0 text-accent tabular-nums`}>{label}</span>
      <span aria-hidden="true" className="flex h-0.5 flex-1 gap-1.5">
        <AnimatePresence initial={false}>
          {Array.from({ length: segments }, (_, index) => (
            <m.span
              key={`segment-${index}`}
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              exit={{ opacity: 0, scaleX: 0 }}
              transition={quizStepTransition}
              className="relative flex-1 origin-left overflow-hidden rounded-full bg-ink/15"
            >
              <m.span
                className="absolute inset-0 origin-left rounded-full bg-brand"
                initial={false}
                animate={{ scaleX: index < reached ? 1 : 0 }}
                transition={{ ...quizStepTransition, delay: 0.08 }}
              />
            </m.span>
          ))}
        </AnimatePresence>
      </span>
    </div>
  )
}
