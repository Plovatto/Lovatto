export type CopyValues = Readonly<Record<string, string | number>>

export function formatCopy(template: string, values: CopyValues): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) => {
    const value = values[key]

    return value === undefined ? placeholder : String(value)
  })
}

export interface PluralCopy {
  zero: string
  one: string
  other: string
}

export function pluralCopy(copy: PluralCopy, count: number): string {
  if (count === 0) {
    return copy.zero
  }

  return formatCopy(count === 1 ? copy.one : copy.other, { count })
}
