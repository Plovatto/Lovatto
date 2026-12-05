export type CursorMode = 'default' | 'link' | 'text' | 'drag'

export interface LabelElement {
  getAttribute(name: string): string | null
  textContent?: string | null
}

export interface ClosestTarget {
  closest(selector: string): LabelElement | null
}

const dragSelector = '[data-cursor="drag"]'
const labelSelector = '[data-cursor-label]'
const anchorSelector = 'a'
const pressableSelector = 'button, [role="button"], summary, select, label[for]'

const textSelector = [
  'textarea',
  '[contenteditable=""]',
  '[contenteditable="true"]',
  'input:not([type="button"],[type="submit"],[type="reset"],[type="checkbox"],[type="radio"],[type="range"],[type="file"],[type="color"],[type="image"])',
].join(', ')

const linkSelector = [anchorSelector, pressableSelector, '[data-cursor="link"]'].join(', ')

export function cursorModeFor(target: ClosestTarget | null): CursorMode {
  if (!target) {
    return 'default'
  }

  if (target.closest(dragSelector)) {
    return 'drag'
  }

  if (target.closest(textSelector)) {
    return 'text'
  }

  if (target.closest(linkSelector)) {
    return 'link'
  }

  return 'default'
}

function anchorLabel(anchor: LabelElement): string {
  const href = (anchor.getAttribute('href') ?? '').toLowerCase()
  const text = (anchor.textContent ?? '').toLowerCase()

  if (href.startsWith('tel:')) {
    return 'LIGAR'
  }

  if (href.includes('wa.me') || href.includes('whatsapp')) {
    return 'CONVERSAR'
  }

  if (href.includes('#contato') || text.includes('cot')) {
    return 'COTAR'
  }

  return 'VER'
}

export function cursorLabelFor(target: ClosestTarget | null): string | null {
  if (!target) {
    return null
  }

  const custom = target.closest(labelSelector)?.getAttribute('data-cursor-label')

  if (custom) {
    return custom.toUpperCase()
  }

  if (target.closest(dragSelector)) {
    return 'ARRASTE'
  }

  const anchor = target.closest(anchorSelector)

  if (anchor) {
    return anchorLabel(anchor)
  }

  if (target.closest(pressableSelector) || target.closest('[data-cursor="link"]')) {
    return 'CLICAR'
  }

  return null
}
