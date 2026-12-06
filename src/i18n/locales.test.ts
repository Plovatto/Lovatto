import { describe, expect, it } from 'vitest'

import { alternateLinks, localeFromPath, localeSettings } from '@/i18n/locales'

describe('localeFromPath', () => {
  it('reads English only from the /en path', () => {
    expect(localeFromPath('/en')).toBe('en')
    expect(localeFromPath('/en/')).toBe('en')
  })

  it('falls back to Portuguese for every other path', () => {
    expect(localeFromPath('/')).toBe('pt')
    expect(localeFromPath('/english')).toBe('pt')
    expect(localeFromPath('/pt/en')).toBe('pt')
  })
})

describe('alternateLinks', () => {
  it('lists every locale and the Portuguese default', () => {
    expect(alternateLinks('https://lovatto.plovatto.dev')).toEqual([
      { hreflang: 'pt-BR', href: 'https://lovatto.plovatto.dev/' },
      { hreflang: 'en', href: 'https://lovatto.plovatto.dev/en/' },
      { hreflang: 'x-default', href: 'https://lovatto.plovatto.dev/' },
    ])
  })
})

describe('localeSettings', () => {
  it('keeps the Portuguese page at the root', () => {
    expect(localeSettings.pt.homePath).toBe('/')
    expect(localeSettings.pt.htmlLang).toBe('pt-BR')
    expect(localeSettings.en.homePath).toBe('/en/')
  })
})
