import { AnimatePresence, type Variants, m } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'

import { quizLabelBaseClasses, quizStepTransition } from '@/components/insurance/quiz/quiz-styles'
import { QuizProgress } from '@/components/insurance/quiz/QuizProgress'
import { QuizQuestionStep } from '@/components/insurance/quiz/QuizQuestionStep'
import { QuizResult } from '@/components/insurance/quiz/QuizResult'
import { QuizSheet } from '@/components/insurance/quiz/QuizSheet'
import { insurances } from '@/data/insurances'
import { filingNumber } from '@/lib/filing'
import {
  type QuizAnswers,
  answeredQuestions,
  buildDiagnosis,
  lineFeedback,
  optionLetter,
  questionProgressLabel,
  quizLineFor,
  quizMessage,
  quizPrefill,
  quizStartStep,
  visibleQuestions,
  withAnswer,
} from '@/lib/quiz'

const advanceMilliseconds = 650
const lineStepId = 'line'

const lineChoices = insurances.map(({ slug, name, icon }) => ({ id: slug, label: name, icon }))

const stepVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: 40 * direction }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: -32 * direction }),
}

function insuranceFor(slug: string | undefined) {
  return insurances.find((item) => item.slug === slug)
}

function startFeedback(slug: string | undefined): string {
  const start = insuranceFor(slug)

  return start ? lineFeedback(start.name) : ''
}

interface QuizFlowProps {
  initialSlug?: string | undefined
}

export function QuizFlow({ initialSlug }: QuizFlowProps) {
  const [slug, setSlug] = useState(() => insuranceFor(initialSlug)?.slug)
  const [answers, setAnswers] = useState<QuizAnswers>({})
  const [step, setStep] = useState(() => quizStartStep(initialSlug))
  const [direction, setDirection] = useState(1)
  const [advancing, setAdvancing] = useState(false)
  const [feedback, setFeedback] = useState(() => startFeedback(initialSlug))
  const advanceTimer = useRef<number | undefined>(undefined)

  const insurance = insuranceFor(slug)
  const line = slug === undefined ? undefined : quizLineFor(slug)
  const questions = useMemo(() => (line ? visibleQuestions(line, answers) : []), [line, answers])
  const answered = useMemo(() => (line ? answeredQuestions(line, answers) : []), [line, answers])
  const total = questions.length + 1
  const question = step > 0 ? questions[step - 1] : undefined
  const result = insurance && line && step > questions.length ? { insurance, line } : undefined
  const finished = result !== undefined

  useEffect(() => () => window.clearTimeout(advanceTimer.current), [])

  function goTo(next: number) {
    window.clearTimeout(advanceTimer.current)
    setAdvancing(false)
    setDirection(next >= step ? 1 : -1)
    setStep(next)
  }

  function scheduleAdvance(viaPointer: boolean) {
    window.clearTimeout(advanceTimer.current)
    setAdvancing(viaPointer)

    if (viaPointer) {
      advanceTimer.current = window.setTimeout(() => goTo(step + 1), advanceMilliseconds)
    }
  }

  function chooseLine(choiceId: string, viaPointer: boolean) {
    const chosen = insuranceFor(choiceId)

    if (!chosen) {
      return
    }

    if (chosen.slug !== slug) {
      setAnswers({})
    }

    setSlug(chosen.slug)
    setFeedback(lineFeedback(chosen.name))
    scheduleAdvance(viaPointer)
  }

  function chooseAnswer(optionId: string, viaPointer: boolean) {
    const option = question?.options.find((item) => item.id === optionId)

    if (!line || !question || !option) {
      return
    }

    setAnswers((current) => withAnswer(line, current, question.id, option.id))
    setFeedback(option.consequence)
    scheduleAdvance(viaPointer)
  }

  function restart() {
    setSlug(undefined)
    setAnswers({})
    setFeedback('')
    goTo(0)
  }

  function progressLabel(): string {
    if (finished) {
      return 'Diagnóstico pronto'
    }

    return questionProgressLabel(step, line ? total : undefined)
  }

  function renderStep() {
    if (result) {
      const diagnosis = buildDiagnosis(result.insurance, result.line, answers)

      return (
        <QuizResult
          diagnosis={diagnosis}
          extras={quizPrefill(result.line, answers)}
          message={quizMessage(diagnosis, answered)}
          onRestart={restart}
        />
      )
    }

    if (question) {
      return (
        <QuizQuestionStep
          name={question.id}
          title={question.title}
          hint={question.hint}
          choices={question.options}
          markerFor={optionLetter}
          selected={answers[question.id]}
          canContinue={answers[question.id] !== undefined && !advancing}
          onSelect={chooseAnswer}
          onContinue={() => goTo(step + 1)}
          onBack={() => goTo(step - 1)}
        />
      )
    }

    return (
      <QuizQuestionStep
        name={lineStepId}
        title="O que você quer analisar?"
        hint="Escolha um bem. As próximas perguntas são só sobre ele."
        choices={lineChoices}
        markerFor={filingNumber}
        selected={slug}
        canContinue={slug !== undefined && !advancing}
        onSelect={chooseLine}
        onContinue={() => goTo(1)}
      />
    )
  }

  return (
    <div
      className={`grid gap-8 lg:gap-14 ${finished ? '' : 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]'}`}
    >
      <div className="min-w-0">
        <QuizProgress
          label={progressLabel()}
          segments={line ? total : 1}
          reached={finished ? total : step}
        />
        <div className="relative">
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <m.div
              key={finished ? 'result' : (question?.id ?? lineStepId)}
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={quizStepTransition}
              className="w-full"
            >
              {renderStep()}
            </m.div>
          </AnimatePresence>
        </div>
        <p
          role="status"
          aria-live="polite"
          className={`mt-5 min-h-6 max-w-[60ch] text-[15px] leading-relaxed text-ink ${finished ? 'sr-only' : ''}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {feedback ? (
              <m.span
                key={feedback}
                className="flex gap-3"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={quizStepTransition}
              >
                <span className={`${quizLabelBaseClasses} mt-1 shrink-0 text-accent`}>Nota</span>
                <span>{feedback}</span>
              </m.span>
            ) : undefined}
          </AnimatePresence>
        </p>
      </div>
      {finished ? undefined : (
        <QuizSheet
          insurance={insurance}
          questions={questions}
          answers={answered}
          currentId={question?.id}
        />
      )}
    </div>
  )
}
