import { buttonArrowClasses } from '@/components/button-styles'
import {
  microLabelClasses,
  primaryActionClasses,
  primaryPlacementClasses,
  quietActionClasses,
} from '@/components/contact/field-styles'
import { Icon } from '@/components/icons/Icon'
import { useUi } from '@/i18n/CopyProvider'
import { formatCopy } from '@/i18n/format'

export function ContinueButton() {
  const ui = useUi()

  return (
    <button type="submit" className={`${primaryActionClasses} ${primaryPlacementClasses}`}>
      {ui.quote.next}
      <Icon name="arrow" className={buttonArrowClasses} />
    </button>
  )
}

interface BackButtonProps {
  onClick: () => void
  disabled?: boolean
}

export function BackButton({ onClick, disabled = false }: BackButtonProps) {
  const ui = useUi()

  return (
    <button type="button" onClick={onClick} disabled={disabled} className={quietActionClasses}>
      <Icon
        name="arrow"
        className="size-4 shrink-0 rotate-180 transition-transform duration-300 ease-out-quart group-hover:-translate-x-1 group-disabled:translate-x-0 motion-reduce:group-hover:translate-x-0"
      />
      {ui.quote.back}
    </button>
  )
}

export function SheetCounter({ index, total }: { index: number; total: number }) {
  const ui = useUi()

  return (
    <span aria-hidden="true" className={`${microLabelClasses} tabular-nums`}>
      {formatCopy(ui.quote.sheetCounter, { position: index + 1, total })}
    </span>
  )
}
