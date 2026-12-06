import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  type Variants,
  m,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import { type FocusEvent, type ReactNode, useCallback, useEffect, useRef, useState } from 'react'

import { buttonArrowClasses, buttonClasses } from '@/components/button-styles'
import {
  channelCardHeaderClasses,
  contactLinkChannels,
} from '@/components/contact/contact-channels'
import { useFocusTrap } from '@/components/hooks/useFocusTrap'
import { useIntroState } from '@/components/hooks/useIntroState'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Icon } from '@/components/icons/Icon'
import { easeOutExpo } from '@/components/motion/easing'
import { loadMaxFeatures } from '@/components/motion/loadFeatures'
import { contact } from '@/data/contact'
import {
  navCta as defaultNavCta,
  navLinks as defaultNavLinks,
  sectionId,
  withUnlinkedSections,
} from '@/data/navigation'
import { CopyProvider, type IslandCopy, useCopyValue, useLocale, useUi } from '@/i18n/CopyProvider'
import { localeSettings } from '@/i18n/locales'
import { announceMenu } from '@/lib/menu'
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

const menuOrigin = 'calc(100% - 3rem) calc(var(--nav-height) / 2)'

const sheetExit = { duration: 0.2 }

function sheetDelay(order: number): number {
  return 0.16 + order * 0.055
}

const sheetVariants: Variants = {
  hidden: {
    clipPath: `circle(0% at ${menuOrigin})`,
    transition: { duration: 0.45, ease: [0.7, 0, 0.84, 0] },
  },
  visible: {
    clipPath: `circle(150% at ${menuOrigin})`,
    transition: { duration: 0.85, ease: easeOutExpo },
  },
}

const sheetFadeVariants: Variants = {
  hidden: { opacity: 0, transition: sheetExit },
  visible: { opacity: 1, transition: sheetExit },
}

const sheetItemVariants: Variants = {
  hidden: { opacity: 0, y: 28, transition: sheetExit },
  visible: (order: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo, delay: sheetDelay(order) },
  }),
}

const sheetRuleVariants: Variants = {
  hidden: { scaleX: 0, transition: sheetExit },
  visible: (order: number) => ({
    scaleX: 1,
    transition: { duration: 0.9, ease: easeOutExpo, delay: sheetDelay(order) + 0.08 },
  }),
}

const sheetMonoClasses = 'font-mono text-[11px] tracking-[0.14em] text-graphite uppercase'

interface NavProps {
  logo?: ReactNode
  children?: ReactNode
}

interface NavRootProps extends NavProps {
  copy?: IslandCopy | undefined
}

export default function Nav({ copy, ...props }: NavRootProps) {
  return (
    <CopyProvider copy={copy}>
      <NavBody {...props} />
    </CopyProvider>
  )
}

function NavBody({ logo }: NavProps) {
  const ui = useUi()
  const navLinks = useCopyValue('navLinks', defaultNavLinks)
  const navCta = useCopyValue('navCta', defaultNavCta)
  const hours = useCopyValue('hours', contact.hours.display)
  const whatsappMessage = useCopyValue('whatsappMessage', contact.whatsapp.defaultMessage)
  const sheetLinks = withUnlinkedSections(navLinks, { duvidas: ui.nav.faq })
  const summaries = new Map<string, string>(Object.entries(ui.nav.summaries))
  const channels = contactLinkChannels(ui.contact, whatsappMessage)
  const reduceMotion = useReducedMotion()
  const homePath = localeSettings[useLocale()].homePath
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
  }, [navLinks])

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    stopScrolling()
    announceMenu(true)

    return () => {
      startScrolling()
      announceMenu(false)
    }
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
                className={`absolute inset-x-0 bottom-1.5 h-px origin-left bg-brand transition-opacity duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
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
                href={homePath}
                aria-label={ui.nav.home}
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

              <nav aria-label={ui.nav.primary} className="relative hidden lg:block">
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
                  aria-label={menuOpen ? ui.nav.closeMenu : ui.nav.openMenu}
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
                aria-label={ui.nav.mobile}
                className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-cream lg:hidden"
                variants={reduceMotion ? sheetFadeVariants : sheetVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <div className="page-container flex min-h-full flex-col pt-(--nav-height) pb-6">
                  <m.p
                    custom={0}
                    variants={sheetItemVariants}
                    className={`${sheetMonoClasses} mt-4 flex items-center justify-between gap-4`}
                  >
                    <span>{ui.nav.contents}</span>
                    <span className="tabular-nums">
                      § {sheetLinks[0]?.clause}–{sheetLinks.at(-1)?.clause}
                    </span>
                  </m.p>

                  <nav aria-label={ui.nav.mobile} className="mt-3">
                    <ul className="border-t border-dashed border-ink/20">
                      {sheetLinks.map((link, index) => {
                        const id = sectionId(link)
                        const current = activeId === id
                        const summary = summaries.get(id)

                        return (
                          <m.li
                            key={link.href}
                            custom={index + 1}
                            variants={sheetItemVariants}
                            className="relative"
                          >
                            <a
                              href={link.href}
                              onClick={handleSheetNavigate}
                              aria-current={current ? 'location' : undefined}
                              data-autofocus={index === 0 ? '' : undefined}
                              className="group grid min-h-14 grid-cols-[2.5rem_1fr_auto] items-center gap-x-3 py-2"
                            >
                              <span className="self-start pt-2 font-mono text-xs tracking-[0.06em] text-accent tabular-nums">
                                § {link.clause}
                              </span>
                              <span className="flex min-w-0 flex-col gap-1">
                                <span
                                  className={`leading-[1.1] tracking-tight ${
                                    current
                                      ? 'font-serif text-[1.75rem] text-accent italic min-[22.5rem]:text-[1.875rem]'
                                      : 'text-2xl font-semibold text-ink min-[22.5rem]:text-[1.625rem]'
                                  }`}
                                >
                                  {link.label}
                                </span>
                                {summary ? (
                                  <span className={sheetMonoClasses}>{summary}</span>
                                ) : undefined}
                              </span>
                              <Icon
                                name="arrow"
                                className="size-5 text-accent transition-transform duration-300 ease-out-quart group-active:translate-x-1 motion-reduce:group-active:translate-x-0"
                              />
                            </a>
                            <m.span
                              aria-hidden="true"
                              custom={index + 1}
                              variants={sheetRuleVariants}
                              className="absolute inset-x-0 bottom-0 origin-left border-b border-dashed border-ink/20"
                            />
                          </m.li>
                        )
                      })}
                    </ul>
                  </nav>

                  <div className="mt-auto flex flex-col gap-4 pt-6">
                    <m.div
                      custom={sheetLinks.length + 1}
                      variants={sheetItemVariants}
                      className="overflow-hidden rounded-2xl border border-stone bg-paper [@media(max-height:50rem)]:hidden"
                    >
                      <p className={channelCardHeaderClasses}>
                        <span>{contact.companyName}</span>
                        <span
                          aria-hidden="true"
                          className="size-2 shrink-0 rounded-full bg-brand"
                        />
                      </p>
                      <ul className="divide-y divide-stone">
                        {channels.map((channel) => (
                          <li key={channel.icon}>
                            <a
                              href={channel.href}
                              target={channel.external ? '_blank' : undefined}
                              rel={channel.external ? 'noopener noreferrer' : undefined}
                              className="flex min-h-11 items-center gap-3 px-5 py-2 text-sm font-semibold text-ink transition-colors duration-300 ease-out-quart hover:bg-blush focus-visible:bg-blush focus-visible:-outline-offset-2"
                            >
                              <Icon name={channel.icon} className="size-4 shrink-0 text-accent" />
                              <span className="sr-only">{channel.label}:</span>
                              <span className="min-w-0 break-words">{channel.value}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </m.div>

                    <m.div
                      custom={sheetLinks.length + 2}
                      variants={sheetItemVariants}
                      className="flex flex-col gap-2.5"
                    >
                      <a
                        href={navCta.href}
                        onClick={handleSheetNavigate}
                        className={`${buttonClasses('primary')} w-full`}
                      >
                        {navCta.label}
                        <Icon name="arrow" className={buttonArrowClasses} />
                      </a>
                      <p className="flex items-center justify-center gap-2 text-center text-sm text-graphite">
                        <Icon name="clock" className="size-4 shrink-0 text-accent" />
                        {hours}
                      </p>
                    </m.div>
                  </div>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
