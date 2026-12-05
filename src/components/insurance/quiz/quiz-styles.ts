import { easeOutExpo } from '@/components/motion/easing'

export const quizLabelBaseClasses = 'font-mono text-[11px] tracking-[0.14em] uppercase'

export const quizLabelClasses = `${quizLabelBaseClasses} text-graphite`

export const quizFieldLabelClasses = 'font-mono text-[10px] tracking-[0.16em] uppercase'

export const quizHeadingClasses =
  'text-[clamp(1.5rem,3vw,2rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-ink'

export const quizRowTitleClasses =
  'text-[1.375rem] leading-[1.15] font-semibold tracking-[-0.025em] text-balance text-ink xl:text-[1.5rem]'

export const quizSectionTitleClasses =
  'text-[17px] leading-[1.2] font-extrabold tracking-[-0.02em] text-ink'

export const quizTextButtonClasses =
  'inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-semibold text-graphite transition-colors duration-300 ease-out-quart hover:text-ink'

export const quizStepTransition = { duration: 0.32, ease: easeOutExpo }

export const quizRowSpring = { type: 'spring', stiffness: 480, damping: 30 } as const
