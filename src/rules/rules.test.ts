import { describe, expect, test } from 'vitest'
import { bonusHolder } from './bonus'
import {
  canUpgradeToCity, change, createMatch, finish, keepPlaying, pendingGoal, pointSources,
  reopen, rulesFor, total, undo, upgradeToCity,
} from './match'
import type { Counter, Match } from './types'

const players = (n: number) =>
  ['ana', 'bia', 'caio', 'davi'].slice(0, n).map((id) => ({ id, name: id, color: 'blue' as const }))
const baseMatch = (n = 3, goal = 10) => createMatch('base', players(n), goal)
const duelMatch = (goal = 7) => createMatch('duel', players(2), goal)

/** Moves a counter to a value one tap at a time, as on screen. */
function setTo(m: Match, id: string, c: Counter, value: number): Match {
  while (m.state.counters[id][c]! < value) m = change(m, id, c, 1)
  while (m.state.counters[id][c]! > value) m = change(m, id, c, -1)
  return m
}

describe('CATAN', () => {
  test('starts with 2 settlements, road 1 and 2 points', () => {
    const m = baseMatch()
    expect(m.state.counters.ana).toEqual({ settlements: 2, cities: 0, road: 1, knights: 0, cards: 0 })
    expect(total(m, 'ana')).toBe(2)
  })

  test('criterion 1: 2 settlements, 2 cities and the longest road add up to 8', () => {
    let m = setTo(baseMatch(), 'ana', 'cities', 2)
    m = setTo(m, 'ana', 'road', 5)
    expect(total(m, 'ana')).toBe(8)
    expect(pointSources(m, 'ana').filter((x) => x.points > 0)).toEqual([
      { source: 'settlements', points: 2 }, { source: 'cities', points: 4 }, { source: 'road', points: 2 },
    ])
  })

  test('criterion 2: a road tie keeps the holder; going past takes the bonus', () => {
    let m = setTo(baseMatch(), 'ana', 'road', 4)
    expect(m.state.holders.road).toBe(null)
    m = setTo(m, 'ana', 'road', 5)
    m = setTo(m, 'bia', 'road', 5)
    expect(m.state.holders.road).toBe('ana')
    m = setTo(m, 'bia', 'road', 6)
    expect(m.state.holders.road).toBe('bia')
    expect(total(m, 'ana')).toBe(2)
    expect(total(m, 'bia')).toBe(4)
  })

  test('criterion 3: a broken road with a tie among the others leaves no holder', () => {
    let m = setTo(baseMatch(), 'ana', 'road', 6)
    m = setTo(m, 'bia', 'road', 5)
    m = setTo(m, 'caio', 'road', 5)
    m = setTo(m, 'ana', 'road', 4)
    expect(m.state.holders.road).toBe(null)
    m = setTo(m, 'caio', 'road', 6)
    expect(m.state.holders.road).toBe('caio')
  })

  test('a broken road hands the bonus to the only longest one', () => {
    let m = setTo(baseMatch(), 'ana', 'road', 7)
    m = setTo(m, 'bia', 'road', 5)
    m = setTo(m, 'ana', 'road', 3)
    expect(m.state.holders.road).toBe('bia')
  })

  test('nobody at 5 leaves the bonus without a holder', () => {
    const m = setTo(setTo(baseMatch(), 'ana', 'road', 5), 'ana', 'road', 4)
    expect(m.state.holders.road).toBe(null)
  })

  test('criterion 4: largest army at 3, taken only with 4', () => {
    let m = setTo(baseMatch(), 'ana', 'knights', 2)
    expect(m.state.holders.knights).toBe(null)
    m = setTo(m, 'ana', 'knights', 3)
    m = setTo(m, 'bia', 'knights', 3)
    expect(m.state.holders.knights).toBe('ana')
    m = setTo(m, 'bia', 'knights', 4)
    expect(m.state.holders.knights).toBe('bia')
  })

  test('criterion 5: upgrading to a city swaps the piece and adds 1', () => {
    const m = upgradeToCity(baseMatch(), 'ana')
    expect(m.state.counters.ana).toMatchObject({ settlements: 1, cities: 1 })
    expect(total(m, 'ana')).toBe(3)
  })

  test('upgrading does nothing without settlements or with 4 cities', () => {
    const none = setTo(baseMatch(), 'ana', 'settlements', 0)
    expect(canUpgradeToCity(none, 'ana')).toBe(false)
    expect(upgradeToCity(none, 'ana')).toBe(none)
    const full = setTo(baseMatch(), 'ana', 'cities', 4)
    expect(canUpgradeToCity(full, 'ana')).toBe(false)
    expect(upgradeToCity(full, 'ana')).toBe(full)
  })

  test('counters respect their limits', () => {
    const limits = { settlements: 5, cities: 4, road: 15, knights: 14, cards: 5 }
    for (const [c, max] of Object.entries(limits) as [Counter, number][]) {
      let m = setTo(baseMatch(3, 20), 'ana', c, max)
      expect(change(m, 'ana', c, 1)).toBe(m)
      m = setTo(m, 'ana', c, 0)
      expect(change(m, 'ana', c, -1)).toBe(m)
    }
  })

  test('revealed cards are worth 1 each', () => {
    expect(total(setTo(baseMatch(), 'ana', 'cards', 2), 'ana')).toBe(4)
  })
})

describe('CATAN Duel', () => {
  test('criterion 6: an advantage needs 3 and the lead; a tie takes it from its holder', () => {
    for (const c of ['trade', 'strength'] as const) {
      let m = setTo(duelMatch(), 'bia', c, 1)
      m = setTo(m, 'ana', c, 2)
      expect(total(m, 'ana')).toBe(2)
      m = setTo(setTo(m, 'bia', c, 2), 'ana', c, 3)
      expect(total(m, 'ana')).toBe(3)
      m = setTo(m, 'bia', c, 3)
      expect([total(m, 'ana'), total(m, 'bia')]).toEqual([2, 2])
      m = setTo(m, 'ana', c, 4)
      expect([total(m, 'ana'), total(m, 'bia')]).toEqual([3, 2])
      m = setTo(m, 'bia', c, 5)
      expect([total(m, 'ana'), total(m, 'bia')]).toEqual([2, 3])
    }
  })

  test('skill highlights the leader without a minimum and is worth no points', () => {
    let m = setTo(duelMatch(), 'ana', 'skill', 1)
    expect(m.state.holders.skill).toBe('ana')
    expect(total(m, 'ana')).toBe(2)
    m = setTo(m, 'bia', 'skill', 1)
    expect(m.state.holders.skill).toBe(null)
  })

  test('criterion 7: 2 progress points give a hand of 5', () => {
    const m = setTo(duelMatch(), 'ana', 'progress', 2)
    expect(rulesFor('duel').handLimit!(m.state, 'ana')).toBe(5)
    expect(rulesFor('duel').handLimit!(m.state, 'bia')).toBe(3)
  })

  test('a city is worth 2 and card points add up directly', () => {
    const m = setTo(upgradeToCity(duelMatch(), 'ana'), 'ana', 'cards', 3)
    expect(total(m, 'ana')).toBe(6)
  })
})

describe('undo, goal announcement and finish', () => {
  test('criterion 8: undo returns the bonus to its previous holder', () => {
    let m = setTo(setTo(baseMatch(), 'ana', 'road', 5), 'bia', 'road', 6)
    expect(m.state.holders.road).toBe('bia')
    m = undo(m)
    expect(m.state.holders.road).toBe('ana')
    expect(m.state.counters.bia.road).toBe(5)
  })

  test('undoes back to the start and stops', () => {
    const start = baseMatch()
    let m = upgradeToCity(setTo(start, 'ana', 'road', 5), 'bia')
    while (m.history.length) m = undo(m)
    expect(m.state).toEqual(start.state)
    expect(undo(m)).toBe(m)
  })

  test('announces the goal; after keeping on, only again after dropping and reaching it', () => {
    let m = setTo(baseMatch(3, 5), 'ana', 'cards', 3)
    expect(pendingGoal(m)).toBe('ana')
    m = keepPlaying(m, 'ana')
    expect(pendingGoal(m)).toBe(null)
    m = change(m, 'ana', 'cards', 1)
    expect(pendingGoal(m)).toBe(null)
    m = setTo(m, 'ana', 'cards', 2)
    m = setTo(m, 'ana', 'cards', 3)
    expect(pendingGoal(m)).toBe('ana')
  })

  test('announces a player who reaches the goal because a bonus changed hands', () => {
    let m = setTo(baseMatch(3, 6), 'bia', 'road', 5)
    m = setTo(m, 'ana', 'road', 6)
    m = setTo(m, 'bia', 'cards', 2)
    expect(pendingGoal(m)).toBe(null)
    m = setTo(m, 'ana', 'road', 4)
    expect(pendingGoal(m)).toBe('bia')
  })

  test('two players at the goal are announced one at a time', () => {
    let m = setTo(baseMatch(3, 3), 'ana', 'cards', 1)
    m = setTo(m, 'bia', 'cards', 1)
    m = keepPlaying(m, 'ana')
    expect(pendingGoal(m)).toBe('bia')
    expect(pendingGoal(keepPlaying(m, 'bia'))).toBe(null)
  })

  test('finish stores the winner and reopen goes back to the match', () => {
    const m = finish(baseMatch(), 'ana')
    expect(m.finished).toBe(true)
    expect(m.winner).toBe('ana')
    expect(pendingGoal(m)).toBe(null)
    expect(reopen(m)).toMatchObject({ finished: false, winner: null })
  })
})

test('bonusHolder with every value at zero has no holder', () => {
  expect(bonusHolder({ a: 0, b: 0 }, null, 3)).toBe(null)
})
