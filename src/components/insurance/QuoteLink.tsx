import { type ButtonSize, buttonArrowClasses, buttonClasses } from '@/components/button-styles'
import { Icon } from '@/components/icons/Icon'
import type { Insurance } from '@/data/insurances'
import { selectInsurance } from '@/lib/insurance-selection'

interface QuoteLinkProps {
  insurance: Insurance
  size?: ButtonSize
  className?: string
}

export function QuoteLink({ insurance, size = 'md', className = '' }: QuoteLinkProps) {
  return (
    <a
      href="#contato"
      onClick={() => selectInsurance(insurance.slug)}
      className={`${buttonClasses('primary', size)} ${className}`}
    >
      Cotar seguro {insurance.name}
      <Icon name="arrow" className={buttonArrowClasses} />
    </a>
  )
}
