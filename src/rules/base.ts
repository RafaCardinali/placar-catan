import { bonusHolder, valuesOf } from './bonus'
import type { Rules } from './types'

const MIN_ROAD = 5
const MIN_ARMY = 3
const BONUS_POINTS = 2

export const base: Rules = {
  mode: 'base',
  counters: [
    { id: 'settlements', label: 'Aldeias', max: 5, initial: 2 },
    { id: 'cities', label: 'Cidades', max: 4, initial: 0 },
    { id: 'road', label: 'Estrada', max: 15, initial: 1 },
    { id: 'knights', label: 'Cavaleiros', max: 14, initial: 0 },
    { id: 'cards', label: 'Cartas de ponto', max: 5, initial: 0 },
  ],
  computeHolders: ({ counters, holders }) => ({
    road: bonusHolder(valuesOf(counters, 'road'), holders.road ?? null, MIN_ROAD),
    knights: bonusHolder(valuesOf(counters, 'knights'), holders.knights ?? null, MIN_ARMY),
  }),
  pointSources: ({ counters, holders }, id) => [
    { source: 'settlements', points: counters[id].settlements! },
    { source: 'cities', points: counters[id].cities! * 2 },
    { source: 'road', points: holders.road === id ? BONUS_POINTS : 0 },
    { source: 'knights', points: holders.knights === id ? BONUS_POINTS : 0 },
    { source: 'cards', points: counters[id].cards! },
  ],
}
