import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { Group, Panel as ResizablePanel, Separator } from 'react-resizable-panels'
import { Link } from 'react-router'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { TransportBar } from '@/components/layout/TransportBar'
import { DESKTOP_QUERY, WorkspaceLayout } from '@/components/layout/WorkspaceLayout'
import { Panel } from '@/components/ui/Panel'
import { Readout } from '@/components/ui/Readout'
import { FidelityBadge } from '@/components/ExperimentCard'
import type { ExperimentInfo } from '@/catalog/types'
import { SimulationController } from '@/simulations/controller'
import type { SimulationDefinition } from '@/simulations/types'
import { GraphPanel } from './GraphPanel'
import { ParameterList } from './ParameterList'

export const SPEED_OPTIONS = [0.1, 0.25, 0.5, 1, 2, 4, 8] as const

function isTypingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName))
}

/** Keyboard shortcuts: Space play/pause, R reset, → step (while paused). */
function useKeyboardShortcuts(controller: SimulationController) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || isTypingTarget(event.target)) return
      if (event.key === ' ') {
        event.preventDefault()
        controller.toggle()
      } else if (event.key === 'r' || event.key === 'R') controller.reset()
      else if (event.key === 'ArrowRight') controller.step()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [controller])
}

export function ExperimentWorkspace({ experiment, definition }: { experiment: ExperimentInfo; definition: SimulationDefinition }) {
  const [controller] = useState(() => new SimulationController(definition))
  const snapshot = useSyncExternalStore(controller.subscribe, controller.getSnapshot)
  useEffect(() => () => controller.pause(false), [controller])
  useKeyboardShortcuts(controller)
  const canvasRef = useCallback((canvas: HTMLCanvasElement | null) => controller.attachCanvas(canvas), [controller])
  const isDesktop = useMediaQuery(DESKTOP_QUERY)

  const simulationPanel = (
    <Panel title={`${experiment.title}: simulation`} variant="screen" bare className="h-full">
      <div className="relative h-full min-h-64">
        <canvas ref={canvasRef} role="img" aria-label={definition.canvasDescription} className="absolute inset-0 size-full" />
      </div>
    </Panel>
  )
  const graphPanel = <GraphPanel controller={controller} snapshot={snapshot} />

  return (
    // lg:flex-none: with flex-1 the zero flex basis would override the fixed height.
    <div className="flex min-h-0 flex-1 flex-col lg:h-[calc(100dvh-3rem)] lg:flex-none">
      <WorkspaceLayout
        left={
          <div className="flex h-full min-h-0 flex-col">
            <div className="shrink-0 space-y-1.5 px-1 pb-3">
              <Link to="/" className="inline-block text-[13px] text-muted hover:text-accent-strong">
                ← Laboratories
              </Link>
              <h1 className="font-display text-[26px] leading-none font-semibold text-ink">{experiment.title}</h1>
              <FidelityBadge experiment={experiment} />
            </div>
            <Panel title="Settings" className="min-h-0 flex-1">
              <ParameterList
                parameters={definition.parameters}
                values={snapshot.values}
                onChange={(key, value) => controller.setParameter(key, value)}
              />
            </Panel>
          </div>
        }
        center={
          isDesktop ? (
            <Group orientation="vertical" className="h-full">
              <ResizablePanel id="canvas-view" defaultSize="60%" minSize="25%">
                {simulationPanel}
              </ResizablePanel>
              <Separator className="group flex h-3 items-center justify-center outline-none">
                <div className="h-px w-full bg-line transition-colors group-hover:bg-accent group-focus-visible:bg-accent" />
              </Separator>
              <ResizablePanel id="graphs" minSize="20%">
                {graphPanel}
              </ResizablePanel>
            </Group>
          ) : (
            simulationPanel
          )
        }
        right={
          <div className="flex h-full min-h-0 flex-col gap-4">
            {!isDesktop && <div className="h-[30rem]">{graphPanel}</div>}
            <Panel title="Readings" className="min-h-0 flex-[3]">
              <div className="space-y-3">
                {snapshot.readouts.map((group) => (
                  <section key={group.title} aria-label={group.title}>
                    <h3 className="mb-0.5 flex items-center gap-2 font-display text-[13px] font-medium text-faint">
                      {group.title}
                      <span aria-hidden className="h-px flex-1 bg-line" />
                    </h3>
                    <dl>
                      {group.items.map((item) => (
                        <Readout key={item.label} {...item} />
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
            </Panel>
            <Panel title="Model" className="min-h-0 flex-[2]">
              <div className="space-y-4">
                {snapshot.notices.length > 0 && (
                  <ul className="space-y-2">
                    {snapshot.notices.map((notice) => (
                      <li key={notice} role="note" className="border-l-2 border-accent/70 pl-2.5 text-[13px] leading-snug text-ink">
                        {notice}
                      </li>
                    ))}
                  </ul>
                )}
                <dl className="space-y-2.5">
                  {definition.equations.map((eq) => (
                    <div key={eq.label}>
                      <dt className="font-display text-[13px] text-faint">{eq.label}</dt>
                      <dd className="math text-ink">{eq.expression}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-[13px] leading-snug text-muted">{experiment.modelNotes}</p>
                <p className="numeric text-[12px] text-faint">Space play/pause · R reset · → step</p>
              </div>
            </Panel>
          </div>
        }
        bottom={
          <TransportBar
            isRunning={snapshot.isRunning}
            simTime={snapshot.time / snapshot.clock.secondsPerUnit}
            timeUnit={snapshot.clock.unit}
            rateNote={snapshot.clock.unit === 's' && snapshot.clock.unitsPerRealSecond === 1 ? undefined : `1× = ${Number(snapshot.clock.unitsPerRealSecond.toPrecision(3))} ${snapshot.clock.unit}/s`}
            speed={snapshot.speed}
            speedOptions={SPEED_OPTIONS}
            isFallingBehind={snapshot.fellBehind}
            onPlayPause={() => (snapshot.finished ? controller.reset() : controller.toggle())}
            onReset={() => controller.reset()}
            onStep={() => controller.step()}
            onSpeedChange={(s) => controller.setSpeed(s)}
            isFinished={snapshot.finished}
            isStatic={snapshot.isStatic}
          />
        }
      />
    </div>
  )
}
