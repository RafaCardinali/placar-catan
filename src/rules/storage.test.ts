import { expect, test } from 'vitest'
import { change, createMatch } from './match'
import { KEY, load, save } from './storage'

function memory(initial?: string) {
  const m = new Map<string, string>(initial === undefined ? [] : [[KEY, initial]])
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  }
}
const sample = () => {
  let m = createMatch('base', ['a', 'b', 'c'].map((id) => ({ id, name: id, color: 'blue' as const })), 10)
  for (let i = 0; i < 4; i++) m = change(m, 'a', 'road', 1)
  return m
}

test('criterion 9: a round trip keeps counters, bonuses and history', () => {
  const store = memory()
  const m = sample()
  expect(save(m, store)).toBe(true)
  expect(load(store)).toEqual({ match: m, discarded: false })
  expect(load(store).match!.state.holders.road).toBe('a')
})

test('nothing stored is not an error', () => {
  expect(load(memory())).toEqual({ match: null, discarded: false })
})

test('saving null clears the match', () => {
  const store = memory()
  save(sample(), store)
  save(null, store)
  expect(load(store)).toEqual({ match: null, discarded: false })
})

test('unreadable data is discarded', () => {
  const m = sample()
  const missingCounter = structuredClone(m)
  delete missingCounter.state.counters.b.cities
  const badHistory = structuredClone(m) as any
  badHistory.history[0].before = null
  for (const bad of [
    '{broken', 'null', '[]', '"x"',
    JSON.stringify({ ...m, version: 99 }),
    JSON.stringify({ ...m, mode: 'other' }),
    JSON.stringify({ ...m, goal: 'ten' }),
    JSON.stringify({ ...m, players: [] }),
    JSON.stringify(missingCounter),
    JSON.stringify(badHistory),
  ]) {
    const store = memory(bad)
    expect(load(store), bad).toEqual({ match: null, discarded: true })
    expect(load(store)).toEqual({ match: null, discarded: false })
  }
})

test('a full store returns false', () => {
  const full = { ...memory(), setItem() { throw new Error('QuotaExceeded') } }
  expect(save(sample(), full)).toBe(false)
})
