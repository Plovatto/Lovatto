import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import {
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from 'motion/react'

import { marqueePlaybackRate } from '@/lib/marquee'

interface MarqueeMotionProps {
  children: ReactNode
  className?: string
}

const velocitySpring = { stiffness: 90, damping: 28, mass: 0.6 }

const rateStep = 0.02

interface MarqueeRateProps {
  animations: RefObject<Animation[]>
}

function MarqueeRate({ animations }: MarqueeRateProps) {
  const appliedRate = useRef(1)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), velocitySpring)

  useMotionValueEvent(velocity, 'change', (latest) => {
    const rate = Math.round(marqueePlaybackRate(latest) / rateStep) * rateStep

    if (rate === appliedRate.current) {
      return
    }

    appliedRate.current = rate

    for (const animation of animations.current) {
      animation.updatePlaybackRate(rate)
    }
  })

  return null
}

export function MarqueeMotion({ children, className }: MarqueeMotionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const animations = useRef<Animation[]>([])
  const reducedMotion = useReducedMotion()
  const inView = useInView(ref, { margin: '200px 0px' })
  const active = inView && !reducedMotion

  useEffect(() => {
    animations.current = (ref.current?.getAnimations({ subtree: true }) ?? []).filter(
      (animation) => animation instanceof CSSAnimation,
    )
  }, [])

  useEffect(() => {
    for (const animation of animations.current) {
      if (active) {
        animation.play()
      } else {
        animation.pause()
        animation.updatePlaybackRate(1)
      }
    }
  }, [active])

  return (
    <div ref={ref} className={className}>
      {children}
      {active ? <MarqueeRate animations={animations} /> : undefined}
    </div>
  )
}
