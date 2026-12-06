import { type MotionValue, m } from 'motion/react'

type RailAxis = 'x' | 'y'

const axisClasses: Record<RailAxis, { rail: string; fill: string }> = {
  x: { rail: 'relative h-0.5', fill: 'origin-left' },
  y: { rail: 'absolute left-1.5 w-0.5', fill: 'origin-top' },
}

interface StepsRailProps {
  progress: MotionValue<number>
  className: string
  axis?: RailAxis
}

export function StepsRail({ progress, className, axis = 'y' }: StepsRailProps) {
  const classes = axisClasses[axis]

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none rounded-full bg-stone ${classes.rail} ${className}`}
    >
      <m.span
        className={`absolute inset-0 rounded-full bg-brand ${classes.fill}`}
        style={axis === 'x' ? { scaleX: progress } : { scaleY: progress }}
      />
    </span>
  )
}
