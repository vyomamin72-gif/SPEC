import { Fragment } from 'react'
import { ExperimentRow } from '@/components/ExperimentCard'
import { EXPERIMENTS } from '@/catalog/experiments'
import { FIDELITY_LABELS, MODULES } from '@/catalog/modules'
import type { ModelFidelity } from '@/catalog/types'

const FIDELITY_ORDER: ModelFidelity[] = ['numerical', 'analytic', 'simplified']
const FIDELITY_DOT: Record<ModelFidelity, string> = { numerical: 'bg-q-velocity', analytic: 'bg-q-position', simplified: 'bg-warn' }

export function DashboardPage() {
  const availableCount = EXPERIMENTS.filter((e) => e.availability.status === 'available').length

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-16 sm:px-6">
      <section className="grid gap-6 border-b border-line-strong pb-8 lg:grid-cols-[1fr_22rem] lg:items-end">
        <div className="space-y-3">
          <h1 className="font-display text-[44px] leading-none font-semibold text-ink sm:text-[56px]">Physics Laboratory</h1>
          <p className="max-w-[60ch] text-[17px] leading-relaxed text-muted">
            Each laboratory integrates the equations of motion step by step and shows its measurements beside the
            theoretical prediction, so you can see where theory holds and where the model stops being exact.
          </p>
        </div>
        {/* One grid for all rows, so the descriptions line up in a single column. */}
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-[13px]">
          {FIDELITY_ORDER.map((key) => (
            <Fragment key={key}>
              <dt className="flex items-center gap-1.5 self-start font-display text-[14px] whitespace-nowrap text-ink">
                <span aria-hidden className={`size-1.5 rounded-full ${FIDELITY_DOT[key]}`} />
                {FIDELITY_LABELS[key].label}
              </dt>
              <dd className="leading-snug text-faint">{FIDELITY_LABELS[key].description}</dd>
            </Fragment>
          ))}
        </dl>
      </section>

      <p className="numeric mt-4 text-[13px] text-faint" data-testid="availability-summary">
        {availableCount} of {EXPERIMENTS.length} experiments available.
      </p>
      {availableCount === 0 && (
        <p role="note" className="mt-3 border-l-2 border-accent pl-3 text-ink">
          No simulation is runnable yet. The index below lists every planned laboratory and the model it will use.
        </p>
      )}

      {MODULES.map((module) => {
        const experiments = EXPERIMENTS.filter((e) => e.module === module.id)
        const ready = experiments.filter((e) => e.availability.status === 'available').length
        return (
          <section key={module.id} aria-labelledby={`module-${module.id}`} className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line-strong pb-2">
              <h2 id={`module-${module.id}`} className="font-display text-[26px] font-semibold text-ink">
                {module.title}
              </h2>
              <p className="text-[14px] text-faint">
                {module.description} <span className="numeric text-muted">{ready}/{experiments.length}</span>
              </p>
            </div>
            <ul>
              {experiments.map((experiment) => (
                <ExperimentRow key={experiment.id} experiment={experiment} />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
