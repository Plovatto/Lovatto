import { describe, expect, it } from 'vitest'

import { insuranceSelectionHref } from '@/lib/insurance-selection'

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
