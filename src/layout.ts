export type Layout = 'phone' | 'tablet' | 'desktop'

/** What the user asked for in "Screen format". */
export const VIEWS = { auto: 'Automático', desktop: 'Computador', tablet: 'Tablet' } as const
export type View = keyof typeof VIEWS

export interface Device {
  /** The main pointer is a mouse or trackpad. */
  hasMouse: boolean
  /** Phone-sized on either side. */
  isSmall: boolean
  /** Too narrow to show players side by side. */
  isNarrow: boolean
}

export function pickLayout(view: View, { hasMouse, isSmall, isNarrow }: Device): Layout {
  const wantsDesktop = view === 'desktop' || (view === 'auto' && hasMouse)
  // Computer windows are often wide but short, so only the width matters there.
  if (wantsDesktop) return isNarrow ? 'phone' : 'desktop'
  return isSmall ? 'phone' : 'tablet'
}
