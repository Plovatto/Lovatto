import { type ReactNode, createContext, useContext, useMemo } from 'react'
import type { Insurance } from '@/data/insurances'
import type { NavLink, SectionLink } from '@/data/navigation'
import type { QuizLine } from '@/data/quiz'
import type { QuoteExtraFieldMap } from '@/data/quote-fields'
import type { Step } from '@/data/steps'
import type { Dictionary } from '@/i18n/dictionary'
import { type Locale, defaultLocale, localeSettings } from '@/i18n/locales'
import { pt } from '@/i18n/pt'

export interface ClientCopy {
  locale: Locale
  ui: Dictionary
  insurances: readonly Insurance[]
  quizLines: readonly QuizLine[]
  quoteFields: QuoteExtraFieldMap
  steps: readonly Step[]
  navLinks: readonly SectionLink[]
  navCta: NavLink
  hours: string
  whatsappMessage: string
  claimsLabel: string
}

export type ClientDataKey = Exclude<keyof ClientCopy, 'locale' | 'ui'>

export type UiSection = keyof Dictionary

export type IslandCopy = Partial<Omit<ClientCopy, 'ui'>> & { ui?: Partial<Dictionary> }

const CopyContext = createContext<Partial<ClientCopy>>({})

interface CopyProviderProps {
  copy: IslandCopy | undefined
  children: ReactNode
}

export function CopyProvider({ copy, children }: CopyProviderProps) {
  const value = useMemo((): Partial<ClientCopy> => {
    if (!copy) {
      return {}
    }

    const { ui, ...data } = copy

    return ui ? { ...data, ui: { ...pt, ...ui } } : data
  }, [copy])

  return <CopyContext.Provider value={value}>{children}</CopyContext.Provider>
}

export function useCopyValue<K extends keyof ClientCopy>(
  key: K,
  fallback: ClientCopy[K],
): ClientCopy[K] {
  return useContext(CopyContext)[key] ?? fallback
}

export function useUi(): Dictionary {
  return useCopyValue('ui', pt)
}

export function useLocale(): Locale {
  return useCopyValue('locale', defaultLocale)
}

export function useLang(): string {
  return localeSettings[useLocale()].htmlLang
}
