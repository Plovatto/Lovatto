import { m } from 'motion/react'

import { Icon } from '@/components/icons/Icon'
import { easeOutExpo } from '@/components/motion/easing'
import {
  type StampSize,
  stampClasses,
  stampIconClasses,
  stampSpring,
} from '@/components/stamp-styles'

interface StepStampProps {
  label: string
  on: boolean
  size: StampSize
  tilt: number
  className: string
}

export function StepStamp({ label, on, size, tilt, className }: StepStampProps) {
  return (
    <m.span
      aria-hidden="true"
      className={`pointer-events-none text-accent ${className}`}
      initial={false}
      animate={
        on ? { opacity: 1, scale: 1, rotate: tilt } : { opacity: 0, scale: 1.7, rotate: tilt - 16 }
      }
      transition={
        on ? { ...stampSpring, opacity: { duration: 0.12 } } : { duration: 0.24, ease: easeOutExpo }
      }
    >
      <span className={stampClasses(size)}>
        <Icon name="check" className={stampIconClasses[size]} />
        {label}
      </span>
    </m.span>
  )
}
