import type { ReactNode } from 'react'

export interface PanelProps {
  title: string
  actions?: ReactNode
  children: ReactNode
  className?: string
  /** 'screen': the recessed display where the experiment or scope is drawn. */
  variant?: 'plain' | 'screen'
  /** Hide the title row (the region still carries its accessible name). */
  bare?: boolean
}

/**
 * A region of the instrument. Plain regions are separated by hairlines, not
 * boxed; only screens are recessed, so the eye goes to the experiment.
 */
export function Panel({ title, actions, children, className = '', variant = 'plain', bare = false }: PanelProps) {
  const screen = variant === 'screen'
  return (
    <section aria-label={title} className={`flex min-h-0 flex-col ${screen ? 'rounded-md bg-screen ring-1 ring-line ring-inset' : ''} ${className}`}>
      {!bare && (
        <header className={`flex shrink-0 items-baseline justify-between gap-3 ${screen ? 'px-3 pt-2' : 'border-b border-line px-1 pb-1.5'}`}>
          <h2 className="font-display text-[15px] font-medium text-muted">{title}</h2>
          {actions}
        </header>
      )}
      <div className={`min-h-0 flex-1 overflow-auto ${screen ? 'p-2' : 'px-1 py-2'}`}>{children}</div>
    </section>
  )
}
