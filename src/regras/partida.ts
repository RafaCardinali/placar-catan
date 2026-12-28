import { classico } from './classico'
import { duelo } from './duelo'
import type { Acao, Contador, Estado, Jogador, Modo, Parcela, Partida, Regras } from './tipos'

const REGRAS: Record<Modo, Regras> = { classico, duelo }
export const regrasDe = (modo: Modo): Regras => REGRAS[modo]

const defDe = (modo: Modo, c: Contador) => regrasDe(modo).contadores.find((d) => d.id === c)

const totalNoEstado = (modo: Modo, estado: Estado, id: string) =>
  regrasDe(modo).parcelas(estado, id).reduce((soma, p) => soma + p.pontos, 0)

export const parcelas = (p: Partida, id: string): Parcela[] => regrasDe(p.modo).parcelas(p.estado, id)
export const total = (p: Partida, id: string): number => totalNoEstado(p.modo, p.estado, id)

export function criarPartida(modo: Modo, jogadores: Jogador[], meta: number): Partida {
  const { contadores, recalcularDonos } = regrasDe(modo)
  const iniciais = Object.fromEntries(contadores.map((d) => [d.id, d.inicial]))
  const estado: Estado = {
    contadores: Object.fromEntries(jogadores.map((j) => [j.id, { ...iniciais }])),
    donos: {},
    dispensados: [],
  }
  estado.donos = recalcularDonos(estado)
  return { versao: 1, modo, meta, jogadores, estado, historico: [], encerrada: false, vencedor: null }
}

function aplicar(
  p: Partida, jogadorId: string, novos: Partial<Record<Contador, number>>,
  acao: Pick<Acao, 'tipo' | 'contador' | 'valor'>,
): Partida {
  const estado: Estado = {
    ...p.estado,
    contadores: {
      ...p.estado.contadores,
      [jogadorId]: { ...p.estado.contadores[jogadorId], ...novos },
    },
  }
  estado.donos = regrasDe(p.modo).recalcularDonos(estado)
  // Quem caiu abaixo da meta volta a ser avisado quando a atingir de novo.
  estado.dispensados = estado.dispensados.filter((id) => totalNoEstado(p.modo, estado, id) >= p.meta)
  return {
    ...p, estado,
    historico: [...p.historico, { ...acao, jogadorId, hora: Date.now(), antes: p.estado }],
  }
}

export function podeMudar(p: Partida, jogadorId: string, c: Contador, delta: 1 | -1): boolean {
  const valor = p.estado.contadores[jogadorId][c]! + delta
  return valor >= 0 && valor <= defDe(p.modo, c)!.max
}

export function mudar(p: Partida, jogadorId: string, c: Contador, delta: 1 | -1): Partida {
  if (!podeMudar(p, jogadorId, c, delta)) return p
  const valor = p.estado.contadores[jogadorId][c]! + delta
  return aplicar(p, jogadorId, { [c]: valor }, { tipo: delta > 0 ? 'mais' : 'menos', contador: c, valor })
}

export const podeVirarCidade = (p: Partida, jogadorId: string): boolean =>
  podeMudar(p, jogadorId, 'aldeias', -1) && podeMudar(p, jogadorId, 'cidades', 1)

export function virarCidade(p: Partida, jogadorId: string): Partida {
  if (!podeVirarCidade(p, jogadorId)) return p
  const { aldeias, cidades } = p.estado.contadores[jogadorId]
  const valor = cidades! + 1
  return aplicar(p, jogadorId, { aldeias: aldeias! - 1, cidades: valor }, {
    tipo: 'virouCidade', contador: 'cidades', valor,
  })
}

export function desfazer(p: Partida): Partida {
  const ultima = p.historico.at(-1)
  if (!ultima) return p
  return { ...p, estado: ultima.antes, historico: p.historico.slice(0, -1) }
}

/** Primeiro jogador que atingiu a meta e ainda não respondeu ao aviso. */
export function aguardandoAviso(p: Partida): string | null {
  if (p.encerrada) return null
  const j = p.jogadores.find(({ id }) => total(p, id) >= p.meta && !p.estado.dispensados.includes(id))
  return j?.id ?? null
}

export const continuar = (p: Partida, jogadorId: string): Partida => ({
  ...p, estado: { ...p.estado, dispensados: [...p.estado.dispensados, jogadorId] },
})

export const encerrar = (p: Partida, vencedor: string | null): Partida => ({ ...p, encerrada: true, vencedor })
export const reabrir = (p: Partida): Partida => ({ ...p, encerrada: false, vencedor: null })
