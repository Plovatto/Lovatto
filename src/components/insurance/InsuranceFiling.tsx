import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'

import { InsuranceIndex } from '@/components/insurance/InsuranceIndex'
import { CopyProvider, type IslandCopy } from '@/i18n/CopyProvider'
import '@/styles/insurance-lines.css'

interface InsuranceFilingProps {
  copy?: IslandCopy | undefined
}

export function InsuranceFiling({ copy }: InsuranceFilingProps) {
  return (
    <CopyProvider copy={copy}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <InsuranceIndex />
        </MotionConfig>
      </LazyMotion>
    </CopyProvider>
  )
}
