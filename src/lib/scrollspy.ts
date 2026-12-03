export interface SectionVisibility {
  id: string
  isIntersecting: boolean
  top: number
}

export function resolveActiveSection(
  current: string | null,
  entries: readonly SectionVisibility[],
): string | null {
  const leaving = entries.filter((entry) => !entry.isIntersecting)
  const entering = entries.filter((entry) => entry.isIntersecting)

  let active = current

  for (const entry of leaving) {
    if (entry.id === active && entry.top > 0) {
      active = null
    }
  }

  for (const entry of entering) {
    active = entry.id
  }

  return active
}
