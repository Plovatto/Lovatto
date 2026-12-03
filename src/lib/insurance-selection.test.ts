import { describe, expect, it } from 'vitest'

import {
  insuranceFromLocation,
  insuranceSelectionHref,
  resolveInsuranceSlug,
} from '@/lib/insurance-selection'

describe('insuranceSelectionHref', () => {
  it('adds the selected insurance to a clean url', () => {
    expect(insuranceSelectionHref({ pathname: '/', search: '' }, 'auto')).toBe('/?seguro=auto')
  })

  it('replaces a previous selection and keeps other params', () => {
    expect(insuranceSelectionHref({ pathname: '/', search: '?utm=x&seguro=vida' }, 'moto')).toBe(
      '/?utm=x&seguro=moto',
    )
  })
})

describe('resolveInsuranceSlug', () => {
  it('accepts known slugs only', () => {
    expect(resolveInsuranceSlug('vida')).toBe('vida')
    expect(resolveInsuranceSlug('barco')).toBeUndefined()
    expect(resolveInsuranceSlug(42)).toBeUndefined()
    expect(resolveInsuranceSlug(null)).toBeUndefined()
  })
})

describe('insuranceFromLocation', () => {
  it('reads the query string', () => {
    expect(insuranceFromLocation('?seguro=auto', '')).toBe('auto')
  })

  it('reads a query placed after the hash', () => {
    expect(insuranceFromLocation('', '#contato?seguro=residencial')).toBe('residencial')
  })

  it('prefers the query string over the hash', () => {
    expect(insuranceFromLocation('?seguro=moto', '#contato?seguro=vida')).toBe('moto')
  })

  it('ignores unknown values and missing params', () => {
    expect(insuranceFromLocation('?seguro=barco', '#contato')).toBeUndefined()
    expect(insuranceFromLocation('', '')).toBeUndefined()
  })
})
