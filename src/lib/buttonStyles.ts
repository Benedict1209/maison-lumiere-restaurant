import { cn } from './cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'

/**
 * Shared button styling so links and buttons stay visually identical.
 * Lives outside the component file so Fast Refresh keeps working.
 */
export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(
    'group/button inline-flex items-center justify-center gap-2.5 rounded-full border text-center font-medium transition duration-300 ease-out-expo disabled:pointer-events-none disabled:opacity-50',
    size === 'sm' && 'px-4 py-2.5 text-xs sm:py-2',
    size === 'md' && 'px-6 py-3.5 text-sm sm:py-3',
    size === 'lg' && 'px-7 py-4 text-sm sm:py-3.5',
    variant === 'primary' &&
      'border-burgundy bg-burgundy text-ivory shadow-[0_10px_30px_-16px_rgba(109,31,43,0.8)] hover:-translate-y-0.5 hover:border-burgundy-deep hover:bg-burgundy-deep',
    variant === 'secondary' &&
      'border-line bg-ivory/40 text-ink hover:-translate-y-0.5 hover:border-ink/40 hover:bg-cream',
    variant === 'ghost' &&
      'border-transparent bg-transparent text-ink hover:bg-cream',
    variant === 'light' &&
      'border-ivory bg-ivory text-burgundy hover:-translate-y-0.5 hover:bg-cream',
    className,
  )
}
