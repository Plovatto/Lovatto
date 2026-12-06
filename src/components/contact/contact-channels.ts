import type { IconName } from '@/components/icons/icons'
import { contact } from '@/data/contact'
import type { Dictionary } from '@/i18n/dictionary'
import { whatsappUrl } from '@/lib/whatsapp'

export interface ContactChannel {
  icon: IconName
  label: string
  value: string
  href?: string
  external?: boolean
}

export const channelCardHeaderClasses =
  'flex items-center justify-between gap-4 border-b border-stone px-5 py-3 font-mono text-[11px] tracking-[0.14em] text-graphite uppercase'

export function contactLinkChannels(
  labels: Dictionary['contact'],
  whatsappMessage: string,
): ContactChannel[] {
  return [
    {
      icon: 'whatsapp',
      label: labels.whatsapp,
      value: contact.whatsapp.display,
      href: whatsappUrl(contact.whatsapp.phone, whatsappMessage),
      external: true,
    },
    {
      icon: 'mail',
      label: labels.email,
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: 'mapPin',
      label: labels.address,
      value: `${contact.address.street} · ${contact.address.district} · ${contact.address.city}/${contact.address.state}`,
      href: contact.address.directionsUrl,
      external: true,
    },
  ]
}
