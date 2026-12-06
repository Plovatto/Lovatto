import { m } from 'motion/react'
import { type MouseEvent, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

import { Icon } from '@/components/icons/Icon'
import { cssEasing, easeInOutCubic } from '@/components/motion/easing'
import { useUi } from '@/i18n/CopyProvider'
import {
  type Theme,
  chooseTheme,
  getTheme,
  oppositeTheme,
  revealRadius,
  subscribeTheme,
} from '@/lib/theme'

const revealDuration = 950
const revealFeather = 80
const revealClass = 'theme-reveal'

const iconTransition = { duration: revealDuration / 1000, ease: easeInOutCubic }

let activeReveal: ViewTransition | null = null

function getServerTheme(): Theme | null {
  return null
}

function revealFrom(button: HTMLElement, next: Theme) {
  const root = document.documentElement
  const { left, top, width, height } = button.getBoundingClientRect()
  const x = left + width / 2
  const y = top + height / 2
  const radius = revealRadius(x, y, window.innerWidth, window.innerHeight) + revealFeather
  const steady = (value: number) => [`${value}px`, `${value}px`]

  root.classList.add(revealClass)

  const transition = document.startViewTransition(() => {
    flushSync(() => chooseTheme(next))
  })

  activeReveal = transition

  transition.ready
    .then(() => {
      root.animate(
        {
          '--reveal-x': steady(x),
          '--reveal-y': steady(y),
          '--reveal-feather': steady(revealFeather),
          '--reveal-radius': ['0px', `${radius}px`],
        },
        {
          duration: revealDuration,
          easing: cssEasing(easeInOutCubic),
          fill: 'forwards',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    .catch(() => undefined)

  transition.finished
    .catch(() => undefined)
    .finally(() => {
      if (activeReveal === transition) {
        activeReveal = null
        root.classList.remove(revealClass)
      }
    })
}

export function ThemeToggle() {
  const ui = useUi()
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme)
  const dark = theme === 'dark'
  const hydrated = theme !== null

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const next = oppositeTheme(getTheme())
    const animated =
      typeof document.startViewTransition === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (animated) {
      revealFrom(event.currentTarget, next)
      return
    }

    chooseTheme(next)
  }

  return (
    <button
      type="button"
      aria-label={dark ? ui.theme.toLight : ui.theme.toDark}
      aria-pressed={dark}
      onClick={handleClick}
      className="relative grid size-12 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-paper text-ink ring-1 ring-ink/12 transition-[transform,background-color,color] duration-200 ease-out-quart ring-inset hover:text-accent active:scale-95"
    >
      <m.span
        key={`sun-${hydrated}`}
        className="absolute inset-0 grid place-items-center"
        initial={false}
        animate={{ opacity: dark ? 0 : 1, rotate: dark ? 90 : 0, scale: dark ? 0.4 : 1 }}
        transition={iconTransition}
      >
        <Icon name="sun" className="size-[22px]" />
      </m.span>
      <m.span
        key={`moon-${hydrated}`}
        className="absolute inset-0 grid place-items-center"
        initial={false}
        animate={{ opacity: dark ? 1 : 0, rotate: dark ? 0 : -90, scale: dark ? 1 : 0.4 }}
        transition={iconTransition}
      >
        <Icon name="moon" className="size-5" />
      </m.span>
    </button>
  )
}
