import { type ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'outline' | 'accent'
  className?: string
}

const variants = {
  default:
    'bg-[var(--color-surface-elevated)] text-[var(--color-ink-secondary)] border border-[var(--color-border)]',
  outline: 'border border-[var(--color-border)] text-[var(--color-ink-secondary)]',
  accent:
    'bg-[var(--color-accent-soft)] text-[var(--color-accent)] border border-[var(--color-accent)]/30',
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-md font-mono',
        variants[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  )
}
