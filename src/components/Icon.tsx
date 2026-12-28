import type { Counter } from '../rules/types'

/** Original drawings on a 24 × 24 grid. */
export const ICONS: Record<Counter | 'undo' | 'menu' | 'rotate', string> = {
  settlements: 'M4 11.5 12 4l8 7.5V20H4z',
  cities: 'M3 20V8.5L7.5 4 12 8.5V12h9v8z',
  road: 'M2.5 16.5 16.5 2.5l5 5-14 14z',
  knights: 'M12 2.5 20 5.5v6c0 5-3.3 8.3-8 10-4.7-1.7-8-5-8-10v-6z',
  cards: 'M5.5 3h13v18h-13zM12 7.5 8.8 12l3.2 4.5 3.2-4.5z',
  trade: 'M14 3.5 21 8l-7 4.5V10H4V6h10zM10 11.5V14h10v4H10v2.5L3 16z',
  strength: 'M21 3v4l-9 9 2 2-2 2-2.5-2.5L5.5 21.5l-3-3 4-4L4 12l2-2 2 2 9-9z',
  skill: 'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z',
  progress: 'M3 4.5h7.5L12 6l1.5-1.5H21V19h-7.5L12 20.5 10.5 19H3z',
  undo: 'M9 4v4h5a6 6 0 0 1 0 12H7v-3h7a3 3 0 0 0 0-6H9v4L2.5 9.5z',
  rotate: 'M12 1.5 17.5 6 12 10.5V7.5a5.5 5.5 0 1 0 5.5 5.5h3A8.5 8.5 0 1 1 12 4.5z',
  menu: 'M3 5h18v3H3zM3 10.5h18v3H3zM3 16h18v3H3z',
}

export const Icon = ({ name }: { name: keyof typeof ICONS }) => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d={ICONS[name]} fillRule="evenodd" fill="currentColor" />
  </svg>
)
