import { type MotionValue, m } from 'motion/react'
import type { ReactNode } from 'react'

import { Icon } from '@/components/icons/Icon'
import type { Insurance } from '@/data/insurances'
import { useUi } from '@/i18n/CopyProvider'

export type PolicyTone = 'red' | 'ink' | 'cream'

export const policyTones: readonly PolicyTone[] = ['red', 'ink', 'cream']

export function policyToneFor(index: number): PolicyTone {
  return policyTones[index % policyTones.length] ?? 'cream'
}

interface ToneClasses {
  card: string
  mark: string
  iconWrap: string
  divider: string
}

const toneClasses: Record<PolicyTone, ToneClasses> = {
  red: {
    card: 'bg-[linear-gradient(126deg,#ed4540_14%,#8c171f_86%)] text-white',
    mark: 'bg-white text-brand',
    iconWrap: 'bg-white/14',
    divider: 'bg-white/18',
  },
  ink: {
    card: 'bg-[#2a262d] text-white ring-1 ring-white/12 ring-inset',
    mark: 'bg-brand text-white',
    iconWrap: 'bg-white/8',
    divider: 'bg-white/18',
  },
  cream: {
    card: 'bg-paper text-ink ring-1 ring-ink/10 ring-inset',
    mark: 'bg-brand text-white',
    iconWrap: 'bg-brand/10',
    divider: 'bg-ink/18',
  },
}

export function policyToneSurface(tone: PolicyTone): string {
  return toneClasses[tone].card
}

export interface PolicyGlare {
  x: MotionValue<string>
  y: MotionValue<string>
  opacity: MotionValue<number>
}

interface PolicyCardProps {
  insurance: Insurance
  tone: PolicyTone
  glare?: PolicyGlare | undefined
  children?: ReactNode
}

export function PolicyCard({ insurance, tone, glare, children }: PolicyCardProps) {
  const ui = useUi()
  const classes = toneClasses[tone]
  const nameSize = insurance.name.length > 9 ? 'text-[50px]' : 'text-[58px]'

  return (
    <div
      data-policy-card
      className={`relative flex h-[420px] w-[310px] flex-col justify-between overflow-hidden rounded-2xl p-[30px] shadow-[0_32px_60px_-24px_rgba(24,22,26,0.38)] ${classes.card}`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-[0.2em] opacity-70">{ui.policy.kind}</span>
        <span
          className={`rounded-[4px] px-[7px] pt-0.5 pb-1 text-lg leading-none font-extralight tracking-[-0.04em] ${classes.mark}`}
        >
          tt
        </span>
      </div>
      <span className={`self-start rounded-full p-[22px] ${classes.iconWrap}`}>
        <Icon name={insurance.icon} className="size-11" />
      </span>
      <div className="flex flex-col gap-2.5">
        <span
          className={`font-serif leading-[0.92] tracking-[-0.01em] whitespace-nowrap italic ${nameSize}`}
        >
          {insurance.name}
        </span>
        <span className="text-sm leading-normal opacity-75">{insurance.description}</span>
        <span className={`h-px w-full ${classes.divider}`} />
        <span className="flex items-center gap-1.5 text-[13px] font-semibold">
          <Icon name="check" className="size-3.5 shrink-0" />
          {insurance.benefit}
        </span>
      </div>
      {glare ? (
        <m.span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1/2 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.32),transparent_42%)]"
          style={{ x: glare.x, y: glare.y, opacity: glare.opacity }}
        />
      ) : undefined}
      {children}
    </div>
  )
}
