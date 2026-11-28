import { cn } from '../../lib/cn'

interface SunMarkProps {
  className?: string
}

export function SunMark({ className }: SunMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn('h-8 w-8', className)}
    >
      <circle cx="20" cy="20" r="3.6" fill="currentColor" />
      <circle
        cx="20"
        cy="20"
        r="12.5"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <g
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.9"
      >
        <path d="M20 3.5v4" />
        <path d="M20 32.5v4" />
        <path d="M3.5 20h4" />
        <path d="M32.5 20h4" />
        <path d="m8.3 8.3 2.85 2.85" />
        <path d="m28.85 28.85 2.85 2.85" />
        <path d="m31.7 8.3-2.85 2.85" />
        <path d="m11.15 28.85-2.85 2.85" />
      </g>
    </svg>
  )
}
