import { AnimatePresence, m, useAnimate } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'

import { Icon } from '@/components/icons/Icon'
import { InsuranceIcon } from '@/components/insurance/InsuranceIcon'
import { filingRuleClasses } from '@/components/insurance/filing-styles'
import {
  quizFieldLabelClasses,
  quizLabelClasses,
  quizStepTransition,
} from '@/components/insurance/quiz/quiz-styles'
import { QuizSheetField } from '@/components/insurance/quiz/QuizSheetField'
import { QuizTypedText } from '@/components/insurance/quiz/QuizTypedText'
import { contact } from '@/data/contact'
import type { Insurance } from '@/data/insurances'
import type { QuizQuestion } from '@/data/quiz'
import { useUi } from '@/i18n/CopyProvider'
import { type QuizAnswer, diagnosisCountLabel } from '@/lib/quiz'

const ghostFields = ['w-16', 'w-24', 'w-20'] as const

const nameMotion = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
  transition: quizStepTransition,
}

interface QuizSheetProps {
  insurance: Insurance | undefined
  questions: readonly QuizQuestion[]
  answers: readonly QuizAnswer[]
  currentId: string | undefined
}

export function QuizSheet({ insurance, questions, answers, currentId }: QuizSheetProps) {
  const ui = useUi()
  const [open, setOpen] = useState(false)
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const previousCount = useRef(answers.length)
  const contentId = useId()
  const countLabel = diagnosisCountLabel(answers.length, ui.quiz)

  useEffect(() => {
    if (answers.length > previousCount.current) {
      animate(
        scope.current,
        { scale: [1, 0.985, 1], rotate: [0, -0.4, 0] },
        { duration: 0.32, delay: 0.05, ease: quizStepTransition.ease },
      )
    }
    previousCount.current = answers.length
  }, [answers.length, animate, scope])

  function valueOf(questionId: string): string | undefined {
    return answers.find(({ question }) => question.id === questionId)?.option.label
  }

  return (
    <aside
      aria-label={ui.quiz.sheet.title}
      className="order-first self-start lg:sticky lg:top-[calc(var(--nav-height)+2rem)] lg:order-none"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-full py-2 pr-4 pl-3 text-left ring-1 ring-ink/15 transition-colors duration-300 ease-out-quart ring-inset hover:bg-ink/[0.035] lg:hidden"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-on-brand">
          {insurance ? (
            <InsuranceIcon name={insurance.icon} className="size-4" />
          ) : (
            <Icon name="shield" className="size-4" />
          )}
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
          {insurance ? insurance.name : ui.quiz.sheet.title}
          <span className="ml-2 font-mono text-[11px] font-normal tracking-[0.08em] text-graphite">
            {countLabel}
          </span>
        </span>
        <Icon
          name="chevron"
          className={`size-4 shrink-0 text-graphite transition-transform duration-300 ease-out-quart ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        id={contentId}
        ref={scope}
        className={`${open ? 'mt-3 flex' : 'hidden'} flex-col rounded-2xl bg-paper p-6 ring-1 ring-ink/10 lg:mt-0 lg:flex xl:p-7`}
      >
        <div className={`flex items-center justify-between gap-3 ${quizLabelClasses}`}>
          <span>{ui.quiz.sheet.title}</span>
          <span className="tabular-nums">
            {insurance ? `${answers.length}/${questions.length}` : '—'}
          </span>
        </div>
        <span aria-hidden="true" className={`mt-4 block ${filingRuleClasses}`} />
        <div className="flex flex-col gap-2 py-5">
          <span className={`${quizFieldLabelClasses} text-accent`}>{ui.quiz.sheet.subject}</span>
          <AnimatePresence mode="wait" initial={false}>
            {insurance ? (
              <m.p
                key={insurance.slug}
                {...nameMotion}
                className="min-h-[1em] font-serif text-[40px] leading-none tracking-[-0.01em] text-ink italic"
              >
                <QuizTypedText text={insurance.name} />
              </m.p>
            ) : (
              <m.p
                key="ghost"
                {...nameMotion}
                className="font-serif text-[40px] leading-none tracking-[-0.01em] text-ink/20 italic"
              >
                {ui.quiz.sheet.placeholder}
              </m.p>
            )}
          </AnimatePresence>
        </div>
        <span aria-hidden="true" className="block border-t border-dashed border-stone" />
        {insurance ? (
          <dl className="flex flex-col gap-4 pt-5">
            <AnimatePresence initial={false}>
              {questions.map((question) => (
                <QuizSheetField
                  key={question.id}
                  label={question.tag}
                  value={valueOf(question.id)}
                  current={question.id === currentId}
                />
              ))}
            </AnimatePresence>
          </dl>
        ) : (
          <div aria-hidden="true" className="flex flex-col gap-4 pt-5">
            {ghostFields.map((width) => (
              <div key={width} className="flex flex-col gap-3">
                <span className={`block h-1.5 rounded-full bg-ink/10 ${width}`} />
                <span className="block h-px bg-stone" />
              </div>
            ))}
            <p className="text-sm leading-relaxed text-graphite">{ui.quiz.sheet.emptyHint}</p>
          </div>
        )}
        <div className="mt-7 flex flex-col gap-2">
          <span aria-hidden="true" className="block h-px w-1/2 bg-ink/30" />
          <span className={`${quizFieldLabelClasses} text-graphite`}>{contact.companyName}</span>
        </div>
      </div>
    </aside>
  )
}
