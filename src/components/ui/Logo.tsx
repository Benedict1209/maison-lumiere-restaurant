import { cn } from '../../lib/cn'
import { site } from '../../data/site'
import { SunMark } from './SunMark'

interface LogoProps {
  className?: string
  light?: boolean
  onClick?: () => void
}

export function Logo({ className, light = false, onClick }: LogoProps) {
  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label={`${site.name} — back to top`}
      className={cn(
        'group inline-flex min-h-11 items-center gap-2.5 py-1.5 transition-opacity hover:opacity-80 sm:gap-3',
        light ? 'text-ivory' : 'text-ink',
        className,
      )}
    >
      <SunMark
        className={cn(
          'h-7 w-7 shrink-0 transition-transform duration-700 ease-out-expo group-hover:rotate-45',
          light ? 'text-gold' : 'text-burgundy',
        )}
      />
      <span className="font-display text-[1.35rem] leading-none tracking-[-0.025em]">
        {site.firstName}{' '}
        <span className="italic font-light">{site.secondName}</span>
      </span>
    </a>
  )
}
