import { type Variants, m, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

import { buttonArrowClasses, buttonClasses } from '@/components/button-styles'
import { Icon } from '@/components/icons/Icon'
import { FilingCard } from '@/components/insurance/FilingCard'
import { filingNumberClasses } from '@/components/insurance/filing-styles'
import {
  quizHeadingClasses,
  quizLabelClasses,
  quizTextButtonClasses,
} from '@/components/insurance/quiz/quiz-styles'
import { QuizResultSection } from '@/components/insurance/quiz/QuizResultSection'
import { contact } from '@/data/contact'
import { insurances } from '@/data/insurances'
import { filingNumber } from '@/lib/filing'
import { selectInsurance } from '@/lib/insurance-selection'
import { type Diagnosis, answerLabel, coverageReason } from '@/lib/quiz'

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 18, rotate: -0.6 },
  shown: (order: number) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { delay: 0.12 + order * 0.07, type: 'spring', stiffness: 260, damping: 26 },
  }),
}

const cardDeal = {
  initial: { opacity: 0, y: 72, rotateX: -30, rotate: 4, scale: 0.94 },
  animate: { opacity: 1, y: 0, rotateX: 0, rotate: -2, scale: 1 },
  transition: {
    type: 'spring',
    stiffness: 220,
    damping: 24,
    opacity: { duration: 0.22, ease: 'easeOut' },
  },
} as const

const rowClasses = 'border-b border-ink/15 py-4'

interface QuizResultProps {
  diagnosis: Diagnosis
  extras: Readonly<Record<string, string>>
  message: string
  onRestart: () => void
}

export function QuizResult({ diagnosis, extras, message, onRestart }: QuizResultProps) {
  const heading = useRef<HTMLHeadingElement>(null)
  const reducedMotion = useReducedMotion()
  const { insurance, coverages, factors, checklist } = diagnosis
  const filingIndex = Math.max(
    0,
    insurances.findIndex((item) => item.slug === insurance.slug),
  )

  useEffect(() => {
    heading.current?.focus()
  }, [])

  function rowMotion(order: number) {
    return { custom: order, variants: rowVariants, initial: 'hidden', animate: 'shown' } as const
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-x-14 lg:gap-y-10">
      <div className="flex min-w-0 flex-col gap-10 lg:row-start-1">
        <div>
          <h3 ref={heading} tabIndex={-1} className={quizHeadingClasses}>
            Seu diagnóstico de{' '}
            <em className="font-serif font-normal tracking-normal text-accent italic">
              {insurance.name}
            </em>
          </h3>
          <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-graphite">
            Montado a partir das suas respostas. A {contact.brokerFirstName} revisa cada ponto com
            você antes da cotação.
          </p>
        </div>
        <QuizResultSection title="Coberturas que fazem sentido para você">
          {coverages.map((coverage, index) => (
            <m.li
              key={coverage.id}
              {...rowMotion(index)}
              className={`grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 ${rowClasses}`}
            >
              <span aria-hidden="true" className={`${filingNumberClasses} pt-1`}>
                {filingNumber(index)}
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[1.0625rem] font-bold tracking-[-0.015em] text-ink">
                  {coverage.name}
                </span>
                <span className="text-[15px] leading-snug text-ink">
                  {coverageReason(coverage)}
                </span>
                <span className="text-sm leading-snug text-graphite">{coverage.description}</span>
              </span>
            </m.li>
          ))}
        </QuizResultSection>
        <QuizResultSection title="O que costuma pesar no preço">
          {factors.map(({ text, answer }, index) => (
            <m.li
              key={answer.question.id}
              {...rowMotion(coverages.length + index)}
              className={`flex flex-col gap-1.5 ${rowClasses}`}
            >
              <span className="text-[15px] leading-snug text-ink">{text}</span>
              <span className={quizLabelClasses}>Sua resposta · {answerLabel(answer)}</span>
            </m.li>
          ))}
        </QuizResultSection>
      </div>
      <div className="flex min-w-0 flex-col gap-10 self-start lg:sticky lg:top-[calc(var(--nav-height)+2rem)] lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div
          aria-hidden="true"
          className="hidden h-[294px] w-[217px] perspective-[1400px] sm:block"
        >
          <m.div {...cardDeal} className="origin-bottom">
            <div className="origin-top-left scale-[0.7]">
              <FilingCard
                insurance={insurance}
                index={filingIndex}
                stamped
                splatter={reducedMotion !== true}
              />
            </div>
          </m.div>
        </div>
        <QuizResultSection title="Separe para a cotação">
          {checklist.map((item, index) => (
            <m.li
              key={item}
              {...rowMotion(index)}
              className="flex gap-3 border-b border-ink/15 py-3 text-[15px] leading-snug text-ink"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 rounded-[4px] border-2 border-stone"
              />
              {item}
            </m.li>
          ))}
        </QuizResultSection>
      </div>
      <div className="flex flex-col items-start gap-4 lg:col-start-1 lg:row-start-2">
        <div className="flex w-full flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href="#contato"
            onClick={() => selectInsurance(insurance.slug, { message, extras })}
            className={`${buttonClasses('primary')} max-sm:w-full max-sm:text-center max-sm:whitespace-normal`}
          >
            Levar estas respostas para a cotação
            <Icon name="arrow" className={buttonArrowClasses} />
          </a>
          <button type="button" onClick={onRestart} className={quizTextButtonClasses}>
            <Icon name="chevron" className="size-4 rotate-90" />
            Analisar outro bem
          </button>
        </div>
        <p className="text-[13px] leading-normal text-graphite">
          Diagnóstico orientativo: coberturas, condições e preço dependem da análise da seguradora.
        </p>
      </div>
    </div>
  )
}
