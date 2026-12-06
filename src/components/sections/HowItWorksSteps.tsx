import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react'
import { useRef, useState } from 'react'

import { useMediaQuery } from '@/components/hooks/useMediaQuery'
import { PolicySheet } from '@/components/sections/how-it-works/PolicySheet'
import { StepItem } from '@/components/sections/how-it-works/StepItem'
import { StepsRail } from '@/components/sections/how-it-works/StepsRail'
import { steps as defaultSteps } from '@/data/steps'
import { CopyProvider, type IslandCopy, useCopyValue } from '@/i18n/CopyProvider'
import { activeStepIndex, railProgress, stampedStepCount, stepTimeline } from '@/lib/steps-progress'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

interface HowItWorksStepsProps {
  copy?: IslandCopy | undefined
}

export function HowItWorksSteps({ copy }: HowItWorksStepsProps) {
  return (
    <CopyProvider copy={copy}>
      <HowItWorksStepsBody />
    </CopyProvider>
  )
}

function HowItWorksStepsBody() {
  const steps = useCopyValue('steps', defaultSteps)
  const pinRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const reduced = useMediaQuery(reducedMotionQuery, false)
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ['start start', 'end end'] })
  const { scrollYProgress: listProgress } = useScroll({
    target: listRef,
    offset: ['start 60%', 'end 60%'],
  })
  const settled = useMotionValue(1)
  const progress = reduced ? settled : scrollYProgress
  const desktopRail = useTransform(progress, (value) =>
    railProgress(value, steps.length, stepTimeline.span),
  )
  const [liveActive, setLiveActive] = useState(0)
  const [liveStamped, setLiveStamped] = useState(0)
  const stamped = reduced ? steps.length : liveStamped

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setLiveActive(activeStepIndex(value, steps.length, stepTimeline.span))
    setLiveStamped(stampedStepCount(value, steps.length, stepTimeline.stampAt, stepTimeline.span))
  })

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div
          ref={pinRef}
          data-stage-root
          suppressHydrationWarning
          className="relative lg:h-[260vh] lg:motion-reduce:h-auto"
        >
          <div className="lg:sticky lg:top-[calc(var(--nav-height)+1.5rem)] lg:flex lg:h-[calc(100svh_-_var(--nav-height)_-_3rem)] lg:items-center lg:motion-reduce:static lg:motion-reduce:h-auto">
            <div className="grid w-full gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14 xl:gap-20">
              <ol
                ref={listRef}
                className="relative flex flex-col gap-5 lg:grid lg:grid-rows-3 lg:gap-0"
              >
                <StepsRail
                  progress={reduced ? settled : listProgress}
                  className="inset-y-0 lg:hidden"
                />
                <StepsRail progress={desktopRail} className="top-5 hidden h-2/3 lg:block" />
                {steps.map((step, index) => (
                  <StepItem
                    key={step.number}
                    step={step}
                    index={index}
                    current={reduced || index === liveActive}
                    reached={reduced || index <= liveActive}
                    settled={reduced}
                  />
                ))}
              </ol>
              <PolicySheet progress={progress} stamped={stamped} className="hidden lg:block" />
            </div>
          </div>
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}
