import { AnimatePresence, m } from 'motion/react'

interface FieldErrorProps {
  id: string
  message?: string | undefined
}

export function FieldError({ id, message }: FieldErrorProps) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <m.p
          key={message}
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="mt-2 text-[13px] font-medium text-brand-deep"
        >
          {message}
        </m.p>
      )}
    </AnimatePresence>
  )
}
