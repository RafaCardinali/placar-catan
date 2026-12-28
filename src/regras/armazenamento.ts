import { regrasDe } from './partida'
import type { Estado, Modo, Partida } from './tipos'

export const CHAVE = 'placar-catan'
type Armazem = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

const eObjeto = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x)

function estadoValido(x: unknown, modo: Modo, ids: string[]): x is Estado {
  if (!eObjeto(x) || !eObjeto(x.contadores) || !eObjeto(x.donos) || !Array.isArray(x.dispensados)) return false
  const contadores = x.contadores
  return ids.every((id) => {
    const doJogador = contadores[id]
    return eObjeto(doJogador) && regrasDe(modo).contadores.every((d) => Number.isInteger(doJogador[d.id]))
  })
}

function partidaValida(x: unknown): x is Partida {
  if (!eObjeto(x) || x.versao !== 1) return false
  if (x.modo !== 'classico' && x.modo !== 'duelo') return false
  if (!Number.isInteger(x.meta) || typeof x.encerrada !== 'boolean') return false
  if (!Array.isArray(x.jogadores) || x.jogadores.length < 2) return false
  if (!x.jogadores.every((j) => eObjeto(j) && [j.id, j.nome, j.cor].every((v) => typeof v === 'string'))) return false
  const modo = x.modo
  const ids = x.jogadores.map((j) => j.id as string)
  return estadoValido(x.estado, modo, ids)
    && Array.isArray(x.historico)
    && x.historico.every((a) => eObjeto(a) && ids.includes(a.jogadorId as string) && estadoValido(a.antes, modo, ids))
}

/** Devolve false quando o aparelho não deixa salvar. */
export function salvar(partida: Partida | null, armazem: Armazem = localStorage): boolean {
  try {
    if (partida) armazem.setItem(CHAVE, JSON.stringify(partida))
    else armazem.removeItem(CHAVE)
    return true
  } catch {
    return false
  }
}

export function carregar(armazem: Armazem = localStorage): { partida: Partida | null; descartada: boolean } {
  let texto: string | null
  try {
    texto = armazem.getItem(CHAVE)
  } catch {
    return { partida: null, descartada: false }
  }
  if (texto === null) return { partida: null, descartada: false }
  try {
    const dados: unknown = JSON.parse(texto)
    if (partidaValida(dados)) return { partida: dados, descartada: false }
  } catch { /* texto ilegível: descartado abaixo */ }
  salvar(null, armazem)
  return { partida: null, descartada: true }
}
