import type { CSSProperties } from 'react'

export type CssVariableName = `--${string}`

export function cssVariable(name: CssVariableName, value: string | number): CSSProperties {
  return { [name]: value } as CSSProperties
}
