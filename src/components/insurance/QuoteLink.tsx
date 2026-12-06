import { type ButtonSize, buttonArrowClasses, buttonClasses } from '@/components/button-styles'
import { Icon } from '@/components/icons/Icon'
import type { Insurance } from '@/data/insurances'
import { useUi } from '@/i18n/CopyProvider'
import { formatCopy } from '@/i18n/format'
import { selectInsurance } from '@/lib/insurance-selection'

interface QuoteLinkProps {
  insurance: Insurance
  size?: ButtonSize
  className?: string
}

export function QuoteLink({ insurance, size = 'md', className = '' }: QuoteLinkProps) {
  const ui = useUi()

  return (
    <a
      href="#contato"
      onClick={() => selectInsurance(insurance.slug)}
      className={`${buttonClasses('primary', size)} ${className}`}
    >
      {formatCopy(ui.insuranceLines.quoteLink, { name: insurance.name })}
      <Icon name="arrow" className={buttonArrowClasses} />
    </a>
  )
}
