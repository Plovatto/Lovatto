import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'

import { InsuranceCarousel } from '@/components/insurance/InsuranceCarousel'
import { InsuranceIndex } from '@/components/insurance/InsuranceIndex'
import '@/styles/insurance-lines.css'

export function InsuranceFiling() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="hidden lg:block">
          <InsuranceIndex />
        </div>
        <div className="lg:hidden">
          <InsuranceCarousel />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
