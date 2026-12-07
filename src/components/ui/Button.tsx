import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

type AnchorButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string
    external?: boolean
  }

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined
    external?: never
  }

export type ButtonProps = AnchorButtonProps | NativeButtonProps

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-accent-solid)] text-white hover:bg-[var(--color-accent-hover)] border border-transparent',
  secondary:
    'bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-surface-elevated)] hover:border-[var(--color-accent)]',
  ghost:
    'bg-transparent text-[var(--color-ink-secondary)] border border-transparent hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-elevated)]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-base',
  lg: 'min-h-[48px] px-6 py-3 text-base',
}

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', className = '' } = props
  const classes = [
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg',
    'transition-colors duration-200 cursor-pointer whitespace-nowrap',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    variants[variant],
    sizes[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (props.href !== undefined) {
    const anchorProps = { ...props }
    delete (anchorProps as Partial<BaseButtonProps>).children
    delete (anchorProps as Partial<BaseButtonProps>).variant
    delete (anchorProps as Partial<BaseButtonProps>).size
    delete (anchorProps as Partial<BaseButtonProps>).className
    const { external, rel, target, ...cleanAnchorProps } = anchorProps
    return (
      <a
        target={external ? '_blank' : target}
        rel={external ? 'noopener noreferrer' : rel}
        className={classes}
        {...cleanAnchorProps}
      >
        {children}
      </a>
    )
  }

  const buttonProps = { ...props }
  delete (buttonProps as Partial<BaseButtonProps>).children
  delete (buttonProps as Partial<BaseButtonProps>).variant
  delete (buttonProps as Partial<BaseButtonProps>).size
  delete (buttonProps as Partial<BaseButtonProps>).className
  const { type = 'button', ...cleanButtonProps } = buttonProps

  return (
    <button type={type} className={classes} {...cleanButtonProps}>
      {children}
    </button>
  )
}
