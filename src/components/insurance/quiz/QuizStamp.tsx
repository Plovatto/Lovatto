import { m } from 'motion/react'

import { Icon } from '@/components/icons/Icon'
import { stampClasses, stampIconClasses, stampSpring } from '@/components/stamp-styles'

interface QuizStampProps {
  label?: string
  className?: string
}

export function QuizStamp({ label, className = '' }: QuizStampProps) {
  return (
    <m.span
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      initial={{ opacity: 0, scale: 1.6, rotate: -28 }}
      animate={{ opacity: 1, scale: 1, rotate: -10 }}
      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
      transition={{ ...stampSpring, opacity: { duration: 0.12 } }}
    >
      <span className={stampClasses('sm')}>
        <Icon name="check" className={stampIconClasses.sm} />
        {label}
      </span>
    </m.span>
  )
}
