import { contact } from '@/data/contact'
import { type FaqItem, faqItems } from '@/data/faq'
import { insurances } from '@/data/insurances'
import { navCta, navLinks } from '@/data/navigation'
import { quizLines } from '@/data/quiz'
import { quoteExtraFields } from '@/data/quote-fields'
import { type Review, reviews } from '@/data/reviews'
import { steps } from '@/data/steps'
import type { ClientCopy, ClientDataKey, IslandCopy, UiSection } from '@/i18n/CopyProvider'
import { en } from '@/i18n/en'
import { enContent } from '@/i18n/en-content'
import { enQuiz } from '@/i18n/en-quiz'
import {
  type Locale,
  type LocaleSettings,
  defaultLocale,
  localeFromPath,
  localeSettings,
} from '@/i18n/locales'
import {
  localizeFaq,
  localizeInsurances,
  localizeNavLinks,
  localizeQuizLines,
  localizeQuoteFields,
  localizeReviews,
  localizeSteps,
} from '@/i18n/localize'
import { pt } from '@/i18n/pt'

export interface PageCopy extends ClientCopy {
  settings: LocaleSettings
  faq: readonly FaqItem[]
  reviews: readonly Review[]
  reviewNote: string | undefined
}

const ptCopy: PageCopy = {
  locale: 'pt',
  settings: localeSettings.pt,
  ui: pt,
  insurances,
  quizLines,
  quoteFields: quoteExtraFields,
  steps,
  navLinks,
  navCta,
  hours: contact.hours.display,
  whatsappMessage: contact.whatsapp.defaultMessage,
  claimsLabel: contact.claims.label,
  faq: faqItems,
  reviews,
  reviewNote: undefined,
}

const enCopy: PageCopy = {
  locale: 'en',
  settings: localeSettings.en,
  ui: en,
  insurances: localizeInsurances(insurances, enContent.insurances),
  quizLines: localizeQuizLines(quizLines, enQuiz),
  quoteFields: localizeQuoteFields(quoteExtraFields, enContent.quoteFields),
  steps: localizeSteps(steps, enContent.steps),
  navLinks: localizeNavLinks(navLinks, enContent.navigation.links),
  navCta: { ...navCta, label: enContent.navigation.cta },
  hours: enContent.contact.hours,
  whatsappMessage: enContent.contact.whatsappMessage,
  claimsLabel: enContent.contact.claimsLabel,
  faq: localizeFaq(faqItems, enContent.faq),
  reviews: localizeReviews(reviews, enContent.reviews.texts),
  reviewNote: enContent.reviews.translatedNote,
}

const pageCopies: Readonly<Record<Locale, PageCopy>> = { pt: ptCopy, en: enCopy }

export function copyFor(url: URL): PageCopy {
  return pageCopies[localeFromPath(url.pathname)]
}

function pick<T, K extends keyof T>(source: T, keys: readonly K[]): Pick<T, K> {
  return Object.fromEntries(keys.map((key) => [key, source[key]])) as Pick<T, K>
}

export function islandProps(
  page: PageCopy,
  sections: readonly UiSection[],
  keys: readonly ClientDataKey[] = [],
): { copy?: IslandCopy } {
  if (page.locale === defaultLocale) {
    return {}
  }

  return { copy: { locale: page.locale, ui: pick(page.ui, sections), ...pick(page, keys) } }
}
