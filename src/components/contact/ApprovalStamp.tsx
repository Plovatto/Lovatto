import { m, useReducedMotion } from 'motion/react'

export function ApprovalStamp() {
  const reducedMotion = useReducedMotion()

  return (
    <div className="relative flex size-[132px] items-center justify-center">
      {!reducedMotion && (
        <m.span
          aria-hidden="true"
          className="absolute inset-3 rounded-full border-2 border-brand"
          initial={{ opacity: 0.5, scale: 0.8 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
        />
      )}
      <m.div
        role="img"
        aria-label="Carimbo: protegido"
        className="rotate-[-10deg] rounded-xl border-[3px] border-brand p-1 text-brand"
        initial={reducedMotion ? false : { opacity: 0, scale: 1.7, rotate: -26 }}
        animate={{ opacity: 1, scale: 1, rotate: -10 }}
        transition={{ type: 'spring', stiffness: 420, damping: 20, delay: 0.15 }}
      >
        <span className="block rounded-lg border border-brand px-3 py-1.5 text-[15px] font-extrabold tracking-[0.2em]">
          PROTEGIDO
        </span>
      </m.div>
    </div>
  )
}
