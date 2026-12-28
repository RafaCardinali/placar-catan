import { describe, expect, test } from 'vitest'
import { donoDoBonus } from './bonus'
import {
  aguardandoAviso, continuar, criarPartida, desfazer, encerrar, mudar, podeVirarCidade,
  reabrir, total, virarCidade, parcelas, regrasDe,
} from './partida'
import type { Contador, Partida } from './tipos'

const jogadores = (n: number) =>
  ['ana', 'bia', 'caio', 'davi'].slice(0, n).map((id) => ({ id, nome: id, cor: 'azul' as const }))
const classico = (n = 3, meta = 10) => criarPartida('classico', jogadores(n), meta)
const duelo = (meta = 7) => criarPartida('duelo', jogadores(2), meta)

/** Leva o contador até o valor, um toque por vez, como na tela. */
function ate(p: Partida, id: string, c: Contador, valor: number): Partida {
  while (p.estado.contadores[id][c]! < valor) p = mudar(p, id, c, 1)
  while (p.estado.contadores[id][c]! > valor) p = mudar(p, id, c, -1)
  return p
}

describe('CATAN normal', () => {
  test('começa com 2 aldeias, estrada 1 e 2 pontos', () => {
    const p = classico()
    expect(p.estado.contadores.ana).toEqual({ aldeias: 2, cidades: 0, estrada: 1, cavaleiros: 0, cartas: 0 })
    expect(total(p, 'ana')).toBe(2)
  })

  test('critério 1: 2 aldeias, 2 cidades e a maior estrada somam 8', () => {
    let p = ate(classico(), 'ana', 'cidades', 2)
    p = ate(p, 'ana', 'estrada', 5)
    expect(total(p, 'ana')).toBe(8)
    expect(parcelas(p, 'ana').filter((x) => x.pontos > 0)).toEqual([
      { origem: 'aldeias', pontos: 2 }, { origem: 'cidades', pontos: 4 }, { origem: 'estrada', pontos: 2 },
    ])
  })

  test('critério 2: empate na estrada mantém a dona; ultrapassar toma', () => {
    let p = ate(classico(), 'ana', 'estrada', 4)
    expect(p.estado.donos.estrada).toBe(null)
    p = ate(p, 'ana', 'estrada', 5)
    p = ate(p, 'bia', 'estrada', 5)
    expect(p.estado.donos.estrada).toBe('ana')
    p = ate(p, 'bia', 'estrada', 6)
    expect(p.estado.donos.estrada).toBe('bia')
    expect(total(p, 'ana')).toBe(2)
    expect(total(p, 'bia')).toBe(4)
  })

  test('critério 3: estrada quebrada com empate entre os outros fica sem dono', () => {
    let p = ate(classico(), 'ana', 'estrada', 6)
    p = ate(p, 'bia', 'estrada', 5)
    p = ate(p, 'caio', 'estrada', 5)
    p = ate(p, 'ana', 'estrada', 4)
    expect(p.estado.donos.estrada).toBe(null)
    p = ate(p, 'caio', 'estrada', 6)
    expect(p.estado.donos.estrada).toBe('caio')
  })

  test('estrada quebrada passa o bônus para a única maior', () => {
    let p = ate(classico(), 'ana', 'estrada', 7)
    p = ate(p, 'bia', 'estrada', 5)
    p = ate(p, 'ana', 'estrada', 3)
    expect(p.estado.donos.estrada).toBe('bia')
  })

  test('ninguém com 5 deixa o bônus sem dono', () => {
    const p = ate(ate(classico(), 'ana', 'estrada', 5), 'ana', 'estrada', 4)
    expect(p.estado.donos.estrada).toBe(null)
  })

  test('critério 4: maior exército com 3, tomado só com 4', () => {
    let p = ate(classico(), 'ana', 'cavaleiros', 2)
    expect(p.estado.donos.cavaleiros).toBe(null)
    p = ate(p, 'ana', 'cavaleiros', 3)
    p = ate(p, 'bia', 'cavaleiros', 3)
    expect(p.estado.donos.cavaleiros).toBe('ana')
    p = ate(p, 'bia', 'cavaleiros', 4)
    expect(p.estado.donos.cavaleiros).toBe('bia')
  })

  test('critério 5: virar cidade troca a peça e soma 1', () => {
    const p = virarCidade(classico(), 'ana')
    expect(p.estado.contadores.ana).toMatchObject({ aldeias: 1, cidades: 1 })
    expect(total(p, 'ana')).toBe(3)
  })

  test('virar cidade não faz nada sem aldeias ou com 4 cidades', () => {
    const semAldeias = ate(classico(), 'ana', 'aldeias', 0)
    expect(podeVirarCidade(semAldeias, 'ana')).toBe(false)
    expect(virarCidade(semAldeias, 'ana')).toBe(semAldeias)
    const cheio = ate(classico(), 'ana', 'cidades', 4)
    expect(podeVirarCidade(cheio, 'ana')).toBe(false)
    expect(virarCidade(cheio, 'ana')).toBe(cheio)
  })

  test('contadores respeitam os limites', () => {
    const maximos = { aldeias: 5, cidades: 4, estrada: 15, cavaleiros: 14, cartas: 5 }
    for (const [c, max] of Object.entries(maximos) as [Contador, number][]) {
      let p = ate(classico(3, 20), 'ana', c, max)
      expect(mudar(p, 'ana', c, 1)).toBe(p)
      p = ate(p, 'ana', c, 0)
      expect(mudar(p, 'ana', c, -1)).toBe(p)
    }
  })

  test('cartas reveladas valem 1 cada', () => {
    expect(total(ate(classico(), 'ana', 'cartas', 2), 'ana')).toBe(4)
  })
})

describe('CATAN Duelo', () => {
  test('critério 6: vantagem exige 3 e ser maior; empate tira de quem tinha', () => {
    for (const c of ['comercio', 'forca'] as const) {
      let p = ate(duelo(), 'bia', c, 1)
      p = ate(p, 'ana', c, 2)
      expect(total(p, 'ana')).toBe(2)
      p = ate(ate(p, 'bia', c, 2), 'ana', c, 3)
      expect(total(p, 'ana')).toBe(3)
      p = ate(p, 'bia', c, 3)
      expect([total(p, 'ana'), total(p, 'bia')]).toEqual([2, 2])
      p = ate(p, 'ana', c, 4)
      expect([total(p, 'ana'), total(p, 'bia')]).toEqual([3, 2])
      p = ate(p, 'bia', c, 5)
      expect([total(p, 'ana'), total(p, 'bia')]).toEqual([2, 3])
    }
  })

  test('habilidade destaca quem lidera, sem mínimo, e não vale ponto', () => {
    let p = ate(duelo(), 'ana', 'habilidade', 1)
    expect(p.estado.donos.habilidade).toBe('ana')
    expect(total(p, 'ana')).toBe(2)
    p = ate(p, 'bia', 'habilidade', 1)
    expect(p.estado.donos.habilidade).toBe(null)
  })

  test('critério 7: 2 de progresso dão mão de 5', () => {
    const p = ate(duelo(), 'ana', 'progresso', 2)
    expect(regrasDe('duelo').limiteDaMao!(p.estado, 'ana')).toBe(5)
    expect(regrasDe('duelo').limiteDaMao!(p.estado, 'bia')).toBe(3)
  })

  test('cidade vale 2 e pontos em cartas somam direto', () => {
    const p = ate(virarCidade(duelo(), 'ana'), 'ana', 'cartas', 3)
    expect(total(p, 'ana')).toBe(6)
  })
})

describe('desfazer, aviso e fim', () => {
  test('critério 8: desfazer devolve o bônus à dona anterior', () => {
    let p = ate(ate(classico(), 'ana', 'estrada', 5), 'bia', 'estrada', 6)
    expect(p.estado.donos.estrada).toBe('bia')
    p = desfazer(p)
    expect(p.estado.donos.estrada).toBe('ana')
    expect(p.estado.contadores.bia.estrada).toBe(5)
  })

  test('desfaz até o início e para', () => {
    const inicio = classico()
    let p = virarCidade(ate(inicio, 'ana', 'estrada', 5), 'bia')
    while (p.historico.length) p = desfazer(p)
    expect(p.estado).toEqual(inicio.estado)
    expect(desfazer(p)).toBe(p)
  })

  test('avisa na meta; depois de continuar só volta se cair e atingir de novo', () => {
    let p = ate(classico(3, 5), 'ana', 'cartas', 3)
    expect(aguardandoAviso(p)).toBe('ana')
    p = continuar(p, 'ana')
    expect(aguardandoAviso(p)).toBe(null)
    p = mudar(p, 'ana', 'cartas', 1)
    expect(aguardandoAviso(p)).toBe(null)
    p = ate(p, 'ana', 'cartas', 2)
    p = ate(p, 'ana', 'cartas', 3)
    expect(aguardandoAviso(p)).toBe('ana')
  })

  test('avisa quem chega à meta porque o bônus mudou de dono sem tocar em nada', () => {
    let p = ate(classico(3, 6), 'bia', 'estrada', 5)
    p = ate(p, 'ana', 'estrada', 6)
    p = ate(p, 'bia', 'cartas', 2)
    expect(aguardandoAviso(p)).toBe(null)
    p = ate(p, 'ana', 'estrada', 4)
    expect(aguardandoAviso(p)).toBe('bia')
  })

  test('dois na meta: avisa um de cada vez', () => {
    let p = ate(classico(3, 3), 'ana', 'cartas', 1)
    p = ate(p, 'bia', 'cartas', 1)
    p = continuar(p, 'ana')
    expect(aguardandoAviso(p)).toBe('bia')
    expect(aguardandoAviso(continuar(p, 'bia'))).toBe(null)
  })

  test('encerrar guarda o vencedor e reabrir volta ao jogo', () => {
    const p = encerrar(classico(), 'ana')
    expect(p.encerrada).toBe(true)
    expect(p.vencedor).toBe('ana')
    expect(aguardandoAviso(p)).toBe(null)
    expect(reabrir(p)).toMatchObject({ encerrada: false, vencedor: null })
  })
})

test('donoDoBonus com todos zerados não tem dono', () => {
  expect(donoDoBonus({ a: 0, b: 0 }, null, 3)).toBe(null)
})
