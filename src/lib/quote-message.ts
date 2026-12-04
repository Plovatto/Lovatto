import { contact } from '@/data/contact'
import { insurances } from '@/data/insurances'
import type { QuoteValues } from '@/lib/quote-form'
import { whatsappUrl } from '@/lib/whatsapp'

export function buildQuoteMessage(values: QuoteValues): string {
  const insurance = insurances.find((item) => item.slug === values.insurance)
  const message = values.message.trim()

  const lines = [
    `Olá, ${contact.brokerFirstName}! Vim pelo site e quero fazer uma cotação.`,
    '',
    `Nome: ${values.name.trim()}`,
    `WhatsApp: ${values.phone.trim()}`,
    `Seguro: ${insurance?.name ?? values.insurance}`,
  ]

  if (message) {
    lines.push(`Mensagem: ${message}`)
  }

  return lines.join('\n')
}

export function quoteWhatsappUrl(values: QuoteValues): string {
  return whatsappUrl(contact.whatsapp.phone, buildQuoteMessage(values))
}
