import { Link } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { FIDELITY_LABELS } from '@/catalog/modules'
import type { ExperimentInfo } from '@/catalog/types'

export function AvailabilityBadge({ experiment }: { experiment: ExperimentInfo }) {
  const { availability } = experiment
  return availability.status === 'available' ? (
    <Badge tone="ok">Available</Badge>
  ) : (
    <Badge title="This simulation has not been implemented yet">Planned, {availability.phase}</Badge>
  )
}

export function FidelityBadge({ experiment }: { experiment: ExperimentInfo }) {
  const fidelity = FIDELITY_LABELS[experiment.fidelity]
  return (
    <Badge tone={experiment.fidelity === 'simplified' ? 'warn' : 'accent'} title={fidelity.description}>
      {fidelity.label}
    </Badge>
  )
}

/** One line of the laboratory index: name, what it does, its model, its status. */
export function ExperimentRow({ experiment }: { experiment: ExperimentInfo }) {
  const available = experiment.availability.status === 'available'
  return (
    <li>
      <Link
        to={`/lab/${experiment.id}`}
        className="group grid gap-x-6 gap-y-1 border-b border-line px-2 py-3 transition-colors hover:bg-surface sm:grid-cols-[13rem_1fr_auto] sm:items-baseline"
      >
        <span className={`font-display text-[19px] leading-tight font-semibold ${available ? 'text-ink group-hover:text-accent-strong' : 'text-muted'}`}>
          {experiment.title}
        </span>
        <span className={`text-[14px] leading-snug ${available ? 'text-muted' : 'text-faint'}`}>{experiment.summary}</span>
        <span className="flex gap-4 sm:justify-end">
          <FidelityBadge experiment={experiment} />
          <AvailabilityBadge experiment={experiment} />
        </span>
      </Link>
    </li>
  )
}
