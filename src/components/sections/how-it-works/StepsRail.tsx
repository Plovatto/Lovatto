import { type MotionValue, m } from 'motion/react'

interface StepsRailProps {
  progress: MotionValue<number>
  className: string
}

export function StepsRail({ progress, className }: StepsRailProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute left-1.5 w-0.5 rounded-full bg-stone ${className}`}
    >
      <m.span
        className="absolute inset-0 origin-top rounded-full bg-brand"
        style={{ scaleY: progress }}
      />
    </span>
  )
}
