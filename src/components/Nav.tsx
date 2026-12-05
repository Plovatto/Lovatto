import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  type Variants,
  m,
  useScroll,
} from 'motion/react'
import { type FocusEvent, type ReactNode, useCallback, useEffect, useRef, useState } from 'react'

import { buttonArrowClasses, buttonClasses } from '@/components/button-styles'
import { useFocusTrap } from '@/components/hooks/useFocusTrap'
import { useIntroState } from '@/components/hooks/useIntroState'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Icon } from '@/components/icons/Icon'
import { easeOutExpo } from '@/components/motion/easing'
import { loadMaxFeatures } from '@/components/motion/loadFeatures'
import { contact } from '@/data/contact'
import { navCta, navLinks, sectionId } from '@/data/navigation'
import { hasScrolledPast } from '@/lib/scroll'
import { resolveActiveSection } from '@/lib/scrollspy'
import { startScrolling, stopScrolling } from '@/lib/smooth-scroll'

const introVariants: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.15, staggerChildren: 0.07 } },
}

const logoVariants: Variants = {
  hidden: { clipPath: 'inset(0% 100% 0% 0%)', x: -12 },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    x: 0,
    transition: { duration: 1.1, ease: easeOutExpo, delay: 0.1 },
  },
  landed: {
    clipPath: 'inset(0% 0% 0% 0%)',
    x: 0,
    transition: { duration: 0 },
  },
}

const linkVariants: Variants = {
  hidden: { opacity: 0, y: -22, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: easeOutExpo },
  },
}

const toggleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.4, rotate: -120 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 260, damping: 18 },
  },
}

const stampVariants: Variants = {
  hidden: { opacity: 0, scale: 1.35, rotate: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 420, damping: 17, mass: 0.9 },
  },
}

const panelTransition = { duration: 0.7, ease: easeOutExpo }

const sheetListVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
}

const sheetItemVariants: Variants = {
  hidden: { opacity: 0, y: 44, rotate: 2, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: easeOutExpo },
  },
}

const menuOrigin = 'calc(100% - 3rem) calc(var(--nav-height) / 2)'

interface NavProps {
  logo?: ReactNode
  children?: ReactNode
}

export default function Nav({ logo }: NavProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)
  const { scrollYProgress } = useScroll()
  const intro = useIntroState()
  const introPending = intro === 'pending'
  const logoState = introPending ? 'hidden' : intro === 'done' ? 'landed' : 'visible'

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useFocusTrap(rootRef, menuOpen, closeMenu)

  useEffect(() => {
    let frame = 0

    function update() {
      frame = 0
      setSolid(hasScrolledPast(window.scrollY, window.innerHeight, 0.02))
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

  function handleLinkFocus(event: FocusEvent<HTMLAnchorElement>, id: string) {
    if (event.currentTarget.matches(':focus-visible')) {
      setHoveredId(id)
    }
  }

  function handleSheetNavigate() {
    startScrolling()
    setMenuOpen(false)
  }

  const highlightedId = hoveredId ?? activeId

  return (
    <LazyMotion features={loadMaxFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div ref={rootRef}>
          <header className="fixed inset-x-0 top-0 z-50">
            <m.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              initial={false}
              animate={
                solid || menuOpen
                  ? { opacity: 1, clipPath: 'inset(0% 0% -60% 0%)' }
                  : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }
              }
              transition={panelTransition}
            >
              <div className="absolute inset-0 shadow-[0_16px_32px_-22px_rgba(24,22,26,0.4)]" />
              <div className="absolute inset-0 bg-paper/70 perforated-bottom backdrop-blur-xl backdrop-saturate-150" />
              <m.span
                className="absolute inset-x-0 bottom-1.5 h-px origin-left bg-brand"
                style={{ scaleX: scrollYProgress }}
              />
            </m.div>
            <m.div
              variants={introVariants}
              initial="hidden"
              animate={introPending ? 'hidden' : 'visible'}
              className="relative page-container flex h-(--nav-height) items-center justify-between gap-6"
            >
              <m.a
                href="/"
                aria-label="Lovatto Corretora de Seguros, página inicial"
                className="relative shrink-0 origin-left rounded-lg"
                animate={{ scale: solid ? 0.92 : 1 }}
                transition={panelTransition}
                data-intro-logo
              >
                <m.span
                  variants={logoVariants}
                  initial="hidden"
                  animate={logoState}
                  className="block"
                >
                  {logo}
                </m.span>
              </m.a>

              <nav aria-label="Principal" className="relative hidden lg:block">
                <ul className="flex items-center gap-1" onPointerLeave={() => setHoveredId(null)}>
                  {navLinks.map((link) => {
                    const id = sectionId(link)
                    const highlighted = highlightedId === id

                    return (
                      <m.li key={id} variants={linkVariants}>
                        <a
                          href={link.href}
                          aria-current={activeId === id ? 'location' : undefined}
                          onPointerEnter={() => setHoveredId(id)}
                          onFocus={(event) => handleLinkFocus(event, id)}
                          onBlur={() => setHoveredId(null)}
                          className={`group relative flex items-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                            highlighted ? 'text-accent' : 'text-graphite'
                          }`}
                        >
                          {highlighted && (
                            <m.span
                              aria-hidden="true"
                              layoutId="nav-stamp"
                              className="absolute inset-0 rounded-lg border-[1.5px] border-brand outline-1 -outline-offset-4 outline-brand/45"
                              style={{ rotate: -2 }}
                              transition={{
                                type: 'spring',
                                stiffness: 320,
                                damping: 26,
                                mass: 0.8,
                              }}
                            />
                          )}
                          <span className="relative block overflow-hidden leading-5">
                            <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full motion-reduce:group-hover:translate-y-0">
                              {link.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0 motion-reduce:hidden"
                            >
                              {link.label}
                            </span>
                          </span>
                        </a>
                      </m.li>
                    )
                  })}
                </ul>
              </nav>

              <div className="relative flex items-center gap-2.5">
                <m.div variants={toggleVariants}>
                  <ThemeToggle />
                </m.div>

                <m.a
                  variants={stampVariants}
                  href={navCta.href}
                  className={`${buttonClasses('primary', 'sm')} max-lg:hidden`}
                >
                  {navCta.label}
                  <Icon name="arrow" className={buttonArrowClasses} />
                </m.a>

                <m.button
                  variants={toggleVariants}
                  type="button"
                  aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  onClick={() => setMenuOpen((open) => !open)}
                  className="relative grid size-12 cursor-pointer place-items-center rounded-full border border-ink/12 bg-paper text-ink transition-transform duration-200 ease-out-quart active:scale-95 lg:hidden"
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
                </m.button>
              </div>
            </m.div>
          </header>

          <AnimatePresence>
            {menuOpen && (
              <m.div
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Menu principal"
                className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-cream px-5 pt-(--nav-height) pb-8 lg:hidden"
                initial={{ clipPath: `circle(0% at ${menuOrigin})` }}
                animate={{
                  clipPath: `circle(150% at ${menuOrigin})`,
                  transition: { duration: 0.85, ease: easeOutExpo },
                }}
                exit={{
                  clipPath: `circle(0% at ${menuOrigin})`,
                  transition: { duration: 0.45, ease: [0.7, 0, 0.84, 0] },
                }}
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
                        className="border-b border-ink/10"
                      >
                        <a
                          href={link.href}
                          onClick={handleSheetNavigate}
                          data-autofocus={index === 0 ? '' : undefined}
                          className="flex items-center justify-between py-5 text-3xl font-semibold tracking-tight text-ink"
                        >
                          {link.label}
                          <Icon name="arrow" className="size-5 text-accent" />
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
                  <p className="text-center text-sm text-graphite">{contact.hours.display}</p>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
