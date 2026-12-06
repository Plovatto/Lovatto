import { LazyMotion, MotionConfig, m, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { easeOutExpo } from '@/components/motion/easing'
import { loadMaxFeatures } from '@/components/motion/loadFeatures'
import { CopyProvider, type IslandCopy, useUi } from '@/i18n/CopyProvider'
import { type CursorLabels, type CursorMode, cursorLabelFor, cursorModeFor } from '@/lib/cursor'

const activeClass = 'has-custom-cursor'
const finePointerQuery = '(hover: hover) and (pointer: fine)'
const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
const maxImprints = 4
const restingRotation = -8
const glowSpring = { stiffness: 90, damping: 22, mass: 0.7 }
const sealSpring = { type: 'spring', stiffness: 520, damping: 32, mass: 0.6 } as const

interface CursorState {
  mode: CursorMode
  label: string | null
}

interface Imprint {
  id: number
  x: number
  y: number
}

function readState(target: EventTarget | null, labels: CursorLabels): CursorState {
  const element = target instanceof Element ? target : null
  const mode = cursorModeFor(element)

  return {
    mode,
    label: mode === 'link' || mode === 'drag' ? cursorLabelFor(element, labels) : null,
  }
}

function sameState(a: CursorState, b: CursorState) {
  return a.mode === b.mode && a.label === b.label
}

function useCursorEnabled() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia(finePointerQuery)
    const reducedMotion = window.matchMedia(reducedMotionQuery)

    function update() {
      setEnabled(finePointer.matches && !reducedMotion.matches)
    }

    update()
    finePointer.addEventListener('change', update)
    reducedMotion.addEventListener('change', update)

    return () => {
      finePointer.removeEventListener('change', update)
      reducedMotion.removeEventListener('change', update)
    }
  }, [])

  return enabled
}

function Cursor() {
  const labels = useUi().cursor
  const [state, setState] = useState<CursorState>({ mode: 'default', label: null })
  const [pressed, setPressed] = useState(false)
  const [visible, setVisible] = useState(false)
  const [imprints, setImprints] = useState<Imprint[]>([])
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const glowX = useSpring(x, glowSpring)
  const glowY = useSpring(y, glowSpring)
  const nextImprint = useRef(0)
  const stateRef = useRef(state)

  function applyState(next: CursorState) {
    if (!sameState(stateRef.current, next)) {
      stateRef.current = next
      setState(next)
    }
  }

  useEffect(() => {
    const root = document.documentElement
    let placed = false
    let down = false

    root.classList.add(activeClass)

    function handleMove(event: PointerEvent) {
      if (event.pointerType === 'touch') {
        return
      }

      x.set(event.clientX)
      y.set(event.clientY)

      if (!placed) {
        placed = true
        applyState(readState(event.target, labels))
        setVisible(true)
      }
    }

    function handleOver(event: PointerEvent) {
      if (event.pointerType !== 'touch') {
        applyState(readState(event.target, labels))
      }
    }

    function handleDown(event: PointerEvent) {
      if (event.pointerType === 'touch') {
        return
      }

      down = true
      setPressed(true)
    }

    function handleUp() {
      setPressed(false)

      if (!down || stateRef.current.mode === 'text') {
        down = false
        return
      }

      down = false
      nextImprint.current += 1
      const imprint = { id: nextImprint.current, x: x.get(), y: y.get() }
      setImprints((current) => [...current, imprint].slice(-maxImprints))
    }

    function handleCancel() {
      down = false
      setPressed(false)
    }

    function handleLeave() {
      down = false
      placed = false
      setVisible(false)
      setPressed(false)
    }

    document.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('pointerover', handleOver, { passive: true })
    document.addEventListener('pointerdown', handleDown, { passive: true })
    document.addEventListener('pointerup', handleUp, { passive: true })
    document.addEventListener('pointercancel', handleCancel, { passive: true })
    root.addEventListener('pointerleave', handleLeave)

    return () => {
      root.classList.remove(activeClass)
      document.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerover', handleOver)
      document.removeEventListener('pointerdown', handleDown)
      document.removeEventListener('pointerup', handleUp)
      document.removeEventListener('pointercancel', handleCancel)
      root.removeEventListener('pointerleave', handleLeave)
    }
  }, [x, y, labels])

  function removeImprint(id: number) {
    setImprints((current) => current.filter((imprint) => imprint.id !== id))
  }

  const shown = visible && state.mode !== 'text'
  const expanded = state.label !== null && shown

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      <m.div
        className="cursor-glow absolute top-0 left-0 size-[460px] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-brand)_18%,transparent),color-mix(in_srgb,var(--color-brand)_6%,transparent)_45%,transparent)]"
        style={{ x: glowX, y: glowY }}
        initial={false}
        animate={{ opacity: shown ? 1 : 0, scale: pressed ? 0.85 : 1 }}
        transition={{ duration: 0.5, ease: easeOutExpo }}
      />
      {imprints.map((imprint) => (
        <m.span
          key={imprint.id}
          className="cursor-imprint absolute top-0 left-0 size-[26px] -translate-1/2 rounded-[8px] border-2 border-brand outline-[1.5px] -outline-offset-[5px] outline-brand"
          style={{ x: imprint.x, y: imprint.y, rotate: restingRotation }}
          initial={{ opacity: 0.5, scale: 1 }}
          animate={{ opacity: 0, scale: 1.15 }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          onAnimationComplete={() => removeImprint(imprint.id)}
        />
      ))}
      <m.div className="absolute top-0 left-0" style={{ x, y }}>
        <m.div
          layout
          className={`absolute top-0 left-0 grid -translate-1/2 place-items-center border-2 border-brand outline-[1.5px] -outline-offset-[5px] outline-brand ${
            expanded
              ? 'h-8 min-w-8 bg-paper/85 px-3.5'
              : 'size-[22px] bg-[color-mix(in_srgb,var(--color-brand)_8%,transparent)]'
          }`}
          style={{ borderRadius: 10 }}
          initial={false}
          animate={{
            opacity: shown ? 1 : 0,
            scale: pressed ? 0.86 : 1,
            rotate: pressed || expanded ? 0 : restingRotation,
          }}
          transition={{ ...sealSpring, opacity: { duration: 0.15 } }}
        >
          {state.label !== null && (
            <m.span
              key={state.label}
              layout="position"
              className="font-mono text-[10px] leading-none font-medium tracking-[0.14em] whitespace-nowrap text-brand uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: expanded ? 1 : 0 }}
              transition={{ duration: 0.18, delay: 0.05 }}
            >
              {state.label}
            </m.span>
          )}
        </m.div>
      </m.div>
    </div>
  )
}

interface CustomCursorProps {
  copy?: IslandCopy | undefined
}

export default function CustomCursor({ copy }: CustomCursorProps) {
  return (
    <CopyProvider copy={copy}>
      <CustomCursorBody />
    </CopyProvider>
  )
}

function CustomCursorBody() {
  const enabled = useCursorEnabled()

  if (!enabled) {
    return null
  }

  return (
    <LazyMotion features={loadMaxFeatures} strict>
      <MotionConfig reducedMotion="user">
        <Cursor />
      </MotionConfig>
    </LazyMotion>
  )
}
