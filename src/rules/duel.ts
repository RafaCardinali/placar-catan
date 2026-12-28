import { soleLeader, valuesOf } from './bonus'
import type { Rules } from './types'

const MIN_ADVANTAGE = 3
const BASE_HAND = 3

export const duel: Rules = {
  mode: 'duel',
  counters: [
    { id: 'settlements', label: 'Aldeias', max: 99, initial: 2 },
    { id: 'cities', label: 'Cidades', max: 99, initial: 0 },
    { id: 'cards', label: 'Pontos em cartas', max: 99, initial: 0 },
    { id: 'trade', label: 'Comércio', max: 99, initial: 0 },
    { id: 'strength', label: 'Força', max: 99, initial: 0 },
    { id: 'skill', label: 'Habilidade', max: 99, initial: 0 },
    { id: 'progress', label: 'Progresso', max: 99, initial: 0 },
  ],
  computeHolders: ({ counters }) => ({
    trade: soleLeader(valuesOf(counters, 'trade'), MIN_ADVANTAGE),
    strength: soleLeader(valuesOf(counters, 'strength'), MIN_ADVANTAGE),
    skill: soleLeader(valuesOf(counters, 'skill'), 1),
  }),
  pointSources: ({ counters, holders }, id) => [
    { source: 'settlements', points: counters[id].settlements! },
    { source: 'cities', points: counters[id].cities! * 2 },
    { source: 'cards', points: counters[id].cards! },
    { source: 'trade', points: holders.trade === id ? 1 : 0 },
    { source: 'strength', points: holders.strength === id ? 1 : 0 },
  ],
  handLimit: ({ counters }, id) => BASE_HAND + counters[id].progress!,
}
