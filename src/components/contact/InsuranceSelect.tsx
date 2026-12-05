import { SelectField, type SelectFieldProps } from '@/components/contact/SelectField'
import { insurances } from '@/data/insurances'

const insuranceOptions = insurances.map((insurance) => ({
  value: insurance.slug,
  label: insurance.name,
  icon: insurance.icon,
}))

export function InsuranceSelect(props: Omit<SelectFieldProps, 'options'>) {
  return <SelectField {...props} options={insuranceOptions} />
}
