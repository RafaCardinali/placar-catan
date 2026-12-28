import type { CSSProperties } from 'react'
import type { PieceColor } from './rules/types'

export const COLORS: Record<PieceColor, string> = {
  red: 'Vermelho', blue: 'Azul', white: 'Branco', orange: 'Laranja', green: 'Verde', brown: 'Marrom',
}

/** The shades live in styles.css because they change with the theme. */
export const colorStyle = (color: PieceColor) =>
  ({ '--fill': `var(--piece-${color})`, '--ink': `var(--ink-${color})` }) as CSSProperties
