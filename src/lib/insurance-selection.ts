import { isInsuranceSlug } from '@/lib/quote-form'

export const insuranceSelectEvent = 'lovatto:select-insurance'
export const insuranceQueryParam = 'seguro'

interface LocationParts {
  pathname: string
  search: string
}

export function insuranceSelectionHref(location: LocationParts, slug: string): string {
  const params = new URLSearchParams(location.search)
  params.set(insuranceQueryParam, slug)

  return `${location.pathname}?${params.toString()}`
}

export function selectInsurance(slug: string): void {
  history.replaceState(history.state, '', insuranceSelectionHref(window.location, slug))
  window.dispatchEvent(new CustomEvent<string>(insuranceSelectEvent, { detail: slug }))
}

export function resolveInsuranceSlug(candidate: unknown): string | undefined {
  return typeof candidate === 'string' && isInsuranceSlug(candidate) ? candidate : undefined
}

export function insuranceFromLocation(search: string, hash: string): string | undefined {
  const fromSearch = new URLSearchParams(search).get(insuranceQueryParam)
  const queryStart = hash.indexOf('?')
  const fromHash =
    queryStart === -1
      ? null
      : new URLSearchParams(hash.slice(queryStart + 1)).get(insuranceQueryParam)

  return resolveInsuranceSlug(fromSearch) ?? resolveInsuranceSlug(fromHash)
}
