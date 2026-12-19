# Design System

Tokens live in `frontend/src/styles/index.css` (Tailwind v4 `@theme static`).
A live reference is available in development at `/dev/design-system`; it is
excluded from production builds.

## Direction: a bench instrument

The laboratory is styled as a piece of lab equipment, not a web dashboard:
a warm near-black casing, a recessed **screen** where the experiment is drawn,
a **scope** for the graphs (graticule, channel-coloured traces), a **display**
of readings, and a front-panel strip of keys. Regions are separated by
hairlines; only screens are recessed. There is no grid of identical cards.

## Principles

1. **The data is the subject.** Casing and legends are quiet; colour is
   reserved for data traces and for live controls.
2. **Amber means live or adjustable** (the indicator lamp, setting digits,
   fader caps, the primary key). It is never used for data.
3. **Traces follow oscilloscope channel order** using Okabe–Ito hues, so they
   stay distinguishable with the common colour-vision deficiencies:
   CH1 yellow = position, CH2 sky blue = velocity, CH3 purple = acceleration,
   CH4 green = energy; orange = force, vermilion = momentum. When one chart
   shows several components of one quantity, they take distinct colours and
   the legend names each.
4. **Theory is dashed and neutral**; simulated data is solid and coloured.
5. **Type has three jobs.** Barlow Condensed for legends and headings, Barlow
   for running text, JetBrains Mono (tabular) for every number, and STIX Two
   for equations, so formulas read like a textbook rather than code.
6. **Precision is honest.** Fixed significant figures; scientific notation
   when fixed notation would overstate precision; NaN shown as "—".
7. **Notes are marked lines, not boxes.** Model caveats appear as text with a
   thin amber rule, so the page is not a stack of warning callouts.

## Colour tokens

| Group | Tokens | Use |
|---|---|---|
| Casing | `canvas`, `base`, `surface`, `raised`, `line`, `line-strong` | Page, regions, controls, hairlines |
| Screen | `screen`, `graticule` | Experiment canvas and scope background, grid divisions |
| Text | `ink`, `muted`, `faint` | Primary, secondary, tertiary |
| Indicator | `accent`, `accent-strong`, `accent-ink` | Live and adjustable controls only |
| Status | `ok`, `warn`, `danger` | Availability, run state |
| Traces | `q-position` … `q-theory` | Data |

### Measured contrast (WCAG 2.x, computed)

| Text token | on `canvas` | on `raised` (worst case) |
|---|---|---|
| `ink` | 16.0 : 1 | 13.1 : 1 |
| `muted` | 7.8 : 1 | 6.4 : 1 |
| `faint` | 5.8 : 1 | 4.7 : 1 |
| `accent` | 9.8 : 1 | 8.1 : 1 |

All text tokens meet AA (4.5 : 1) on every surface. Every trace colour
exceeds 6 : 1 on the screen. The graticule (1.3 : 1) is deliberately faint
decoration, not text.

## Components (`frontend/src/components`)

| Component | Purpose |
|---|---|
| `ui/Button` | `primary` (one per region), `secondary`, `ghost` |
| `ui/Badge` | Labelled indicator lamp (model type, availability) |
| `ui/Panel` | A region: plain (hairline) or `screen` (recessed) |
| `ui/ParameterControl` | Fader + exact numeric entry; clamps to range, rejects invalid text |
| `ui/Readout` | Labelled measurement with unit and significant figures |
| `layout/WorkspaceLayout` | Resizable three-panel layout on ≥ 1024 px; stacked below (canvas first) |
| `layout/TransportBar` | Play/pause, step, reset, speed, simulated time |

## Accessibility rules already enforced

- Visible focus ring on every focusable element (`:focus-visible`).
- All inputs have programmatic labels; sliders have distinct accessible names.
- Resize handles are keyboard-operable (arrow keys).
- The ticking simulation clock is deliberately **not** a live region (it would
  flood screen readers ~10 times per second).
- `prefers-reduced-motion` disables transitions.
