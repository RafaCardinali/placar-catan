import type { Counter, Mode, PointSource } from '../rules/types'
import { labelOf, pointsText } from '../texts'
import { ICONS } from './Icon'

const R = 10
const W = R * Math.sqrt(3)
const HEX = [0, 1, 2, 3, 4, 5]
  .map((i) => (Math.PI / 3) * i + Math.PI / 6)
  .map((a) => `${(Math.cos(a) * R * 0.94).toFixed(2)},${(Math.sin(a) * R * 0.94).toFixed(2)}`)
  .join(' ')

/** One hexagon per point up to the goal, showing the icon of where the point came from. */
export function Honeycomb({ sources, goal, mode, perRow = 5 }: {
  sources: PointSource[]; goal: number; mode: Mode; perRow?: number
}) {
  const filled: Counter[] = sources.flatMap((s) => Array<Counter>(s.points).fill(s.source))
  const cells = Math.max(goal, Math.min(filled.length, goal + perRow))
  const rows = Math.ceil(cells / perRow)
  const details = sources.filter((s) => s.points)
    .map((s) => `${labelOf(mode, s.source).toLowerCase()} ${s.points}`).join(', ')

  return (
    <svg
      className="honeycomb" role="img"
      viewBox={`0 0 ${W * (perRow + (rows > 1 ? 0.5 : 0))} ${R * 2 + (rows - 1) * R * 1.5}`}
      aria-label={`${pointsText(filled.length)} de ${goal}${details ? `: ${details}` : ''}`}
    >
      {Array.from({ length: cells }, (_, i) => {
        const row = Math.floor(i / perRow)
        const x = W * ((i % perRow) + 0.5 + (row % 2) * 0.5)
        const y = R + row * R * 1.5
        const source = filled[i]
        return (
          <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} className={source ? 'cell filled' : 'cell'}>
            <polygon points={HEX} />
            {source && <path d={ICONS[source]} fillRule="evenodd" transform="translate(-5.4 -5.4) scale(.45)" />}
          </g>
        )
      })}
    </svg>
  )
}
