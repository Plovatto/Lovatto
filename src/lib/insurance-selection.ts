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

export interface InsuranceSelection {
  slug: string
  message?: string
  extras?: Readonly<Record<string, string>>
}

export type InsuranceSelectionDetails = Omit<InsuranceSelection, 'slug'>

let lastSelection: InsuranceSelection | undefined

export function lastInsuranceSelection(): InsuranceSelection | undefined {
  return lastSelection
}

export function selectInsurance(slug: string, details: InsuranceSelectionDetails = {}): void {
  const detail: InsuranceSelection = { slug, ...details }

  lastSelection = detail
  history.replaceState(history.state, '', insuranceSelectionHref(window.location, slug))
  window.dispatchEvent(new CustomEvent<InsuranceSelection>(insuranceSelectEvent, { detail }))
}

export function resolveInsuranceSlug(candidate: unknown): string | undefined {
  return typeof candidate === 'string' && isInsuranceSlug(candidate) ? candidate : undefined
}

function resolveExtras(candidate: unknown): Record<string, string> | undefined {
  if (typeof candidate !== 'object' || candidate === null) {
    return undefined
  }

  const entries = Object.entries(candidate).filter(
    (entry): entry is [string, string] => typeof entry[1] === 'string',
  )

  return entries.length > 0 ? Object.fromEntries(entries) : undefined
}

export function resolveInsuranceSelection(candidate: unknown): InsuranceSelection | undefined {
  if (typeof candidate !== 'object' || candidate === null) {
    const slug = resolveInsuranceSlug(candidate)

    return slug ? { slug } : undefined
  }

  const slug = resolveInsuranceSlug('slug' in candidate ? candidate.slug : undefined)
  const message = 'message' in candidate ? candidate.message : undefined
  const extras = resolveExtras('extras' in candidate ? candidate.extras : undefined)

  if (!slug) {
    return undefined
  }

  return {
    slug,
    ...(typeof message === 'string' ? { message } : {}),
    ...(extras ? { extras } : {}),
  }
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
