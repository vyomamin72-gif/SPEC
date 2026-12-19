import { formatQuantity } from '@/utils/format'

export interface ReadoutProps {
  label: string
  value?: number
  /** Non-numeric value shown verbatim instead of `value`. */
  text?: string
  unit: string
  sigFigs?: number
  /** Optional explanation, e.g. how the value was measured. */
  description?: string
}

/** One line of the instrument's display: legend left, reading right. */
export function Readout({ label, value = Number.NaN, text, unit, sigFigs = 4, description }: ReadoutProps) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-baseline gap-3 py-[3px]" title={description} data-testid={`readout-${label}`}>
      <dt className="min-w-0 text-[14px] leading-snug text-muted">{label}</dt>
      <dd className="numeric text-right text-[14px] text-ink">{text ?? formatQuantity(value, unit, { sigFigs })}</dd>
    </div>
  )
}
