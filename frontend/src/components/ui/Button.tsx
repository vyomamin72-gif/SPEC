import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md'

/* Keys on an instrument front panel: square-shouldered, with a lit edge on top. */
const VARIANT_CLASSES: Record<Variant, string> = {
  primary: 'bg-accent text-accent-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_0_rgb(0_0_0/0.2)] hover:bg-accent-strong',
  secondary: 'bg-raised text-ink border border-line-strong shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] hover:border-muted',
  ghost: 'bg-transparent text-muted hover:text-ink hover:bg-raised',
}

const SIZE_CLASSES: Record<Size, string> = {
  sm: 'h-7 px-2.5 text-[13px] gap-1.5',
  md: 'h-9 px-3.5 text-sm gap-2',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

export function Button({ variant = 'secondary', size = 'md', className = '', type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-[3px] font-display font-medium tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    />
  )
}
