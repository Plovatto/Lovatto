import { useRef } from 'react'
import { LazyMotion, domAnimation, useInView } from 'motion/react'

import { InsuranceCard } from '@/components/insurance/InsuranceCard'
import { insurances } from '@/data/insurances'
import '@/styles/insurance-lines.css'

export function InsuranceGrid() {
  const ref = useRef<HTMLUListElement>(null)
  const entered = useInView(ref, { once: true, amount: 0.15 })

  return (
    <LazyMotion features={domAnimation} strict>
      <ul
        ref={ref}
        className="grid list-none grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6"
      >
        {insurances.map((insurance, index) => (
          <InsuranceCard
            key={insurance.slug}
            insurance={insurance}
            index={index}
            entered={entered}
          />
        ))}
      </ul>
    </LazyMotion>
  )
}
