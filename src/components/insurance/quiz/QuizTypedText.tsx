import { animate, m, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect } from 'react'

import { typedText } from '@/lib/steps-progress'

const secondsPerCharacter = 0.03
const maxSeconds = 0.8

interface QuizTypedTextProps {
  text: string
}

export function QuizTypedText({ text }: QuizTypedTextProps) {
  const reducedMotion = useReducedMotion()
  const progress = useMotionValue(0)
  const typed = useTransform(progress, (value) => typedText(text, value))

  useEffect(() => {
    if (reducedMotion === true) {
      progress.set(1)
      return undefined
    }

    const controls = animate(progress, 1, {
      duration: Math.min(maxSeconds, text.length * secondsPerCharacter),
      ease: 'linear',
    })

    return () => controls.stop()
  }, [progress, reducedMotion, text])

  return (
    <>
      <m.span aria-hidden="true">{typed}</m.span>
      <span className="sr-only">{text}</span>
    </>
  )
}
