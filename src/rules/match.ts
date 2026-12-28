import { base } from './base'
import { duel } from './duel'
import type { Action, Counter, GameState, Match, Mode, Player, PointSource, Rules } from './types'

const RULES: Record<Mode, Rules> = { base, duel }
export const rulesFor = (mode: Mode): Rules => RULES[mode]

const defOf = (mode: Mode, c: Counter) => rulesFor(mode).counters.find((d) => d.id === c)

const totalInState = (mode: Mode, state: GameState, id: string) =>
  rulesFor(mode).pointSources(state, id).reduce((sum, p) => sum + p.points, 0)

export const pointSources = (m: Match, id: string): PointSource[] => rulesFor(m.mode).pointSources(m.state, id)
export const total = (m: Match, id: string): number => totalInState(m.mode, m.state, id)

export function createMatch(mode: Mode, players: Player[], goal: number): Match {
  const { counters, computeHolders } = rulesFor(mode)
  const initial = Object.fromEntries(counters.map((d) => [d.id, d.initial]))
  const state: GameState = {
    counters: Object.fromEntries(players.map((p) => [p.id, { ...initial }])),
    holders: {},
    dismissed: [],
  }
  state.holders = computeHolders(state)
  return { version: 1, mode, goal, players, state, history: [], finished: false, winner: null }
}

function apply(
  m: Match, playerId: string, changes: Partial<Record<Counter, number>>,
  action: Pick<Action, 'type' | 'counter' | 'value'>,
): Match {
  const state: GameState = {
    ...m.state,
    counters: {
      ...m.state.counters,
      [playerId]: { ...m.state.counters[playerId], ...changes },
    },
  }
  state.holders = rulesFor(m.mode).computeHolders(state)
  // Anyone who dropped below the goal is announced again on reaching it once more.
  state.dismissed = state.dismissed.filter((id) => totalInState(m.mode, state, id) >= m.goal)
  return {
    ...m, state,
    history: [...m.history, { ...action, playerId, time: Date.now(), before: m.state }],
  }
}

export function canChange(m: Match, playerId: string, c: Counter, delta: 1 | -1): boolean {
  const value = m.state.counters[playerId][c]! + delta
  return value >= 0 && value <= defOf(m.mode, c)!.max
}

export function change(m: Match, playerId: string, c: Counter, delta: 1 | -1): Match {
  if (!canChange(m, playerId, c, delta)) return m
  const value = m.state.counters[playerId][c]! + delta
  return apply(m, playerId, { [c]: value }, { type: delta > 0 ? 'increase' : 'decrease', counter: c, value })
}

export const canUpgradeToCity = (m: Match, playerId: string): boolean =>
  canChange(m, playerId, 'settlements', -1) && canChange(m, playerId, 'cities', 1)

export function upgradeToCity(m: Match, playerId: string): Match {
  if (!canUpgradeToCity(m, playerId)) return m
  const { settlements, cities } = m.state.counters[playerId]
  const value = cities! + 1
  return apply(m, playerId, { settlements: settlements! - 1, cities: value }, {
    type: 'upgradeToCity', counter: 'cities', value,
  })
}

export function undo(m: Match): Match {
  const last = m.history.at(-1)
  if (!last) return m
  return { ...m, state: last.before, history: m.history.slice(0, -1) }
}

/** First player who reached the goal and has not answered the announcement yet. */
export function pendingGoal(m: Match): string | null {
  if (m.finished) return null
  const p = m.players.find(({ id }) => total(m, id) >= m.goal && !m.state.dismissed.includes(id))
  return p?.id ?? null
}

export const keepPlaying = (m: Match, playerId: string): Match => ({
  ...m, state: { ...m.state, dismissed: [...m.state.dismissed, playerId] },
})

export const finish = (m: Match, winner: string | null): Match => ({ ...m, finished: true, winner })
export const reopen = (m: Match): Match => ({ ...m, finished: false, winner: null })
