import { LazyMotion, domAnimation, m, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { buttonArrowClasses, buttonClasses } from '@/components/button-styles'
import { Icon } from '@/components/icons/Icon'
import { contact } from '@/data/contact'
import { CopyProvider, type IslandCopy, useCopyValue, useUi } from '@/i18n/CopyProvider'

const RING_INTERVAL_MS = 4500
const DIGIT_STAGGER_S = 0.045

const ringKeyframes = [0, -14, 12, -10, 8, -4, 0]

function isDigit(char: string): boolean {
  return /\d/.test(char)
}

interface ClaimsCallProps {
  copy?: IslandCopy | undefined
}

export function ClaimsCall({ copy }: ClaimsCallProps) {
  return (
    <CopyProvider copy={copy}>
      <ClaimsCallBody />
    </CopyProvider>
  )
}

function ClaimsCallBody() {
  const ui = useUi()
  const { display, phone } = contact.claims
  const label = useCopyValue('claimsLabel', contact.claims.label)
  const reducedMotion = useReducedMotion()
  const numberRef = useRef<HTMLParagraphElement>(null)
  const callRef = useRef<HTMLSpanElement>(null)
  const numberInView = useInView(numberRef, { once: true, amount: 0.6 })
  const callInView = useInView(callRef)
  const [paused, setPaused] = useState(false)
  const [ringing, setRinging] = useState(false)

  const flip = numberInView && !reducedMotion
  const canRing = callInView && !paused && !reducedMotion

  useEffect(() => {
    if (!canRing) {
      return undefined
    }

    const timer = window.setInterval(() => setRinging(true), RING_INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [canRing])

  return (
    <LazyMotion features={domAnimation}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col text-white">
          <p className="text-[13px] font-semibold tracking-[0.04em]">{label}</p>
          <p ref={numberRef} className="font-serif text-[34px] tracking-[-0.01em] sm:text-[44px]">
            <span className="sr-only">{display}</span>
            <span aria-hidden="true" className="inline-flex [perspective:600px]">
              {display.split('').map((char, index) => {
                if (!isDigit(char)) {
                  return (
                    <span key={index} className="whitespace-pre">
                      {char}
                    </span>
                  )
                }

                const delay =
                  display.slice(0, index).split('').filter(isDigit).length * DIGIT_STAGGER_S

                return (
                  <m.span
                    key={index}
                    className="inline-block origin-bottom"
                    {...(flip ? { animate: { rotateX: [-90, 18, 0], opacity: [0, 1, 1] } } : {})}
                    transition={{ duration: 0.55, delay, ease: 'easeOut' }}
                  >
                    {char}
                  </m.span>
                )
              })}
            </span>
          </p>
        </div>
        <m.span
          ref={callRef}
          className="inline-flex origin-center"
          animate={ringing ? { rotate: ringKeyframes } : { rotate: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          onAnimationComplete={() => setRinging(false)}
          onHoverStart={() => setPaused(true)}
          onHoverEnd={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <a href={`tel:+${phone}`} className={buttonClasses('white')}>
            {ui.claims.call}
            <Icon name="arrow" className={buttonArrowClasses} />
          </a>
        </m.span>
      </div>
    </LazyMotion>
  )
}
