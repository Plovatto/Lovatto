import { m, useReducedMotion } from 'motion/react'

import { Icon } from '@/components/icons/Icon'
import { stampClasses, stampIconClasses, stampSpring } from '@/components/stamp-styles'
import { useUi } from '@/i18n/CopyProvider'
import { formatCopy } from '@/i18n/format'

const STAMP_DELAY = 0.15

interface ApprovalStampProps {
  label: string
  className?: string
}

export function ApprovalStamp({ label, className = '' }: ApprovalStampProps) {
  const ui = useUi()
  const reducedMotion = useReducedMotion()

  return (
    <m.span
      role="img"
      aria-label={formatCopy(ui.quote.stamp, { label: label.toLowerCase() })}
      className={`pointer-events-none flex items-center justify-center text-accent ${className}`}
      initial={reducedMotion ? false : { opacity: 0, scale: 1.7, rotate: -28 }}
      animate={{ opacity: 1, scale: 1, rotate: -9 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{
        ...stampSpring,
        delay: STAMP_DELAY,
        opacity: { delay: STAMP_DELAY, duration: 0.12 },
      }}
    >
      <span className="relative">
        {reducedMotion ? undefined : (
          <m.span
            aria-hidden="true"
            className="absolute -inset-1 rounded-xl border-2 border-brand"
            initial={{ opacity: 0.5, scale: 0.9 }}
            animate={{ opacity: 0, scale: 1.6 }}
            transition={{ duration: 0.9, delay: STAMP_DELAY + 0.1, ease: 'easeOut' }}
          />
        )}
        <span className={stampClasses('md')}>
          <Icon name="check" className={stampIconClasses.md} />
          {label}
        </span>
      </span>
    </m.span>
  )
}
