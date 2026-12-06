export interface NavLink {
  label: string
  href: `#${string}`
}

export interface SectionLink extends NavLink {
  clause: string
}

export const navLinks: readonly SectionLink[] = [
  { label: 'Seguros', href: '#seguros', clause: '01' },
  { label: 'Como funciona', href: '#como-funciona', clause: '02' },
  { label: 'Por que a Lovatto', href: '#por-que', clause: '03' },
  { label: 'Contato', href: '#contato', clause: '05' },
]

const unlinkedClauses: Readonly<Partial<Record<string, string>>> = { duvidas: '04' }

export function sectionId(link: NavLink): string {
  return link.href.slice(1)
}

export function clauseOf(id: string): string {
  return navLinks.find((link) => sectionId(link) === id)?.clause ?? unlinkedClauses[id] ?? ''
}

export function withUnlinkedSections(
  links: readonly SectionLink[],
  labels: Readonly<Partial<Record<string, string>>>,
): SectionLink[] {
  const unlinked = Object.entries(unlinkedClauses).flatMap(([id, clause]) => {
    const label = labels[id]

    return clause && label ? [{ label, href: `#${id}` as const, clause }] : []
  })

  return [...links, ...unlinked].sort((a, b) => a.clause.localeCompare(b.clause))
}

export const navCta: NavLink = { label: 'Cotação grátis', href: '#contato' }
