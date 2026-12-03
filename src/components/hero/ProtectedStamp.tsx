import { m } from 'motion/react'

import type { PolicyTone } from '@/components/hero/PolicyCard'
import { Icon } from '@/components/icons/Icon'

const inkDrops = Array.from({ length: 9 }, (_, index) => {
  const angle = (index / 9) * Math.PI * 2 + (index % 2) * 0.4
  const distance = 62 + (index % 3) * 16

  return {
    id: `drop-${index}`,
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance * 0.55),
    size: 4 + (index % 3) * 2,
  }
})

interface ProtectedStampProps {
  tone: PolicyTone
  delay: number
  splatter: boolean
}

export function ProtectedStamp({ tone, delay, splatter }: ProtectedStampProps) {
  const color = tone === 'red' ? 'text-white' : 'text-brand'

  return (
    <m.span
      aria-hidden="true"
      className={`pointer-events-none absolute top-[36%] right-6 z-10 ${color}`}
      initial={{ opacity: 0, scale: 1.6, rotate: -28 }}
      animate={{ opacity: 1, scale: 1, rotate: -12 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{
        delay,
        type: 'spring',
        stiffness: 560,
        damping: 22,
        opacity: { delay, duration: 0.12 },
      }}
    >
      {(splatter ? inkDrops : []).map((drop) => (
        <m.span
          key={drop.id}
          className="absolute top-1/2 left-1/2 rounded-full bg-current"
          style={{
            width: drop.size,
            height: drop.size,
            marginTop: -drop.size / 2,
            marginLeft: -drop.size / 2,
          }}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
          animate={{ opacity: [0, 0.9, 0], x: drop.x, y: drop.y, scale: [0, 1, 0.6] }}
          transition={{ delay: delay + 0.1, duration: 0.65, ease: 'easeOut' }}
        />
      ))}
      <span className="relative flex items-center gap-1.5 rounded-[10px] border-[3px] border-current px-3 py-2 text-[19px] leading-none font-extrabold tracking-[0.16em] uppercase opacity-90 outline-1 -outline-offset-[7px] outline-current">
        <Icon name="shield" className="size-5 shrink-0" />
        Protegido
      </span>
    </m.span>
  )
}
