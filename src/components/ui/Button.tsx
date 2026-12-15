import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'gold' | 'ghost' | 'dark' | 'line'
type Common = { variant?: Variant; icon?: ReactNode; loading?: boolean; size?: 'md' | 'lg'; children: ReactNode }

const cls = (variant: Variant, size: string, loading?: boolean, extra?: string) =>
  ['btn', `btn--${variant}`, `btn--${size}`, loading ? 'is-loading' : '', extra ?? ''].filter(Boolean).join(' ')

function Inner({ children, icon, loading }: Pick<Common, 'children' | 'icon' | 'loading'>) {
  return (
    <>
      <span className="btn__fill" aria-hidden="true" />
      <span className="btn__label">
        <span className="btn__text">
          <span className="btn__roll" data-text={typeof children === 'string' ? children : undefined}>
            {children}
          </span>
        </span>
        {icon && <span className="btn__icon">{icon}</span>}
      </span>
      {loading && <span className="btn__spinner" aria-hidden="true" />}
    </>
  )
}

export function Button({
  variant = 'gold',
  size = 'md',
  icon,
  loading,
  children,
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cls(variant, size, loading, className)} aria-busy={loading || undefined} {...rest}>
      <Inner icon={icon} loading={loading}>
        {children}
      </Inner>
    </button>
  )
}

export function LinkButton({
  variant = 'gold',
  size = 'md',
  icon,
  children,
  className,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const external = rest.href?.startsWith('http')
  return (
    <a
      className={cls(variant, size, false, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      <Inner icon={icon}>{children}</Inner>
    </a>
  )
}
