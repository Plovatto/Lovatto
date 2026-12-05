export type ButtonVariant = 'primary' | 'dark' | 'outline' | 'white'

export type ButtonSize = 'md' | 'sm'

const base =
  'group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-semibold tracking-[-0.005em] whitespace-nowrap transition-[transform,background-color,color,box-shadow] duration-300 ease-out-quart select-none active:scale-[0.97] motion-reduce:active:scale-100'

const sizes: Record<ButtonSize, string> = {
  md: 'py-[17px] pr-[26px] pl-7 text-base',
  sm: 'py-3 pr-[18px] pl-5 text-sm',
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white hover:bg-brand-deep hover:shadow-[0_10px_12px_rgba(214,41,46,0.28)]',
  dark: 'bg-night text-white hover:bg-brand hover:shadow-[0_10px_12px_rgba(214,41,46,0.28)]',
  outline: 'text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)] hover:bg-ink hover:text-cream',
  white: 'bg-white text-night hover:bg-on-brand hover:text-brand-deep',
}

export function buttonClasses(variant: ButtonVariant, size: ButtonSize = 'md'): string {
  return `${base} ${sizes[size]} ${variants[variant]}`
}

export const buttonArrowClasses =
  'size-[18px] shrink-0 transition-transform duration-300 ease-out-quart group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0'
