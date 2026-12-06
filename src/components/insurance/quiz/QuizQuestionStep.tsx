import { AnimatePresence, m } from 'motion/react'
import { type FormEvent, useEffect, useId, useRef } from 'react'

import { buttonArrowClasses, buttonClasses } from '@/components/button-styles'
import { Icon } from '@/components/icons/Icon'
import {
  quizHeadingClasses,
  quizStepTransition,
  quizTextButtonClasses,
} from '@/components/insurance/quiz/quiz-styles'
import { type QuizChoice, QuizChoiceRow } from '@/components/insurance/quiz/QuizChoiceRow'
import { useUi } from '@/i18n/CopyProvider'

const pointerWindowMilliseconds = 800

interface Press {
  at: number
  repeat: boolean
}

const idlePress: Press = { at: Number.NEGATIVE_INFINITY, repeat: false }

interface QuizQuestionStepProps {
  name: string
  title: string
  hint: string
  choices: readonly QuizChoice[]
  markerFor: (index: number) => string
  selected: string | undefined
  canContinue: boolean
  onSelect: (choiceId: string, viaPointer: boolean) => void
  onContinue: () => void
  onBack?: (() => void) | undefined
}

export function QuizQuestionStep({
  name,
  title,
  hint,
  choices,
  markerFor,
  selected,
  canContinue,
  onSelect,
  onContinue,
  onBack,
}: QuizQuestionStepProps) {
  const ui = useUi()
  const heading = useRef<HTMLHeadingElement>(null)
  const press = useRef<Press>(idlePress)
  const hintId = useId()
  const columns = choices.length > 3 ? 'sm:grid-cols-2 sm:gap-x-8' : 'max-w-xl'

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (selected !== undefined) {
      onContinue()
    }
  }

  function viaPointer(): boolean {
    return performance.now() - press.current.at < pointerWindowMilliseconds
  }

  function handlePress(choice: QuizChoice) {
    press.current = { at: performance.now(), repeat: selected === choice.id }
  }

  function handleSelect(choice: QuizChoice) {
    onSelect(choice.id, viaPointer())
    press.current = idlePress
  }

  function handleRepeat(choice: QuizChoice) {
    if (press.current.repeat && selected === choice.id && viaPointer()) {
      press.current = idlePress
      onContinue()
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset aria-describedby={hintId}>
        <legend>
          <h3 ref={heading} tabIndex={-1} className={quizHeadingClasses}>
            {title}
          </h3>
        </legend>
        <p id={hintId} className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-graphite">
          {hint}
        </p>
        <div className={`mt-7 grid border-t border-ink/15 ${columns}`}>
          {choices.map((choice, index) => (
            <QuizChoiceRow
              key={choice.id}
              choice={choice}
              name={name}
              marker={markerFor(index)}
              checked={selected === choice.id}
              onSelect={handleSelect}
              onPress={handlePress}
              onRepeat={handleRepeat}
            />
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex min-h-12 flex-wrap items-center gap-x-6 gap-y-3">
        {onBack ? (
          <button type="button" onClick={onBack} className={quizTextButtonClasses}>
            <Icon name="chevron" className="size-4 rotate-90" />
            {ui.quiz.back}
          </button>
        ) : undefined}
        <AnimatePresence initial={false}>
          {canContinue ? (
            <m.button
              key="continue"
              type="submit"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={quizStepTransition}
              className={`${buttonClasses('primary', 'sm')} ml-auto`}
            >
              {ui.quiz.next}
              <Icon name="arrow" className={buttonArrowClasses} />
            </m.button>
          ) : undefined}
        </AnimatePresence>
      </div>
    </form>
  )
}
