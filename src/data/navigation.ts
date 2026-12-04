export interface NavLink {
  label: string
  href: `#${string}`
}

export const navLinks: readonly NavLink[] = [
  { label: 'Seguros', href: '#seguros' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Por que a Lovatto', href: '#por-que' },
  { label: 'Contato', href: '#contato' },
]

export function sectionId(link: NavLink): string {
  return link.href.slice(1)
}

export const navCta: NavLink = { label: 'Cotação grátis', href: '#contato' }
