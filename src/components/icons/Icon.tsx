import { type IconName, icons } from '@/components/icons/icons'

interface IconProps {
  name: IconName
  className?: string
  label?: string
}

export function Icon({ name, className, label }: IconProps) {
  const { size, strokeWidth, paths } = icons[name]

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
