export const locales = ['pt', 'en'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'pt'

export interface LocaleSettings {
  htmlLang: string
  hreflang: string
  ogLocale: string
  homePath: string
}

export const localeSettings: Readonly<Record<Locale, LocaleSettings>> = {
  pt: { htmlLang: 'pt-BR', hreflang: 'pt-BR', ogLocale: 'pt_BR', homePath: '/' },
  en: { htmlLang: 'en', hreflang: 'en', ogLocale: 'en_US', homePath: '/en/' },
}

export function localeFromPath(pathname: string): Locale {
  const [segment] = pathname.split('/').filter(Boolean)

  return segment === 'en' ? 'en' : defaultLocale
}

export interface AlternateLink {
  hreflang: string
  href: string
}

export function alternateLinks(site: URL | string): AlternateLink[] {
  const links = locales.map((locale) => ({
    hreflang: localeSettings[locale].hreflang,
    href: new URL(localeSettings[locale].homePath, site).href,
  }))

  return [
    ...links,
    { hreflang: 'x-default', href: new URL(localeSettings[defaultLocale].homePath, site).href },
  ]
}
