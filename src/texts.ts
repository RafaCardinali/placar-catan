import { rulesFor } from './rules/match'
import type { Action, Counter, Match, Mode } from './rules/types'

export const MODE_NAME: Record<Mode, string> = { base: 'CATAN', duel: 'CATAN Duelo' }

export const labelOf = (mode: Mode, c: Counter) => rulesFor(mode).counters.find((d) => d.id === c)!.label

/** Shown next to whoever holds the bonus or advantage. */
export const HOLDER_LABEL: Partial<Record<Counter, string>> = {
  road: 'Maior estrada',
  knights: 'Maior exército',
  trade: 'Vantagem comercial',
  strength: 'Vantagem de força',
  skill: 'Mais habilidade',
}

export function describeAction(m: Match, a: Action): string {
  const { name } = m.players.find((p) => p.id === a.playerId)!
  if (a.type === 'upgradeToCity') return `${name} virou cidade`
  const before = a.before.counters[a.playerId][a.counter]
  return `${name}: ${labelOf(m.mode, a.counter).toLowerCase()}, de ${before} para ${a.value}`
}

export const pointsText = (n: number) => `${n} ${n === 1 ? 'ponto' : 'pontos'}`
