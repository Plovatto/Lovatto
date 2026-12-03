export type ButtonVariant = 'primary' | 'dark' | 'outline' | 'white' | 'glass'

const base =
  'group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full py-[17px] pr-[26px] pl-7 text-base font-semibold tracking-[-0.005em] whitespace-nowrap transition-[transform,background-color,color,box-shadow] duration-300 ease-out-quart select-none active:scale-[0.97] motion-reduce:active:scale-100'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white hover:bg-brand-deep hover:shadow-[0_10px_12px_rgba(214,41,46,0.28)]',
  dark: 'bg-ink text-white hover:bg-brand hover:shadow-[0_10px_12px_rgba(214,41,46,0.28)]',
  outline: 'text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)] hover:bg-ink hover:text-white',
  white: 'bg-white text-ink hover:bg-blush hover:text-brand-deep',
  glass:
    'bg-white/8 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)] backdrop-blur-md hover:bg-white/16',
}

export function buttonClasses(variant: ButtonVariant): string {
  return `${base} ${variants[variant]}`
}

export const buttonArrowClasses =
  'size-[18px] shrink-0 transition-transform duration-300 ease-out-quart group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0'
