import type { ReactNode } from 'react'

export type BadgeTone = 'neutral' | 'accent' | 'ok' | 'warn'

const DOT: Record<BadgeTone, string> = {
  neutral: 'bg-faint',
  accent: 'bg-q-velocity',
  ok: 'bg-ok',
  warn: 'bg-warn',
}

/** A small status legend with an indicator dot, like a labelled lamp on a panel. */
export function Badge({ tone = 'neutral', title, children }: { tone?: BadgeTone; title?: string; children: ReactNode }) {
  return (
    <span title={title} className="inline-flex items-center gap-1.5 font-display text-[13px] leading-none text-muted">
      <span aria-hidden className={`size-1.5 rounded-full ${DOT[tone]}`} />
      {children}
    </span>
  )
}
