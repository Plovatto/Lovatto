import { AnimatePresence, m } from 'motion/react'

import { buttonArrowClasses } from '@/components/button-styles'
import { primaryActionClasses, primaryPlacementClasses } from '@/components/contact/field-styles'
import { Icon } from '@/components/icons/Icon'
import { useUi } from '@/i18n/CopyProvider'

export function SendButton({ sending }: { sending: boolean }) {
  const ui = useUi()

  return (
    <button
      type="submit"
      disabled={sending}
      className={`${primaryActionClasses} ${primaryPlacementClasses} relative overflow-hidden disabled:cursor-wait disabled:opacity-80`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {sending ? (
          <m.span
            key="sending"
            className="flex items-center gap-2.5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <span
              aria-hidden="true"
              className="size-[18px] animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"
            />
            {ui.quote.sending}
          </m.span>
        ) : (
          <m.span
            key="label"
            className="flex items-center gap-2.5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {ui.quote.send}
            <Icon name="arrow" className={buttonArrowClasses} />
          </m.span>
        )}
      </AnimatePresence>
    </button>
  )
}
