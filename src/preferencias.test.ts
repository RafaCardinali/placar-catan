import { expect, test } from 'vitest'
import { PADRAO, girar, lerPreferencias } from './preferencias'

test('sem nada salvo: Brisa, 90° deitada, 0° em pé, todos para o mesmo lado', () => {
  expect(lerPreferencias(null)).toEqual({ tema: 'brisa', giro: { paisagem: 1, retrato: 0 }, frenteAFrente: false })
})

test('critério 14: ida e volta', () => {
  const p = { tema: 'noite' as const, giro: { paisagem: 3 as const, retrato: 2 as const }, frenteAFrente: true }
  expect(lerPreferencias(JSON.stringify(p))).toEqual(p)
})

test('valor inválido volta ao padrão sem perder os outros', () => {
  for (const ruim of ['{quebrado', 'null', '[]', '7']) expect(lerPreferencias(ruim)).toEqual(PADRAO)
  expect(lerPreferencias(JSON.stringify({ tema: 'neon', giro: { paisagem: 9, retrato: 2 } })))
    .toEqual({ tema: 'brisa', giro: { paisagem: 1, retrato: 2 }, frenteAFrente: false })
})

test('critério 13: girar soma 90° só na posição atual e dá a volta', () => {
  let p = girar(PADRAO, 'paisagem')
  expect(p.giro).toEqual({ paisagem: 2, retrato: 0 })
  p = girar(girar(p, 'paisagem'), 'paisagem')
  expect(p.giro).toEqual({ paisagem: 0, retrato: 0 })
})
