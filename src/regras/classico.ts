import { donoDoBonus, valoresDe } from './bonus'
import type { Regras } from './tipos'

const MINIMO_ESTRADA = 5
const MINIMO_EXERCITO = 3
const PONTOS_BONUS = 2

export const classico: Regras = {
  modo: 'classico',
  contadores: [
    { id: 'aldeias', rotulo: 'Aldeias', max: 5, inicial: 2 },
    { id: 'cidades', rotulo: 'Cidades', max: 4, inicial: 0 },
    { id: 'estrada', rotulo: 'Estrada', max: 15, inicial: 1 },
    { id: 'cavaleiros', rotulo: 'Cavaleiros', max: 14, inicial: 0 },
    { id: 'cartas', rotulo: 'Cartas de ponto', max: 5, inicial: 0 },
  ],
  recalcularDonos: ({ contadores, donos }) => ({
    estrada: donoDoBonus(valoresDe(contadores, 'estrada'), donos.estrada ?? null, MINIMO_ESTRADA),
    cavaleiros: donoDoBonus(valoresDe(contadores, 'cavaleiros'), donos.cavaleiros ?? null, MINIMO_EXERCITO),
  }),
  parcelas: ({ contadores, donos }, id) => [
    { origem: 'aldeias', pontos: contadores[id].aldeias! },
    { origem: 'cidades', pontos: contadores[id].cidades! * 2 },
    { origem: 'estrada', pontos: donos.estrada === id ? PONTOS_BONUS : 0 },
    { origem: 'cavaleiros', pontos: donos.cavaleiros === id ? PONTOS_BONUS : 0 },
    { origem: 'cartas', pontos: contadores[id].cartas! },
  ],
}
