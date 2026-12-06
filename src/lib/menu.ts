const menuEvent = 'lovatto:menu'

export function isMenuOpen(): boolean {
  return document.documentElement.dataset.menu === 'open'
}

export function announceMenu(open: boolean): void {
  const root = document.documentElement

  if (open) {
    root.dataset.menu = 'open'
  } else {
    delete root.dataset.menu
  }

  window.dispatchEvent(new Event(menuEvent))
}

export function subscribeMenu(listener: () => void): () => void {
  window.addEventListener(menuEvent, listener)

  return () => window.removeEventListener(menuEvent, listener)
}
