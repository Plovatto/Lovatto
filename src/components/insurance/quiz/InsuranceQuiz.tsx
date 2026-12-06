import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react'
import { useId, useState } from 'react'

import { buttonClasses } from '@/components/button-styles'
import { Icon } from '@/components/icons/Icon'
import { filingNumberClasses, filingRuleClasses } from '@/components/insurance/filing-styles'
import {
  quizLabelClasses,
  quizRowTitleClasses,
  quizTextButtonClasses,
} from '@/components/insurance/quiz/quiz-styles'
import { QuizFlow } from '@/components/insurance/quiz/QuizFlow'
import { QuizLineChips } from '@/components/insurance/quiz/QuizLineChips'
import { easeOutExpo } from '@/components/motion/easing'
import { stampClasses, stampIconClasses } from '@/components/stamp-styles'
import { CopyProvider, type IslandCopy, useUi } from '@/i18n/CopyProvider'
import { cssVariable } from '@/lib/css-variable'

const panelTransition = {
  height: { duration: 0.55, ease: easeOutExpo },
  opacity: { duration: 0.3, ease: 'easeOut' },
} as const

const collapse = {
  initial: { height: 0, opacity: 0 },
  animate: { height: 'auto', opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: panelTransition,
}

interface QuizSession {
  slug: string | undefined
}

interface InsuranceQuizProps {
  copy?: IslandCopy | undefined
}

export function InsuranceQuiz({ copy }: InsuranceQuizProps) {
  return (
    <CopyProvider copy={copy}>
      <InsuranceQuizBody />
    </CopyProvider>
  )
}

function InsuranceQuizBody() {
  const ui = useUi()
  const [session, setSession] = useState<QuizSession | undefined>(undefined)
  const panelId = useId()
  const titleId = useId()
  const open = session !== undefined

  function toggle() {
    setSession((current) => (current ? undefined : { slug: undefined }))
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div role="group" aria-labelledby={titleId} className="mb-12 max-w-[880px] lg:mb-16">
          <span
            aria-hidden="true"
            data-motion="rule"
            style={cssVariable('--i', 3)}
            className={`block ${filingRuleClasses}`}
          />
          <div className="grid gap-x-10 gap-y-5 pt-7 pb-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="flex min-w-0 flex-col gap-2.5">
              <span
                data-motion="type"
                style={cssVariable('--i', 4)}
                className="flex w-fit items-baseline gap-3"
              >
                <span className={filingNumberClasses}>00</span>
                <span className={quizLabelClasses}>{ui.quiz.eyebrow}</span>
              </span>
              <h3
                id={titleId}
                data-motion="rise"
                style={cssVariable('--i', 5)}
                className={quizRowTitleClasses}
              >
                {ui.quiz.titleStart}{' '}
                <em className="font-serif font-normal tracking-normal text-accent italic">
                  {ui.quiz.titleEmphasis}
                </em>
                {ui.quiz.titleEnd}
              </h3>
              <AnimatePresence initial={false}>
                {open ? undefined : (
                  <m.div key="chips" {...collapse} className="-mx-2 overflow-clip px-2">
                    <div className="pt-2.5 pb-4">
                      <QuizLineChips onPick={(slug) => setSession({ slug })} />
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
            <div
              data-motion="stamp"
              style={cssVariable('--i', 7)}
              className={`lg:justify-self-end ${open ? 'lg:self-end' : ''}`}
            >
              <button
                type="button"
                aria-expanded={open}
                aria-controls={open ? panelId : undefined}
                onClick={toggle}
                className={
                  open ? quizTextButtonClasses : `${buttonClasses('primary')} w-full sm:w-auto`
                }
              >
                {open ? (
                  <Icon name="close" className="size-4" />
                ) : (
                  <span
                    className={`${stampClasses('sm')} -rotate-12 transition-transform duration-300 ease-out-quart group-hover:rotate-6 group-active:scale-90 motion-reduce:transition-none`}
                  >
                    <Icon name="check" className={stampIconClasses.sm} />
                  </span>
                )}
                {open ? ui.quiz.close : ui.quiz.open}
              </button>
            </div>
          </div>
          <AnimatePresence initial={false}>
            {session ? (
              <m.div key="quiz" id={panelId} {...collapse} className="-mx-3 overflow-clip px-3">
                <span aria-hidden="true" className={`block ${filingRuleClasses}`} />
                <div className="pt-8 pb-10 lg:pt-10 lg:pb-12">
                  <QuizFlow key={session.slug ?? 'line'} initialSlug={session.slug} />
                </div>
              </m.div>
            ) : undefined}
          </AnimatePresence>
          <span
            aria-hidden="true"
            data-motion="rule"
            style={cssVariable('--i', 8)}
            className={`block ${filingRuleClasses}`}
          />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
