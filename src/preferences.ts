import { VIEWS, type View } from './layout'

export const THEMES = { breeze: 'Brisa', lavender: 'Lavanda', sand: 'Areia', night: 'Noite' } as const
export type Theme = keyof typeof THEMES

/** Clockwise quarter turns. */
export type Rotation = 0 | 1 | 2 | 3
export type Orientation = 'landscape' | 'portrait'

export interface Preferences {
  theme: Theme
  rotation: Record<Orientation, Rotation>
  faceToFace: boolean
  view: View
}

export const DEFAULTS: Preferences = {
  theme: 'breeze', rotation: { landscape: 1, portrait: 0 }, faceToFace: false, view: 'auto',
}

const KEY = 'catan-scoreboard:preferences'

export function parsePreferences(text: string | null): Preferences {
  let x: any
  try { x = JSON.parse(text ?? 'null') } catch { return DEFAULTS }
  const rotation = (o: Orientation): Rotation =>
    ([0, 1, 2, 3].includes(x?.rotation?.[o]) ? x.rotation[o] : DEFAULTS.rotation[o])
  return {
    theme: Object.hasOwn(THEMES, x?.theme ?? '') ? x.theme : DEFAULTS.theme,
    rotation: { landscape: rotation('landscape'), portrait: rotation('portrait') },
    faceToFace: x?.faceToFace === true,
    view: Object.hasOwn(VIEWS, x?.view ?? '') ? x.view : DEFAULTS.view,
  }
}

export const rotate = (p: Preferences, orientation: Orientation): Preferences => ({
  ...p, rotation: { ...p.rotation, [orientation]: ((p.rotation[orientation] + 1) % 4) as Rotation },
})

export function loadPreferences(): Preferences {
  try { return parsePreferences(localStorage.getItem(KEY)) } catch { return DEFAULTS }
}

export function savePreferences(p: Preferences) {
  try { localStorage.setItem(KEY, JSON.stringify(p)) } catch { /* lasts only until the app closes */ }
}
