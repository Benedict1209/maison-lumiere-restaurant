import { cn } from '../../lib/cn'
import { site } from '../../data/site'

interface DemoBadgeProps {
  className?: string
  light?: boolean
}

export function DemoBadge({ className, light = false }: DemoBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.625rem] font-medium uppercase tracking-[0.18em]',
        light
          ? 'border-ivory/25 bg-ivory/10 text-ivory/85'
          : 'border-gold/40 bg-cream/70 text-stone',
        className,
      )}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-gold"
        aria-hidden="true"
      />
      {site.demoLabel}
    </span>
  )
}
