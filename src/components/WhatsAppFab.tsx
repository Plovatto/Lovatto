import { AnimatePresence, LazyMotion, MotionConfig, m } from 'motion/react'
import { useEffect, useState } from 'react'

import { useMenuOpen } from '@/components/hooks/useMenuOpen'
import { Icon } from '@/components/icons/Icon'
import { easeOutExpo } from '@/components/motion/easing'
import { loadMaxFeatures } from '@/components/motion/loadFeatures'
import { contact } from '@/data/contact'
import { CopyProvider, type IslandCopy, useCopyValue, useUi } from '@/i18n/CopyProvider'
import { formatCopy } from '@/i18n/format'
import { hasScrolledPast } from '@/lib/scroll'
import { whatsappUrl } from '@/lib/whatsapp'

const collapseDelay = 1000
const hiddenZones = '[data-review-mural], #sinistro, #contato, body > footer'

interface WhatsAppFabProps {
  copy?: IslandCopy | undefined
}

export default function WhatsAppFab({ copy }: WhatsAppFabProps) {
  return (
    <CopyProvider copy={copy}>
      <WhatsAppFabBody />
    </CopyProvider>
  )
}

function WhatsAppFabBody() {
  const ui = useUi()
  const message = useCopyValue('whatsappMessage', contact.whatsapp.defaultMessage)
  const copyValues = { name: contact.brokerFirstName }
  const [scrolled, setScrolled] = useState(false)
  const [overContact, setOverContact] = useState(false)
  const [expanded, setExpanded] = useState(true)
  const menuOpen = useMenuOpen()
  const visible = scrolled && !overContact && !menuOpen

  useEffect(() => {
    const showing = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          showing.add(entry.target)
        } else {
          showing.delete(entry.target)
        }
      }

      setOverContact(showing.size > 0)
    })

    document.querySelectorAll(hiddenZones).forEach((zone) => observer.observe(zone))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let frame = 0
    let timer: number | undefined

    function update() {
      frame = 0
      setScrolled(hasScrolledPast(window.scrollY, window.innerHeight, 0.8))
    }

    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(update)
      }
    }

    function handleScroll() {
      schedule()
      setExpanded(false)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setExpanded(true), collapseDelay)
    }

    schedule()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <LazyMotion features={loadMaxFeatures} strict>
      <MotionConfig reducedMotion="user">
        <m.div
          className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
          initial={false}
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 24, scale: visible ? 1 : 0.9 }}
          transition={{ duration: 0.45, ease: easeOutExpo }}
          layoutDependency={expanded}
          inert={!visible}
        >
          <m.a
            layout
            layoutDependency={expanded}
            href={whatsappUrl(contact.whatsapp.phone, message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={formatCopy(ui.whatsappFab.label, copyValues)}
            style={{ borderRadius: 9999 }}
            className={`flex items-center gap-2.5 bg-brand py-3.5 pl-3.5 text-white shadow-[0_12px_28px_-4px_rgba(24,22,26,0.45),0_0_0_1px_rgba(255,255,255,0.14)] transition-colors duration-300 hover:bg-brand-deep active:scale-[0.97] motion-reduce:active:scale-100 ${
              expanded ? 'pr-3.5 sm:pr-5' : 'pr-3.5'
            }`}
          >
            <m.span
              layout
              layoutDependency={expanded}
              className="grid size-9 place-items-center rounded-full bg-white/18"
            >
              <Icon name="whatsapp" className="size-5" />
            </m.span>
            <AnimatePresence initial={false}>
              {expanded && (
                <m.span
                  key="label"
                  layoutDependency={expanded}
                  className="hidden text-[15px] font-semibold whitespace-nowrap sm:inline"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {formatCopy(ui.whatsappFab.text, copyValues)}
                </m.span>
              )}
            </AnimatePresence>
          </m.a>
        </m.div>
      </MotionConfig>
    </LazyMotion>
  )
}
