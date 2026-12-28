import { regrasDe } from './regras/partida'
import type { Acao, Contador, Modo, Partida } from './regras/tipos'

export const NOME_DO_JOGO: Record<Modo, string> = { classico: 'CATAN', duelo: 'CATAN Duelo' }

export const rotuloDe = (modo: Modo, c: Contador) =>
  regrasDe(modo).contadores.find((d) => d.id === c)!.rotulo

/** Texto de quem tem o bônus ou a vantagem. */
export const DESTAQUE: Partial<Record<Contador, string>> = {
  estrada: 'Maior estrada',
  cavaleiros: 'Maior exército',
  comercio: 'Vantagem comercial',
  forca: 'Vantagem de força',
  habilidade: 'Mais habilidade',
}

export function textoDaAcao(p: Partida, a: Acao): string {
  const nome = p.jogadores.find((j) => j.id === a.jogadorId)!.nome
  if (a.tipo === 'virouCidade') return `${nome} virou cidade`
  const antes = a.antes.contadores[a.jogadorId][a.contador]
  return `${nome}: ${rotuloDe(p.modo, a.contador).toLowerCase()}, de ${antes} para ${a.valor}`
}

export const pontos = (n: number) => `${n} ${n === 1 ? 'ponto' : 'pontos'}`
