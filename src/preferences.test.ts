import { expect, test } from 'vitest'
import { DEFAULTS, parsePreferences, rotate, serializePreferences } from './preferences'

test('nothing stored: Breeze, upright in both orientations, everyone facing the same way', () => {
  expect(parsePreferences(null)).toEqual({
    theme: 'breeze', rotation: { landscape: 0, portrait: 0 }, faceToFace: false, view: 'auto',
  })
})

test('criterion 14: round trip', () => {
  const p = { theme: 'night' as const, rotation: { landscape: 3 as const, portrait: 2 as const }, faceToFace: true, view: 'desktop' as const }
  expect(parsePreferences(serializePreferences(p))).toEqual(p)
})

test('an invalid value falls back to its default and keeps the others', () => {
  for (const bad of ['{broken', 'null', '[]', '7']) expect(parsePreferences(bad)).toEqual(DEFAULTS)
  expect(parsePreferences(JSON.stringify({ theme: 'neon', view: 'tv', rotation: { landscape: 9, portrait: 2 } })))
    .toEqual({ theme: 'breeze', rotation: { landscape: 0, portrait: 2 }, faceToFace: false, view: 'auto' })
})

test('criterion 13: rotating adds 90° to the current orientation only and wraps around', () => {
  let p = rotate(DEFAULTS, 'landscape')
  expect(p.rotation).toEqual({ landscape: 1, portrait: 0 })
  p = rotate(rotate(rotate(p, 'landscape'), 'landscape'), 'landscape')
  expect(p.rotation).toEqual({ landscape: 0, portrait: 0 })
})

test('the 90° that earlier versions stored by themselves is discarded, everything else is kept', () => {
  const old = (landscape: number) => parsePreferences(JSON.stringify({ theme: 'sand', rotation: { landscape, portrait: 1 }, faceToFace: true }))
  expect(old(1)).toEqual({ theme: 'sand', rotation: { landscape: 0, portrait: 1 }, faceToFace: true, view: 'auto' })
  expect(old(3).rotation.landscape).toBe(3)
})

test('a 90° rotation chosen now is kept', () => {
  const p = rotate(DEFAULTS, 'landscape')
  expect(parsePreferences(serializePreferences(p)).rotation.landscape).toBe(1)
})
