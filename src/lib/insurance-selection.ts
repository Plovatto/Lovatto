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
