export function PaperPlane({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M21.5 3 10.5 14" />
      <path d="M21.5 3 14.5 21l-4-7-7-4 18-7Z" />
    </svg>
  )
}
