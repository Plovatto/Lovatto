import { buttonClasses } from '@/components/button-styles'

export const controlClasses =
  'min-h-[3.25rem] w-full rounded-none border-0 border-b border-ink/15 bg-transparent px-0 pt-[1.375rem] pb-2 text-[15px] leading-6 text-ink outline-none transition-[border-color] duration-200 ease-out-quart placeholder:text-graphite/45 hover:border-ink/40 focus:border-ink/40 aria-invalid:border-brand'

export const perforatedTopClasses =
  '[mask-image:radial-gradient(circle_at_50%_0,transparent_4px,#000_4.5px)] [mask-position:center_top] [mask-repeat:repeat-x] [mask-size:14px_100%]'

export const labelBaseClasses =
  'pointer-events-none absolute top-1 left-0 font-mono text-[10px] leading-4 tracking-[0.16em] text-graphite uppercase transition-colors duration-200 ease-out-quart'

export const peerLabelClasses = `${labelBaseClasses} peer-focus:text-accent peer-aria-invalid:text-accent`

export const focusLineClasses =
  'pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand transition-[scale] duration-300 ease-out-quart motion-reduce:transition-none'

export const peerFocusLineClasses = `${focusLineClasses} scale-x-0 peer-focus:scale-x-100 peer-aria-invalid:scale-x-100`

export const selectionSpring = { type: 'spring', stiffness: 420, damping: 36 } as const

export const microLabelClasses = 'font-mono text-[10px] tracking-[0.16em] text-graphite uppercase'

export const primaryActionClasses = `${buttonClasses('primary', 'sm')} active:shadow-[inset_0_3px_0_rgba(23,20,26,0.22)]`

export const quietActionClasses =
  'group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-1 text-sm font-semibold text-graphite transition-colors duration-200 ease-out-quart hover:text-ink disabled:cursor-not-allowed disabled:opacity-50'

export const actionRowClasses = 'flex flex-wrap-reverse items-center gap-x-4 gap-y-3'

export const primaryPlacementClasses = 'ml-auto max-sm:grow'
