interface ReviewStarProps {
  className?: string
}

export function ReviewStar({ className }: ReviewStarProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2.8L14.75 8.58L21.05 9.41L16.45 13.81L17.6 20.08L12 17.04L6.4 20.08L7.55 13.81L2.95 9.41L9.25 8.58Z" />
    </svg>
  )
}
