import { AnimatePresence, m } from 'motion/react'
import type { ReactNode } from 'react'

import { ApprovalStamp } from '@/components/contact/ApprovalStamp'
import { perforatedTopClasses } from '@/components/contact/field-styles'
import { easeOutExpo } from '@/components/motion/easing'
import { useUi } from '@/i18n/CopyProvider'
import { formatCopy } from '@/i18n/format'
import { cssVariable } from '@/lib/css-variable'

const PROPOSAL_NUMBER = `${new Date().getFullYear()}·LV`

interface ProposalSheetProps {
  stamp: string | undefined
  children: ReactNode
}

export function ProposalSheet({ stamp, children }: ProposalSheetProps) {
  const ui = useUi()

  return (
    <m.div
      initial={false}
      animate={stamp ? { scale: [1, 0.985, 1], rotate: [0, -0.3, 0] } : { scale: 1, rotate: 0 }}
      transition={{ duration: 0.34, delay: 0.2, ease: easeOutExpo }}
      className="relative drop-shadow-[0_28px_32px_rgba(23,20,26,0.09)] lg:h-full"
    >
      <div
        aria-hidden="true"
        className={`${perforatedTopClasses} absolute inset-0 rounded-2xl bg-paper`}
      />
      <div className="relative flex flex-col px-6 pt-8 pb-7 sm:px-10 sm:pt-9 sm:pb-8 lg:h-full lg:px-9 lg:pt-8 lg:pb-7">
        <header className="mb-4 flex flex-col gap-3.5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-1.5">
              <span className="font-mono text-[10px] tracking-[0.16em] text-graphite uppercase">
                {ui.policy.proposal} ·{' '}
                <span className="whitespace-nowrap tabular-nums">
                  {formatCopy(ui.policy.number, { number: PROPOSAL_NUMBER })}
                </span>
              </span>
              <h3 className="text-[20px] leading-[1.15] font-extrabold tracking-[-0.025em] text-balance text-ink">
                {ui.quote.title}
              </h3>
            </div>
            <div className="relative h-12 w-24 shrink-0 sm:w-[7.5rem]">
              <AnimatePresence>
                {stamp ? (
                  <ApprovalStamp key={stamp} label={stamp} className="absolute inset-0" />
                ) : undefined}
              </AnimatePresence>
            </div>
          </div>
          <span
            data-motion="rule"
            aria-hidden="true"
            style={cssVariable('--i', 9)}
            className="block h-px bg-ink/20"
          />
        </header>
        {children}
      </div>
    </m.div>
  )
}
