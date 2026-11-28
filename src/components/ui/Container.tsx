import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface ContainerProps {
  children: ReactNode
  className?: string
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[1240px] px-[var(--gutter)] xl:max-w-[1400px] xl:px-16',
        className,
      )}
    >
      {children}
    </div>
  )
}
