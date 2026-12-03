import { describe, expect, it } from 'vitest'

import { contact } from '@/data/contact'
import { buildInsuranceAgencyJsonLd, serializeJsonLd } from '@/lib/structured-data'

const siteUrl = 'https://lovatto.plovatto.dev/'

describe('buildInsuranceAgencyJsonLd', () => {
  const data = buildInsuranceAgencyJsonLd(contact, siteUrl)

  it('describes the business as an insurance agency', () => {
    expect(data['@context']).toBe('https://schema.org')
    expect(data['@type']).toBe('InsuranceAgency')
    expect(data.name).toBe('Lovatto Corretora de Seguros')
    expect(data.url).toBe(siteUrl)
  })

  it('formats the phone in international notation and keeps the email', () => {
    expect(data.telephone).toBe('+5554981004100')
    expect(data.email).toBe('simone@lovattocorretora.com.br')
  })

  it('builds the postal address', () => {
    expect(data.address).toEqual({
      '@type': 'PostalAddress',
      streetAddress: 'R. Sete de Setembro, 465',
      addressLocality: 'Canela',
      addressRegion: 'RS',
      postalCode: '95680-264',
      addressCountry: 'BR',
    })
  })

  it('includes the founding year, the tax id and the served areas', () => {
    expect(data.foundingDate).toBe('2015')
    expect(data.taxID).toBe('22.606.435/0001-17')
    expect(data.areaServed.map((area) => area.name)).toEqual(['Canela', 'Serra Gaúcha'])
  })

  it('lists both opening periods from Monday to Friday', () => {
    expect(data.openingHoursSpecification).toHaveLength(2)
    expect(data.openingHoursSpecification.map(({ opens, closes }) => [opens, closes])).toEqual([
      ['08:15', '11:45'],
      ['13:30', '18:00'],
    ])

    for (const specification of data.openingHoursSpecification) {
      expect(specification.dayOfWeek).toEqual([
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
      ])
    }
  })
})

describe('serializeJsonLd', () => {
  it('produces JSON that parses back to the same data', () => {
    const data = buildInsuranceAgencyJsonLd(contact, siteUrl)

    expect(JSON.parse(serializeJsonLd(data))).toEqual(data)
  })

  it('escapes angle brackets so the script tag cannot be closed early', () => {
    const serialized = serializeJsonLd({ name: '</script><b>' })

    expect(serialized).not.toContain('<')
    expect(JSON.parse(serialized)).toEqual({ name: '</script><b>' })
  })
})
