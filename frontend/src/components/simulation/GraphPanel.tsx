import { useState } from 'react'
import { LiveChart } from '@/charts/LiveChart'
import { Button } from '@/components/ui/Button'
import { Panel } from '@/components/ui/Panel'
import { SAMPLE_CAPACITY } from '@/simulations/controller'
import type { ControllerSnapshot, SimulationController } from '@/simulations/controller'

function download(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export function GraphPanel({ controller, snapshot }: { controller: SimulationController; snapshot: ControllerSnapshot }) {
  const { charts, channels, id } = controller.definition
  const [chartId, setChartId] = useState(charts[0]?.id)
  const chart = charts.find((c) => c.id === chartId) ?? charts[0]

  return (
    <Panel
      title="Scope"
      variant="screen"
      className="h-full"
      actions={
        <span className="numeric text-[12px] text-faint" data-testid="sample-count" title={`At most ${SAMPLE_CAPACITY} samples are kept; older ones are dropped.`}>
          {snapshot.sampleCount} samples
        </span>
      }
    >
      <div className="flex h-full min-h-0 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <div role="group" aria-label="Chart" className="flex flex-wrap gap-px rounded-[3px] bg-line p-px">
            {charts.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={c.id === chart?.id}
                onClick={() => setChartId(c.id)}
                className={`h-7 rounded-[2px] px-2.5 font-display text-[13px] font-medium ${c.id === chart?.id ? 'bg-raised text-accent-strong' : 'bg-screen text-muted hover:text-ink'}`}
              >
                {c.title}
              </button>
            ))}
          </div>
          <div className="ml-auto flex gap-1">
            <Button size="sm" aria-pressed={snapshot.recordingPaused} onClick={() => controller.setRecordingPaused(!snapshot.recordingPaused)}>
              {snapshot.recordingPaused ? 'Resume recording' : 'Pause recording'}
            </Button>
            <Button size="sm" onClick={() => controller.clearRecording()}>
              Clear
            </Button>
            <Button
              size="sm"
              disabled={snapshot.sampleCount === 0}
              onClick={() => download(`${id}-${new Date().toISOString().replace(/[:.]/g, '-')}.csv`, controller.toCsv())}
            >
              Export CSV
            </Button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">
          {snapshot.isStatic && snapshot.sampleCount <= 1 ? (
            <p className="flex h-full items-center justify-center text-center text-sm text-faint">
              Nothing changes over time in this configuration, so there is nothing to plot. Use the readings.
            </p>
          ) : (
            chart && <LiveChart key={chart.id} chart={chart} channels={channels} getData={controller.chartData} dataVersion={snapshot.dataVersion} timeUnit={snapshot.clock.unit} />
          )}
        </div>
        <p className="text-[12px] text-faint">Solid traces: simulation. Dashed: analytic theory, blank where none applies.</p>
      </div>
    </Panel>
  )
}
