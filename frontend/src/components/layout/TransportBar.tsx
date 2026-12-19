import { Button } from '@/components/ui/Button'
import { formatScalar } from '@/utils/format'

export interface TransportBarProps {
  isRunning: boolean
  /** Simulated time elapsed, in seconds. */
  simTime: number
  /** Ratio of simulated seconds to real seconds. */
  speed: number
  speedOptions: readonly number[]
  onPlayPause: () => void
  onReset: () => void
  /** Advance by exactly one fixed timestep. Only meaningful while paused. */
  onStep: () => void
  onSpeedChange: (speed: number) => void
  /** True when the simulation cannot keep up with the requested speed. */
  isFallingBehind?: boolean
  /** The experiment has ended (e.g. landed); Play then restarts it. */
  isFinished?: boolean
  /** Unit of `simTime` (default seconds). */
  timeUnit?: string
  /** Explains what 1× means when it is not one second per second, e.g. "1× = 1 day/s". */
  rateNote?: string
  /** Nothing evolves in time: play and step are disabled with an explanation. */
  isStatic?: boolean
}

export function TransportBar({
  isRunning,
  simTime,
  speed,
  speedOptions,
  onPlayPause,
  onReset,
  onStep,
  onSpeedChange,
  isFallingBehind = false,
  isFinished = false,
  timeUnit = 's',
  rateNote,
  isStatic = false,
}: TransportBarProps) {
  return (
    <div role="toolbar" aria-label="Simulation controls" className="flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-line bg-base px-3 py-2">
      <Button variant="primary" onClick={onPlayPause} aria-pressed={isRunning} className="w-[5.5rem]" disabled={isStatic}>
        <span aria-hidden className="text-[11px]">{isRunning ? '❚❚' : isFinished ? '↻' : '▶'}</span>
        {isRunning ? 'Pause' : isFinished ? 'Replay' : 'Play'}
      </Button>
      <Button onClick={onStep} disabled={isRunning || isFinished || isStatic} title="Advance one timestep (available while paused)">
        <span aria-hidden className="text-[11px]">▶❘</span>
        Step
      </Button>
      <Button onClick={onReset}>
        <span aria-hidden className="text-[12px]">⟲</span>
        Reset
      </Button>

      <label className="ml-1 flex items-center gap-2 font-display text-[14px] text-muted">
        Speed
        <select
          aria-label="Simulation speed"
          value={speed}
          onChange={(event) => onSpeedChange(Number(event.target.value))}
          className="numeric h-8 rounded-[3px] border border-line-strong bg-raised px-2 text-[13px] text-ink"
        >
          {speedOptions.map((option) => (
            <option key={option} value={option}>
              {option}×
            </option>
          ))}
        </select>
      </label>
      {rateNote && <span className="numeric text-[12px] text-faint">{rateNote}</span>}

      <div className="ml-auto flex items-center gap-4">
        {isStatic && <span className="text-[13px] text-muted">Static: nothing changes over time in this configuration</span>}
        {isFinished && <span className="text-[13px] text-ok">Run complete</span>}
        {isFallingBehind && (
          <span className="text-[13px] text-warn" role="status">
            Running slower than requested
          </span>
        )}
        {/* Deliberately not an <output>/live region: it changes ~10×/s while
            running and would flood screen readers with announcements. */}
        <span className="flex items-baseline gap-2 rounded-[3px] bg-screen px-2.5 py-1 ring-1 ring-line ring-inset">
          <span aria-hidden className={`size-1.5 self-center rounded-full ${isRunning ? 'bg-accent shadow-[0_0_6px_var(--color-accent)]' : 'bg-line-strong'}`} />
          <span className="font-display text-[13px] text-faint">Simulated time</span>
          <span data-testid="sim-time" className="numeric text-[15px] text-accent-strong">
            {formatScalar(simTime, { sigFigs: 4 })}
          </span>
          <span className="numeric text-[12px] text-faint">{timeUnit}</span>
        </span>
      </div>
    </div>
  )
}
