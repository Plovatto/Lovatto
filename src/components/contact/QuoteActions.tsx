import { buttonArrowClasses } from '@/components/button-styles'
import {
  microLabelClasses,
  primaryActionClasses,
  primaryPlacementClasses,
  quietActionClasses,
} from '@/components/contact/field-styles'
import { Icon } from '@/components/icons/Icon'

export function ContinueButton() {
  return (
    <button type="submit" className={`${primaryActionClasses} ${primaryPlacementClasses}`}>
      Continuar
      <Icon name="arrow" className={buttonArrowClasses} />
    </button>
  )
}

interface BackButtonProps {
  onClick: () => void
  disabled?: boolean
}

export function BackButton({ onClick, disabled = false }: BackButtonProps) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={quietActionClasses}>
      <Icon
        name="arrow"
        className="size-4 shrink-0 rotate-180 transition-transform duration-300 ease-out-quart group-hover:-translate-x-1 group-disabled:translate-x-0 motion-reduce:group-hover:translate-x-0"
      />
      Voltar
    </button>
  )
}

export function SheetCounter({ index, total }: { index: number; total: number }) {
  return (
    <span aria-hidden="true" className={`${microLabelClasses} tabular-nums`}>
      Folha {index + 1}/{total}
    </span>
  )
}
