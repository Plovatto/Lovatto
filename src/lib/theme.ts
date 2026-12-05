export type Theme = 'light' | 'dark'

export const themeStorageKey = 'theme'

export const themeColors: Record<Theme, string> = {
  light: '#f8f4ef',
  dark: '#141215',
}

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

export const defaultTheme: Theme = 'light'

export function resolveTheme(stored: string | null): Theme {
  return isTheme(stored) ? stored : defaultTheme
}

export function oppositeTheme(theme: Theme): Theme {
  return theme === 'dark' ? 'light' : 'dark'
}

const listeners = new Set<() => void>()

function storeTheme(theme: Theme): void {
  try {
    localStorage.setItem(themeStorageKey, theme)
  } catch {
    return
  }
}

export function getTheme(): Theme {
  return resolveTheme(document.documentElement.dataset.theme ?? null)
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme])
  listeners.forEach((listener) => listener())
}

export function chooseTheme(theme: Theme): void {
  storeTheme(theme)
  applyTheme(theme)
}

export function revealRadius(x: number, y: number, width: number, height: number): number {
  return Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
}
