import { describe, expect, it } from 'vitest'

import { en } from '@/i18n/en'
import { cursorLabelFor, cursorModeFor } from '@/lib/cursor'

const dragSelector = '[data-cursor="drag"]'
const labelSelector = '[data-cursor-label]'
const pressableSelector = 'button, [role="button"], summary, select, label[for]'

function element(attributes: Record<string, string> = {}, textContent = '') {
  return { getAttribute: (name: string) => attributes[name] ?? null, textContent }
}

function targetWith(matches: Record<string, ReturnType<typeof element>>) {
  return {
    closest: (selector: string) =>
      matches[selector] ??
      Object.entries(matches).find(([key]) => selector.split(', ').includes(key))?.[1] ??
      null,
  }
}

describe('cursorModeFor', () => {
  it('is default without a target', () => {
    expect(cursorModeFor(null)).toBe('default')
  })

  it('is default over plain content', () => {
    expect(cursorModeFor(targetWith({}))).toBe('default')
  })

  it('is link over interactive elements', () => {
    expect(cursorModeFor(targetWith({ button: element() }))).toBe('link')
  })

  it('is text over editable fields', () => {
    expect(cursorModeFor(targetWith({ textarea: element() }))).toBe('text')
  })

  it('is drag over draggable surfaces', () => {
    expect(cursorModeFor(targetWith({ [dragSelector]: element() }))).toBe('drag')
  })

  it('prefers drag over text and link', () => {
    expect(
      cursorModeFor(
        targetWith({ [dragSelector]: element(), textarea: element(), button: element() }),
      ),
    ).toBe('drag')
  })

  it('prefers text over link', () => {
    expect(cursorModeFor(targetWith({ textarea: element(), button: element() }))).toBe('text')
  })
})

describe('cursorLabelFor', () => {
  it('is null without a target or over plain content', () => {
    expect(cursorLabelFor(null)).toBeNull()
    expect(cursorLabelFor(targetWith({}))).toBeNull()
  })

  it('uses data-cursor-label in uppercase', () => {
    const target = targetWith({ [labelSelector]: element({ 'data-cursor-label': 'abrir' }) })

    expect(cursorLabelFor(target)).toBe('ABRIR')
  })

  it('says ARRASTE over draggable surfaces', () => {
    expect(cursorLabelFor(targetWith({ [dragSelector]: element() }))).toBe('ARRASTE')
  })

  it('says COTAR for contact anchors and quote texts', () => {
    expect(cursorLabelFor(targetWith({ a: element({ href: '#contato' }) }))).toBe('COTAR')
    expect(cursorLabelFor(targetWith({ a: element({ href: '/x' }, 'Fazer cotação') }))).toBe(
      'COTAR',
    )
  })

  it('says CONVERSAR for WhatsApp links', () => {
    expect(cursorLabelFor(targetWith({ a: element({ href: 'https://wa.me/5511' }) }))).toBe(
      'CONVERSAR',
    )
  })

  it('says LIGAR for phone links', () => {
    expect(cursorLabelFor(targetWith({ a: element({ href: 'tel:+5511' }) }))).toBe('LIGAR')
  })

  it('says VER for other links', () => {
    expect(cursorLabelFor(targetWith({ a: element({ href: '/sobre' }, 'Sobre') }))).toBe('VER')
  })

  it('says CLICAR for buttons', () => {
    expect(cursorLabelFor(targetWith({ [pressableSelector]: element() }))).toBe('CLICAR')
  })

  it('uses the labels it receives', () => {
    expect(cursorLabelFor(targetWith({ [dragSelector]: element() }), en.cursor)).toBe('DRAG')
    expect(
      cursorLabelFor(targetWith({ a: element({ href: '/x' }, 'Get a quote') }), en.cursor),
    ).toBe('QUOTE')
    expect(cursorLabelFor(targetWith({ [pressableSelector]: element() }), en.cursor)).toBe('CLICK')
  })
})
