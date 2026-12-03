import { useId } from 'react'

import { Icon } from '@/components/icons/Icon'

interface RotatingSealProps {
  href: string
}

export function RotatingSeal({ href }: RotatingSealProps) {
  const pathId = useId()

  return (
    <a
      href={href}
      aria-label="Fazer cotação grátis, sem compromisso"
      className="group relative block size-[168px] rounded-full bg-cream text-ink shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
    >
      <svg viewBox="0 0 168 168" aria-hidden="true" className="hero-spin hero-loop size-full">
        <defs>
          <path id={pathId} d="M84 21a63 63 0 1 1 0 126a63 63 0 1 1 0-126" />
        </defs>
        <text className="fill-current text-[12.5px] font-bold">
          <textPath href={`#${pathId}`} textLength="384" lengthAdjust="spacing">
            COTAÇÃO GRÁTIS <tspan className="fill-brand">✦</tspan> SEM COMPROMISSO{' '}
            <tspan className="fill-brand">✦</tspan>
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-[46px] flex items-center justify-center rounded-full bg-brand text-white transition-transform duration-500 ease-out-expo group-hover:scale-110 motion-reduce:group-hover:scale-100">
        <Icon
          name="arrowDownRight"
          className="transition-transform duration-500 ease-out-expo group-hover:-rotate-45 motion-reduce:group-hover:rotate-0"
        />
      </span>
    </a>
  )
}
