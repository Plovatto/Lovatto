import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useInView,
  useReducedMotion,
} from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { comparisonBars } from '@/data/why'
import { rankByScore } from '@/lib/rank'

const ROW_HEIGHT = 30
const RANK_DELAY_MS = 1500

export function CompareBars() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = useReducedMotion()
  const [delayElapsed, setDelayElapsed] = useState(false)
  const ranked = inView && (Boolean(reduced) || delayElapsed)

  useEffect(() => {
    if (!inView || reduced) return
    const timer = setTimeout(() => setDelayElapsed(true), RANK_DELAY_MS)
    return () => clearTimeout(timer)
  }, [inView, reduced])

  const order = rankByScore(comparisonBars).map((bar) => bar.id)

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div
          ref={ref}
          role="img"
          aria-label="Ilustração de barras de seguradoras que se reordenam até a melhor opção ficar no topo"
          className="relative mt-2 w-full rounded-2xl bg-white/12 p-4"
        >
          <div className="relative" style={{ height: comparisonBars.length * ROW_HEIGHT }}>
            {comparisonBars.map((bar, index) => {
              const position = ranked ? order.indexOf(bar.id) : index
              const best = ranked && position === 0

              return (
                <m.div
                  key={bar.id}
                  initial={{ y: index * ROW_HEIGHT }}
                  animate={{ y: position * ROW_HEIGHT }}
                  transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  style={{ height: ROW_HEIGHT }}
                  className="absolute inset-x-0 top-0 flex items-center gap-3"
                >
                  <span className="w-5 text-xs font-bold text-white/80">{bar.label}</span>
                  <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/20">
                    <m.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: inView ? bar.score / 100 : 0 }}
                      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className={`block h-full origin-left rounded-full transition-colors duration-500 ${
                        best ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  </span>
                  <span
                    className={`w-12 text-right text-[11px] font-bold tracking-wide text-white uppercase transition-opacity duration-500 ${
                      best ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    Melhor
                  </span>
                </m.div>
              )
            })}
          </div>
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}
