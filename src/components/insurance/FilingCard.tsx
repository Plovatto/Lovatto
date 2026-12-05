import { AnimatePresence } from 'motion/react'

import { PolicyCard, policyToneFor } from '@/components/hero/PolicyCard'
import { ProtectedStamp } from '@/components/hero/ProtectedStamp'
import type { Insurance } from '@/data/insurances'

const stampDelay = 0.34

interface FilingCardProps {
  insurance: Insurance
  index: number
  stamped: boolean
  splatter: boolean
}

export function FilingCard({ insurance, index, stamped, splatter }: FilingCardProps) {
  const tone = policyToneFor(index)

  return (
    <PolicyCard insurance={insurance} tone={tone}>
      <AnimatePresence>
        {stamped ? (
          <ProtectedStamp key="stamp" tone={tone} delay={stampDelay} splatter={splatter} />
        ) : undefined}
      </AnimatePresence>
    </PolicyCard>
  )
}
