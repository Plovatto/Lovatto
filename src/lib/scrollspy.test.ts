import { describe, expect, it } from 'vitest'

import { resolveActiveSection } from '@/lib/scrollspy'

describe('resolveActiveSection', () => {
  it('activates the section that crosses the reading line', () => {
    expect(resolveActiveSection(null, [{ id: 'seguros', isIntersecting: true, top: 100 }])).toBe(
      'seguros',
    )
  })

  it('keeps the current section when another one leaves', () => {
    expect(
      resolveActiveSection('contato', [{ id: 'seguros', isIntersecting: false, top: -900 }]),
    ).toBe('contato')
  })

  it('clears the section when scrolling back above it', () => {
    expect(
      resolveActiveSection('seguros', [{ id: 'seguros', isIntersecting: false, top: 600 }]),
    ).toBeNull()
  })

  it('does not clear the section when it leaves through the top', () => {
    expect(
      resolveActiveSection('seguros', [{ id: 'seguros', isIntersecting: false, top: -800 }]),
    ).toBe('seguros')
  })

  it('prefers the entering section over the leaving one in the same batch', () => {
    expect(
      resolveActiveSection('contato', [
        { id: 'por-que', isIntersecting: true, top: 120 },
        { id: 'contato', isIntersecting: false, top: 700 },
      ]),
    ).toBe('por-que')
  })
})
