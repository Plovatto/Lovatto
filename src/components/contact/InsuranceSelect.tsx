import { useMemo } from 'react'

import { SelectField, type SelectFieldProps } from '@/components/contact/SelectField'
import { insurances as defaultInsurances } from '@/data/insurances'
import { useCopyValue } from '@/i18n/CopyProvider'

export function InsuranceSelect(props: Omit<SelectFieldProps, 'options'>) {
  const insurances = useCopyValue('insurances', defaultInsurances)
  const options = useMemo(
    () =>
      insurances.map((insurance) => ({
        value: insurance.slug,
        label: insurance.name,
        icon: insurance.icon,
      })),
    [insurances],
  )

  return <SelectField {...props} options={options} />
}
