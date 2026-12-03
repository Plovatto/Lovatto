import { AnimatePresence, LazyMotion, MotionConfig, type Variants, m } from 'motion/react'
import { type FocusEvent, type ReactNode, useCallback, useEffect, useRef, useState } from 'react'

import { buttonArrowClasses, buttonClasses } from '@/components/button-styles'
import { useFocusTrap } from '@/components/hooks/useFocusTrap'
import { Icon } from '@/components/icons/Icon'
import { easeOutExpo } from '@/components/motion/easing'
import { contact } from '@/data/contact'
import { navCta, navLinks, sectionId } from '@/data/navigation'
import { type NavScrollState, hasScrolledPast, resolveNavVisibility } from '@/lib/scroll'
import { resolveActiveSection } from '@/lib/scrollspy'
import { startScrolling, stopScrolling } from '@/lib/smooth-scroll'

const loadFeatures = () => import('@/components/motion/domMax').then((module) => module.default)

const sheetListVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
}

const sheetItemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
}

interface NavProps {
  logo?: ReactNode
  children?: ReactNode
}

export default function Nav({ logo }: NavProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [scrolledAway, setScrolledAway] = useState(false)
  const [solid, setSolid] = useState(false)
  const [keyboardFocus, setKeyboardFocus] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useFocusTrap(rootRef, menuOpen, closeMenu)

  useEffect(() => {
    let state: NavScrollState = { anchorY: window.scrollY, hidden: false }
    let frame = 0

    function update() {
      frame = 0
      state = resolveNavVisibility(state, window.scrollY)
      setScrolledAway(state.hidden)
      setSolid(hasScrolledPast(window.scrollY, window.innerHeight, 0.9))
    }

    function handleScroll() {
      if (!frame) {
        frame = requestAnimationFrame(update)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(sectionId(link)))
      .filter((section): section is HTMLElement => section !== null)

    let current: string | null = null

    const observer = new IntersectionObserver(
      (entries) => {
        current = resolveActiveSection(
          current,
          entries.map((entry) => ({
            id: entry.target.id,
            isIntersecting: entry.isIntersecting,
            top: entry.boundingClientRect.top,
          })),
        )
        setActiveId(current)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    stopScrolling()

    return () => startScrolling()
  }, [menuOpen])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')

    function handleChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setMenuOpen(false)
      }
    }

    desktop.addEventListener('change', handleChange)

    return () => desktop.removeEventListener('change', handleChange)
  }, [])

  function handleFocusCapture(event: FocusEvent<HTMLElement>) {
    setKeyboardFocus(event.target.matches(':focus-visible'))
  }

  function handleBlurCapture(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setKeyboardFocus(false)
    }
  }

  function handleLinkFocus(event: FocusEvent<HTMLAnchorElement>, id: string) {
    if (event.currentTarget.matches(':focus-visible')) {
      setHoveredId(id)
    }
  }

  function handleSheetNavigate() {
    startScrolling()
    setMenuOpen(false)
  }

  const concealed = scrolledAway && !keyboardFocus && !menuOpen
  const highlightedId = hoveredId ?? activeId

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div ref={rootRef}>
          <m.header
            className="fixed inset-x-0 top-0 z-50"
            initial={false}
            animate={{ y: concealed ? '-100%' : '0%' }}
            transition={{ duration: 0.45, ease: easeOutExpo }}
            onFocusCapture={handleFocusCapture}
            onBlurCapture={handleBlurCapture}
          >
            <m.div
              aria-hidden="true"
              className="absolute inset-0 border-b border-white/5 bg-ink/80 backdrop-blur-xl"
              initial={false}
              animate={{ opacity: solid || menuOpen ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            />
            <div className="page-container relative flex h-(--nav-height) items-center justify-between gap-6">
              <a
                href="/"
                aria-label="Lovatto Corretora de Seguros, página inicial"
                className="shrink-0 rounded-lg"
              >
                {logo}
              </a>

              <nav aria-label="Principal" className="hidden lg:block">
                <ul
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/6 p-1.5 backdrop-blur-md"
                  onPointerLeave={() => setHoveredId(null)}
                >
                  {navLinks.map((link) => {
                    const id = sectionId(link)
                    const highlighted = highlightedId === id

                    return (
                      <li key={id}>
                        <a
                          href={link.href}
                          aria-current={activeId === id ? 'location' : undefined}
                          onPointerEnter={() => setHoveredId(id)}
                          onFocus={(event) => handleLinkFocus(event, id)}
                          onBlur={() => setHoveredId(null)}
                          className={`relative block rounded-full px-[18px] py-2.5 text-sm font-medium transition-colors duration-300 ${
                            highlighted ? 'text-white' : 'text-white/75'
                          }`}
                        >
                          {highlighted && (
                            <m.span
                              layoutId="nav-indicator"
                              className="absolute inset-0 rounded-full bg-white/12"
                              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            />
                          )}
                          <span className="relative">{link.label}</span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>

              <div className="hidden lg:block">
                <a href={navCta.href} className={buttonClasses('primary')}>
                  {navCta.label}
                  <Icon name="arrow" className={buttonArrowClasses} />
                </a>
              </div>

              <button
                type="button"
                aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((open) => !open)}
                className="relative grid size-12 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/6 text-white backdrop-blur-md transition-transform duration-200 ease-out-quart active:scale-95 lg:hidden"
              >
                <AnimatePresence initial={false} mode="wait">
                  <m.span
                    key={menuOpen ? 'close' : 'menu'}
                    className="grid place-items-center"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Icon name={menuOpen ? 'close' : 'menu'} className="size-6" />
                  </m.span>
                </AnimatePresence>
              </button>
            </div>
          </m.header>

          <AnimatePresence>
            {menuOpen && (
              <m.div
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Menu principal"
                className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-ink px-5 pt-(--nav-height) pb-8 lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <nav aria-label="Menu principal" className="mt-6 flex flex-1 flex-col">
                  <m.ul
                    variants={sheetListVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col"
                  >
                    {navLinks.map((link, index) => (
                      <m.li
                        key={link.href}
                        variants={sheetItemVariants}
                        className="border-b border-white/10"
                      >
                        <a
                          href={link.href}
                          onClick={handleSheetNavigate}
                          data-autofocus={index === 0 ? '' : undefined}
                          className="flex items-center justify-between py-5 text-3xl font-semibold tracking-tight text-white"
                        >
                          {link.label}
                          <Icon name="arrow" className="size-5 text-white/50" />
                        </a>
                      </m.li>
                    ))}
                  </m.ul>
                </nav>

                <m.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.45 }}
                  className="mt-8 flex flex-col gap-4"
                >
                  <a
                    href={navCta.href}
                    onClick={handleSheetNavigate}
                    className={`${buttonClasses('primary')} w-full`}
                  >
                    {navCta.label}
                    <Icon name="arrow" className={buttonArrowClasses} />
                  </a>
                  <p className="text-center text-sm text-white/60">{contact.hours.display}</p>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
