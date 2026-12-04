import { type CSSProperties, type FocusEvent, type PointerEvent, useState } from 'react'
import { m, useMotionTemplate, useReducedMotion, useSpring } from 'motion/react'

import { Icon } from '@/components/icons/Icon'
import { InsuranceIcon } from '@/components/insurance/InsuranceIcon'
import type { Insurance } from '@/data/insurances'
import { selectInsurance } from '@/lib/insurance-selection'
import { cascadeStep, pointerTilt } from '@/lib/tilt'

interface InsuranceCardProps {
  insurance: Insurance
  index: number
  entered: boolean
}

const tiltSpring = { stiffness: 220, damping: 22, mass: 0.6 }
const spotlightSpring = { stiffness: 260, damping: 32, mass: 0.5 }

export function InsuranceCard({ insurance, index, entered }: InsuranceCardProps) {
  const { slug, name, icon, description } = insurance
  const [active, setActive] = useState(false)
  const reducedMotion = useReducedMotion()
  const rotateX = useSpring(0, tiltSpring)
  const rotateY = useSpring(0, tiltSpring)
  const spotX = useSpring(50, spotlightSpring)
  const spotY = useSpring(50, spotlightSpring)
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${spotX}% ${spotY}%, rgba(255, 255, 255, 0.26), transparent 70%)`

  const cascade = {
    '--cascade-1': cascadeStep(index, 1),
    '--cascade-2': cascadeStep(index, 2),
    '--cascade-4': cascadeStep(index, 4),
  } as CSSProperties

  function resetPointer() {
    rotateX.set(0)
    rotateY.set(0)
    spotX.set(50)
    spotY.set(50)
  }

  function handlePointerEnter(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== 'touch') {
      setActive(true)
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType === 'touch') {
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const tilt = pointerTilt(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
    )

    spotX.set(tilt.xPercent)
    spotY.set(tilt.yPercent)

    if (!reducedMotion) {
      rotateX.set(tilt.rotateX)
      rotateY.set(tilt.rotateY)
    }
  }

  function handlePointerLeave() {
    setActive(false)
    resetPointer()
  }

  function handlePointerDown(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType === 'touch') {
      setActive(true)
    }
  }

  function handlePointerUp(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType === 'touch') {
      setActive(false)
    }
  }

  function handleFocus(event: FocusEvent<HTMLAnchorElement>) {
    if (event.currentTarget.matches(':focus-visible')) {
      setActive(true)
    }
  }

  return (
    <li className="lines-card-item [perspective:900px]" data-entered={entered} style={cascade}>
      <m.a
        href="#contato"
        data-active={active}
        onClick={() => selectInsurance(slug)}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={() => setActive(false)}
        style={{ rotateX, rotateY }}
        className="group relative flex h-full min-h-[212px] touch-manipulation flex-col overflow-hidden rounded-2xl border border-stone bg-white px-4 pt-4 pb-4 text-ink transition-[background-color,border-color,color,box-shadow] duration-300 ease-out-quart will-change-transform select-none data-[active=true]:border-brand data-[active=true]:bg-brand data-[active=true]:text-white data-[active=true]:shadow-[0_24px_24px_rgba(166,28,36,0.28)] sm:min-h-[268px] sm:rounded-3xl sm:px-7 sm:pt-7 sm:pb-[26px]"
      >
        <m.span
          aria-hidden="true"
          style={{ backgroundImage: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out-quart group-data-[active=true]:opacity-100"
        />
        <div className="relative flex items-start justify-between">
          <div className="flex size-11 items-center justify-center rounded-[14px] bg-blush text-brand transition-[background-color,color] duration-300 ease-out-quart group-data-[active=true]:bg-white/16 group-data-[active=true]:text-white sm:size-[60px] sm:rounded-[18px]">
            <InsuranceIcon name={icon} className="insurance-icon size-6 sm:size-[30px]" />
          </div>
          <div className="flex size-8 items-center justify-center rounded-full border border-stone text-ink transition-[background-color,border-color,color] duration-300 ease-out-quart group-data-[active=true]:border-white group-data-[active=true]:bg-white group-data-[active=true]:text-brand sm:size-10">
            <Icon
              name="arrow"
              className="size-[18px] -rotate-45 transition-transform duration-500 ease-out-expo group-data-[active=true]:rotate-0"
            />
          </div>
        </div>
        <div className="relative mt-auto">
          <h3 className="text-lg font-bold tracking-[-0.02em] sm:text-2xl">{name}</h3>
          <p className="mt-1.5 text-[13px] leading-[1.45] text-graphite transition-colors duration-300 ease-out-quart group-data-[active=true]:text-white/90 sm:mt-2 sm:text-[15px] sm:leading-normal">
            {description}
          </p>
        </div>
      </m.a>
    </li>
  )
}
