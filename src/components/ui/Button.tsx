import type { ReactNode } from 'react'
import { buttonStyles } from '../../lib/buttonStyles'
import type { ButtonSize, ButtonVariant } from '../../lib/buttonStyles'

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  external?: boolean
  icon?: ReactNode
  ariaLabel?: string
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
  external = false,
  icon,
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={buttonStyles(variant, size, className)}
      aria-label={ariaLabel}
      {...(external
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : undefined)}
    >
      {icon}
      <span>{children}</span>
    </a>
  )
}

interface ButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  type?: 'button' | 'submit'
  onClick?: () => void
  disabled?: boolean
  icon?: ReactNode
  ariaLabel?: string
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  onClick,
  disabled,
  icon,
  ariaLabel,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles(variant, size, className)}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {icon}
      <span>{children}</span>
    </button>
  )
}
