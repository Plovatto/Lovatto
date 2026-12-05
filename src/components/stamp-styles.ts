export type StampSize = 'md' | 'sm'

const base =
  'relative flex items-center gap-1.5 border-current leading-none font-extrabold tracking-[0.16em] whitespace-nowrap uppercase opacity-90 outline-1 outline-current'

const sizes: Record<StampSize, string> = {
  md: 'rounded-[10px] border-[3px] px-3 py-2 text-[19px] -outline-offset-[7px]',
  sm: 'rounded-[7px] border-2 px-2 py-1.5 text-[11px] -outline-offset-[5px]',
}

export const stampIconClasses: Record<StampSize, string> = {
  md: 'size-5 shrink-0',
  sm: 'size-3 shrink-0',
}

export function stampClasses(size: StampSize = 'md'): string {
  return `${base} ${sizes[size]}`
}

export const stampSpring = { type: 'spring', stiffness: 560, damping: 22 } as const
