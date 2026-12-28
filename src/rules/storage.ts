import { rulesFor } from './match'
import type { GameState, Match, Mode } from './types'

export const KEY = 'catan-scoreboard'
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

const isObject = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x)

function isValidState(x: unknown, mode: Mode, ids: string[]): x is GameState {
  if (!isObject(x) || !isObject(x.counters) || !isObject(x.holders) || !Array.isArray(x.dismissed)) return false
  const counters = x.counters
  return ids.every((id) => {
    const own = counters[id]
    return isObject(own) && rulesFor(mode).counters.every((d) => Number.isInteger(own[d.id]))
  })
}

function isValidMatch(x: unknown): x is Match {
  if (!isObject(x) || x.version !== 1) return false
  if (x.mode !== 'base' && x.mode !== 'duel') return false
  if (!Number.isInteger(x.goal) || typeof x.finished !== 'boolean') return false
  if (!Array.isArray(x.players) || x.players.length < 2) return false
  if (!x.players.every((p) => isObject(p) && [p.id, p.name, p.color].every((v) => typeof v === 'string'))) return false
  const mode = x.mode
  const ids = x.players.map((p) => p.id as string)
  return isValidState(x.state, mode, ids)
    && Array.isArray(x.history)
    && x.history.every((a) => isObject(a) && ids.includes(a.playerId as string) && isValidState(a.before, mode, ids))
}

/** Returns false when the device refuses to store the match. */
export function save(match: Match | null, store: Store = localStorage): boolean {
  try {
    if (match) store.setItem(KEY, JSON.stringify(match))
    else store.removeItem(KEY)
    return true
  } catch {
    return false
  }
}

export function load(store: Store = localStorage): { match: Match | null; discarded: boolean } {
  let text: string | null
  try {
    text = store.getItem(KEY)
  } catch {
    return { match: null, discarded: false }
  }
  if (text === null) return { match: null, discarded: false }
  try {
    const data: unknown = JSON.parse(text)
    if (isValidMatch(data)) return { match: data, discarded: false }
  } catch { /* unreadable text: discarded below */ }
  save(null, store)
  return { match: null, discarded: true }
}
