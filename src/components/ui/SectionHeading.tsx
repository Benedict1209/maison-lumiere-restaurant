import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  light?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  light = false,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div className={cn(centered && 'mx-auto max-w-2xl text-center', className)}>
      <p className={cn('eyebrow', light && 'text-ivory/60')}>{eyebrow}</p>
      <h2 className={cn('display-2 mt-4', light && 'text-ivory')}>{title}</h2>
      {description ? (
        <p
          className={cn(
            'body-lg mt-5 max-w-xl',
            centered && 'mx-auto',
            light && 'text-ivory/70',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
