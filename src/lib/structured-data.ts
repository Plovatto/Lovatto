import type { Contact } from '@/data/contact'

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export function buildInsuranceAgencyJsonLd(contact: Contact, siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'InsuranceAgency',
    name: contact.companyName,
    url: siteUrl,
    telephone: `+${contact.whatsapp.phone}`,
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.state,
      postalCode: contact.address.postalCode,
      addressCountry: 'BR',
    },
    foundingDate: String(contact.foundedYear),
    taxID: contact.cnpj,
    areaServed: [
      { '@type': 'City', name: contact.address.city },
      { '@type': 'AdministrativeArea', name: 'Serra Gaúcha' },
    ],
    openingHoursSpecification: contact.hours.periods.map((period) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: weekdays,
      opens: period.opens,
      closes: period.closes,
    })),
  }
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
