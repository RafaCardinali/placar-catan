import { lider, valoresDe } from './bonus'
import type { Regras } from './tipos'

const MINIMO_VANTAGEM = 3
const MAO_BASE = 3

export const duelo: Regras = {
  modo: 'duelo',
  contadores: [
    { id: 'aldeias', rotulo: 'Aldeias', max: 99, inicial: 2 },
    { id: 'cidades', rotulo: 'Cidades', max: 99, inicial: 0 },
    { id: 'cartas', rotulo: 'Pontos em cartas', max: 99, inicial: 0 },
    { id: 'comercio', rotulo: 'Comércio', max: 99, inicial: 0 },
    { id: 'forca', rotulo: 'Força', max: 99, inicial: 0 },
    { id: 'habilidade', rotulo: 'Habilidade', max: 99, inicial: 0 },
    { id: 'progresso', rotulo: 'Progresso', max: 99, inicial: 0 },
  ],
  recalcularDonos: ({ contadores }) => ({
    comercio: lider(valoresDe(contadores, 'comercio'), MINIMO_VANTAGEM),
    forca: lider(valoresDe(contadores, 'forca'), MINIMO_VANTAGEM),
    habilidade: lider(valoresDe(contadores, 'habilidade'), 1),
  }),
  parcelas: ({ contadores, donos }, id) => [
    { origem: 'aldeias', pontos: contadores[id].aldeias! },
    { origem: 'cidades', pontos: contadores[id].cidades! * 2 },
    { origem: 'cartas', pontos: contadores[id].cartas! },
    { origem: 'comercio', pontos: donos.comercio === id ? 1 : 0 },
    { origem: 'forca', pontos: donos.forca === id ? 1 : 0 },
  ],
  limiteDaMao: ({ contadores }, id) => MAO_BASE + contadores[id].progresso!,
}
