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
  theme: 'breeze', rotation: { landscape: 0, portrait: 0 }, faceToFace: false, view: 'auto',
}

const KEY = 'catan-scoreboard:preferences'
/** Version 1 had no number, and stored 90° in landscape without anyone choosing it. */
const VERSION = 2

export function parsePreferences(text: string | null): Preferences {
  let x: any
  try { x = JSON.parse(text ?? 'null') } catch { return DEFAULTS }
  const rotation = (o: Orientation): Rotation =>
    ([0, 1, 2, 3].includes(x?.rotation?.[o]) ? x.rotation[o] : DEFAULTS.rotation[o])
  const landscape = rotation('landscape')
  const isOldDefault = x?.version === undefined && landscape === 1
  return {
    theme: Object.hasOwn(THEMES, x?.theme ?? '') ? x.theme : DEFAULTS.theme,
    rotation: { landscape: isOldDefault ? DEFAULTS.rotation.landscape : landscape, portrait: rotation('portrait') },
    faceToFace: x?.faceToFace === true,
    view: Object.hasOwn(VIEWS, x?.view ?? '') ? x.view : DEFAULTS.view,
  }
}

export const serializePreferences = (p: Preferences) => JSON.stringify({ ...p, version: VERSION })

export const rotate = (p: Preferences, orientation: Orientation): Preferences => ({
  ...p, rotation: { ...p.rotation, [orientation]: ((p.rotation[orientation] + 1) % 4) as Rotation },
})

export function loadPreferences(): Preferences {
  try { return parsePreferences(localStorage.getItem(KEY)) } catch { return DEFAULTS }
}

export function savePreferences(p: Preferences) {
  try { localStorage.setItem(KEY, serializePreferences(p)) } catch { /* lasts only until the app closes */ }
}
