const MAX_DIGITS = 11
const COUNTRY_CODE = '55'

export function phoneDigits(value: string): string {
  const digits = value.replace(/\D/g, '')

  if (digits.length > MAX_DIGITS && digits.startsWith(COUNTRY_CODE)) {
    return digits.slice(COUNTRY_CODE.length, COUNTRY_CODE.length + MAX_DIGITS)
  }

  return digits.slice(0, MAX_DIGITS)
}

export function maskPhone(value: string): string {
  const digits = phoneDigits(value)

  if (digits.length === 0) {
    return ''
  }

  const area = digits.slice(0, 2)
  const rest = digits.slice(2)

  if (rest.length === 0) {
    return `(${area}`
  }

  const split = digits.length > 10 ? 5 : 4

  if (rest.length <= split) {
    return `(${area}) ${rest}`
  }

  return `(${area}) ${rest.slice(0, split)}-${rest.slice(split)}`
}

export function isValidPhone(value: string): boolean {
  const digits = phoneDigits(value)

  if (digits.length !== 10 && digits.length !== 11) {
    return false
  }

  if (digits.startsWith('0') || digits[1] === '0') {
    return false
  }

  if (digits.length === 10) {
    return /[2-5]/.test(digits[2] ?? '')
  }

  return digits[2] === '9'
}
