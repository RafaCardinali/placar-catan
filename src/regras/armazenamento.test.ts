import { expect, test } from 'vitest'
import { CHAVE, carregar, salvar } from './armazenamento'
import { criarPartida, mudar } from './partida'

function memoria(inicial?: string) {
  const m = new Map<string, string>(inicial === undefined ? [] : [[CHAVE, inicial]])
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  }
}
const partida = () => {
  let p = criarPartida('classico', ['a', 'b', 'c'].map((id) => ({ id, nome: id, cor: 'azul' as const })), 10)
  for (let i = 0; i < 4; i++) p = mudar(p, 'a', 'estrada', 1)
  return p
}

test('critério 9: ida e volta mantém contadores, bônus e histórico', () => {
  const m = memoria()
  const p = partida()
  expect(salvar(p, m)).toBe(true)
  expect(carregar(m)).toEqual({ partida: p, descartada: false })
  expect(carregar(m).partida!.estado.donos.estrada).toBe('a')
})

test('sem nada salvo não é erro', () => {
  expect(carregar(memoria())).toEqual({ partida: null, descartada: false })
})

test('salvar null apaga', () => {
  const m = memoria()
  salvar(partida(), m)
  salvar(null, m)
  expect(carregar(m)).toEqual({ partida: null, descartada: false })
})

test('dados ilegíveis são descartados', () => {
  const p = partida()
  const semContador = structuredClone(p)
  delete semContador.estado.contadores.b.cidades
  const historicoRuim = structuredClone(p) as any
  historicoRuim.historico[0].antes = null
  for (const ruim of [
    '{quebrado', 'null', '[]', '"x"',
    JSON.stringify({ ...p, versao: 99 }),
    JSON.stringify({ ...p, modo: 'outro' }),
    JSON.stringify({ ...p, meta: 'dez' }),
    JSON.stringify({ ...p, jogadores: [] }),
    JSON.stringify(semContador),
    JSON.stringify(historicoRuim),
  ]) {
    const m = memoria(ruim)
    expect(carregar(m), ruim).toEqual({ partida: null, descartada: true })
    expect(carregar(m)).toEqual({ partida: null, descartada: false })
  }
})

test('armazenamento cheio devolve false', () => {
  const cheio = { ...memoria(), setItem() { throw new Error('QuotaExceeded') } }
  expect(salvar(partida(), cheio)).toBe(false)
})
