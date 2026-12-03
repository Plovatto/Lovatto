import { m } from 'motion/react'

import { Icon } from '@/components/icons/Icon'

const controlButton =
  'inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/8 text-white ring-1 ring-white/15 transition-[background-color,transform] duration-300 ring-inset ease-out-quart hover:bg-white/16 active:scale-95 motion-reduce:active:scale-100'

interface DeckControlsProps {
  index: number
  total: number
  playing: boolean
  rotating: boolean
  cycleSeconds: number
  slidesId: string
  onPrevious: () => void
  onNext: () => void
  onToggle: () => void
}

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function DeckControls({
  index,
  total,
  playing,
  rotating,
  cycleSeconds,
  slidesId,
  onPrevious,
  onNext,
  onToggle,
}: DeckControlsProps) {
  return (
    <div className="flex items-center justify-center gap-5">
      <div className="flex items-center gap-2">
        <button
          type="button"
          className={controlButton}
          aria-controls={slidesId}
          aria-label="Seguro anterior"
          onClick={onPrevious}
        >
          <Icon name="arrow" className="rotate-180" />
        </button>
        <button
          type="button"
          className={controlButton}
          aria-label={playing ? 'Pausar a troca automática' : 'Iniciar a troca automática'}
          onClick={onToggle}
        >
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <button
          type="button"
          className={controlButton}
          aria-controls={slidesId}
          aria-label="Próximo seguro"
          onClick={onNext}
        >
          <Icon name="arrow" />
        </button>
      </div>
      <div
        aria-hidden="true"
        className="flex items-center gap-3 text-xs font-semibold tabular-nums"
      >
        <span>{pad(index + 1)}</span>
        <span className="relative h-0.5 w-14 overflow-hidden rounded-full bg-white/15">
          <m.span
            key={`${index}-${rotating}`}
            className="absolute inset-0 origin-left rounded-full bg-brand"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: rotating ? 1 : 0 }}
            transition={{ duration: rotating ? cycleSeconds : 0, ease: 'linear' }}
          />
        </span>
        <span className="text-white/50">{pad(total)}</span>
      </div>
    </div>
  )
}
