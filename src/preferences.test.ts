import { expect, test } from 'vitest'
import { DEFAULTS, parsePreferences, rotate } from './preferences'

test('nothing stored: Breeze, 90° in landscape, 0° in portrait, everyone facing the same way', () => {
  expect(parsePreferences(null)).toEqual({
    theme: 'breeze', rotation: { landscape: 1, portrait: 0 }, faceToFace: false, view: 'auto',
  })
})

test('criterion 14: round trip', () => {
  const p = { theme: 'night' as const, rotation: { landscape: 3 as const, portrait: 2 as const }, faceToFace: true, view: 'desktop' as const }
  expect(parsePreferences(JSON.stringify(p))).toEqual(p)
})

test('an invalid value falls back to its default and keeps the others', () => {
  for (const bad of ['{broken', 'null', '[]', '7']) expect(parsePreferences(bad)).toEqual(DEFAULTS)
  expect(parsePreferences(JSON.stringify({ theme: 'neon', view: 'tv', rotation: { landscape: 9, portrait: 2 } })))
    .toEqual({ theme: 'breeze', rotation: { landscape: 1, portrait: 2 }, faceToFace: false, view: 'auto' })
})

test('criterion 13: rotating adds 90° to the current orientation only and wraps around', () => {
  let p = rotate(DEFAULTS, 'landscape')
  expect(p.rotation).toEqual({ landscape: 2, portrait: 0 })
  p = rotate(rotate(p, 'landscape'), 'landscape')
  expect(p.rotation).toEqual({ landscape: 0, portrait: 0 })
})
