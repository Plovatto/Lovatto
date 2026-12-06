import type { pt } from '@/i18n/pt'

export type Widen<T> = T extends string ? string : { readonly [K in keyof T]: Widen<T[K]> }

export type Dictionary = Widen<typeof pt>
