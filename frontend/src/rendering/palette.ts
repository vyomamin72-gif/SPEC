/** Colours for canvas drawing, read from the design tokens (docs/DESIGN_SYSTEM.md). */
export interface Palette {
  background: string
  grid: string
  gridLabel: string
  ink: string
  muted: string
  line: string
  position: string
  velocity: string
  acceleration: string
  force: string
  energy: string
  momentum: string
  theory: string
}

const FALLBACK: Palette = {
  background: '#060907', grid: '#1b2a20', gridLabel: '#8f8b7f', ink: '#ebe8de', muted: '#a7a396', line: '#3f453b',
  position: '#f0e442', velocity: '#56b4e9', acceleration: '#cc79a7', force: '#e69f00', energy: '#2bbf8a', momentum: '#e5713a', theory: '#d8d4c8',
}

export function readPalette(): Palette {
  if (typeof document === 'undefined') return FALLBACK
  const style = getComputedStyle(document.documentElement)
  const token = (name: string, fallback: string) => style.getPropertyValue(`--color-${name}`).trim() || fallback
  return {
    background: token('screen', FALLBACK.background),
    grid: token('graticule', FALLBACK.grid),
    gridLabel: token('faint', FALLBACK.gridLabel),
    ink: token('ink', FALLBACK.ink),
    muted: token('muted', FALLBACK.muted),
    line: token('line-strong', FALLBACK.line),
    position: token('q-position', FALLBACK.position),
    velocity: token('q-velocity', FALLBACK.velocity),
    acceleration: token('q-acceleration', FALLBACK.acceleration),
    force: token('q-force', FALLBACK.force),
    energy: token('q-energy', FALLBACK.energy),
    momentum: token('q-momentum', FALLBACK.momentum),
    theory: token('q-theory', FALLBACK.theory),
  }
}
