import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  insuranceFromLocation,
  insuranceSelectionHref,
  lastInsuranceSelection,
  resolveInsuranceSelection,
  resolveInsuranceSlug,
  selectInsurance,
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

describe('resolveInsuranceSelection', () => {
  it('accepts a bare slug', () => {
    expect(resolveInsuranceSelection('auto')).toEqual({ slug: 'auto' })
  })

  it('accepts a slug with a message', () => {
    expect(resolveInsuranceSelection({ slug: 'vida', message: 'Olá' })).toEqual({
      slug: 'vida',
      message: 'Olá',
    })
  })

  it('drops a message that is not text', () => {
    expect(resolveInsuranceSelection({ slug: 'moto', message: 42 })).toEqual({ slug: 'moto' })
  })

  it('keeps only the text values of the extra answers', () => {
    expect(
      resolveInsuranceSelection({ slug: 'auto', extras: { use: 'Trabalho', young: 1 } }),
    ).toEqual({ slug: 'auto', extras: { use: 'Trabalho' } })
  })

  it('drops extra answers that are empty or malformed', () => {
    expect(resolveInsuranceSelection({ slug: 'auto', extras: { young: 1 } })).toEqual({
      slug: 'auto',
    })
    expect(resolveInsuranceSelection({ slug: 'auto', extras: 'Trabalho' })).toEqual({
      slug: 'auto',
    })
  })

  it('rejects unknown slugs and malformed details', () => {
    expect(resolveInsuranceSelection({ slug: 'barco', message: 'Olá' })).toBeUndefined()
    expect(resolveInsuranceSelection({ message: 'Olá' })).toBeUndefined()
    expect(resolveInsuranceSelection('barco')).toBeUndefined()
    expect(resolveInsuranceSelection(null)).toBeUndefined()
  })
})

describe('selectInsurance', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('updates the url, announces and remembers the selection with its details', () => {
    const replaceState = vi.fn()
    const dispatchEvent = vi.fn()

    vi.stubGlobal('history', { state: null, replaceState })
    vi.stubGlobal('window', { location: { pathname: '/', search: '' }, dispatchEvent })

    selectInsurance('vida', { message: 'Olá', extras: { age: '31 a 45' } })

    expect(replaceState).toHaveBeenCalledWith(null, '', '/?seguro=vida')
    expect(dispatchEvent).toHaveBeenCalledOnce()
    expect(lastInsuranceSelection()).toEqual({
      slug: 'vida',
      message: 'Olá',
      extras: { age: '31 a 45' },
    })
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
