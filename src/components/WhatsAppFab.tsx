import { AnimatePresence, LazyMotion, MotionConfig, m } from 'motion/react'
import { useEffect, useState } from 'react'

import { Icon } from '@/components/icons/Icon'
import { easeOutExpo } from '@/components/motion/easing'
import { loadMaxFeatures } from '@/components/motion/loadFeatures'
import { contact } from '@/data/contact'
import { hasScrolledPast } from '@/lib/scroll'
import { whatsappUrl } from '@/lib/whatsapp'

const collapseDelay = 1000
const contactZones = '#sinistro, #contato, body > footer'

export default function WhatsAppFab() {
  const [scrolled, setScrolled] = useState(false)
  const [overContact, setOverContact] = useState(false)
  const [expanded, setExpanded] = useState(true)
  const visible = scrolled && !overContact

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

    document.querySelectorAll(contactZones).forEach((zone) => observer.observe(zone))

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
          inert={!visible}
        >
          <m.a
            layout
            href={whatsappUrl(contact.whatsapp.phone, contact.whatsapp.defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Fale com a ${contact.brokerFirstName} no WhatsApp`}
            style={{ borderRadius: 9999 }}
            className={`flex items-center gap-2.5 bg-brand py-3.5 pl-3.5 text-white shadow-[0_12px_28px_-4px_rgba(24,22,26,0.45),0_0_0_1px_rgba(255,255,255,0.14)] transition-colors duration-300 hover:bg-brand-deep active:scale-[0.97] motion-reduce:active:scale-100 ${
              expanded ? 'pr-5' : 'pr-3.5'
            }`}
          >
            <m.span layout className="grid size-9 place-items-center rounded-full bg-white/18">
              <Icon name="whatsapp" className="size-5" />
            </m.span>
            <AnimatePresence initial={false}>
              {expanded && (
                <m.span
                  key="label"
                  className="text-[15px] font-semibold whitespace-nowrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  Fale com a {contact.brokerFirstName}
                </m.span>
              )}
            </AnimatePresence>
          </m.a>
        </m.div>
      </MotionConfig>
    </LazyMotion>
  )
}
