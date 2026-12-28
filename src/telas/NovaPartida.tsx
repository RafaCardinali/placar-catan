import { useState } from 'react'
import { CORES, estiloCor } from '../cores'
import { criarPartida } from '../regras/partida'
import type { Cor, Jogador, Modo, Partida } from '../regras/tipos'
import { NOME_DO_JOGO } from '../textos'

const METAS_DUELO = [
  { meta: 7, nome: 'Introdutório' }, { meta: 12, nome: 'Temático' }, { meta: 13, nome: 'Duelo dos Príncipes' },
]
export const META_MIN = 3
export const META_MAX = 20
const TODAS = Object.keys(CORES) as Cor[]

export function NovaPartida({ modo, aoComecar, aoVoltar }: {
  modo: Modo; aoComecar: (p: Partida) => void; aoVoltar: () => void
}) {
  const [quantos, setQuantos] = useState(modo === 'duelo' ? 2 : 4)
  const [lugares, setLugares] = useState<Jogador[]>(
    (['vermelho', 'azul', 'branco', 'laranja'] as Cor[]).map((cor, i) => ({ id: `j${i + 1}`, nome: '', cor })),
  )
  const [meta, setMeta] = useState(modo === 'duelo' ? 7 : 10)
  const jogando = lugares.slice(0, quantos)

  const trocarCor = (i: number, cor: Cor) => setLugares((ls) => {
    // Cor já usada: os dois jogadores trocam entre si.
    const dono = ls.findIndex((l) => l.cor === cor)
    return ls.map((l, k) => (k === i ? { ...l, cor } : k === dono ? { ...l, cor: ls[i].cor } : l))
  })

  return (
    <main className="folha">
      <form onSubmit={(e) => {
        e.preventDefault()
        aoComecar(criarPartida(modo, jogando.map((j, i) => ({ ...j, nome: j.nome.trim() || `Jogador ${i + 1}` })), meta))
      }}>
        <h1>{NOME_DO_JOGO[modo]}</h1>
        {modo === 'classico' && (
          <fieldset className="opcoes">
            <legend>Quantos jogam</legend>
            {[3, 4].map((n) => (
              <label key={n}><input type="radio" name="quantos" checked={quantos === n} onChange={() => setQuantos(n)} /><span>{n} jogadores</span></label>
            ))}
          </fieldset>
        )}
        <h2>Jogadores</h2>
        <ol className="lugares">
          {jogando.map((j, i) => (
            <li key={j.id} style={estiloCor(j.cor)}>
              <label className="campo-nome">
                <span>Jogador {i + 1}</span>
                <input
                  type="text" value={j.nome} maxLength={14} placeholder="Nome" autoComplete="off"
                  onChange={(e) => setLugares((ls) => ls.map((l, k) => (k === i ? { ...l, nome: e.target.value } : l)))}
                />
              </label>
              <fieldset className="cores">
                <legend className="so-leitor">Cor do jogador {i + 1}</legend>
                {TODAS.map((cor) => (
                  <label key={cor} style={estiloCor(cor)} title={CORES[cor]}>
                    <input type="radio" name={`cor-${j.id}`} checked={j.cor === cor} onChange={() => trocarCor(i, cor)} aria-label={CORES[cor]} />
                    <span />
                  </label>
                ))}
              </fieldset>
            </li>
          ))}
        </ol>
        <h2>Meta de pontos</h2>
        {modo === 'duelo' && (
          <fieldset className="opcoes">
            <legend className="so-leitor">Tipo de partida</legend>
            {METAS_DUELO.map((m) => (
              <label key={m.meta}><input type="radio" name="meta" checked={meta === m.meta} onChange={() => setMeta(m.meta)} /><span>{m.nome} <b>{m.meta}</b></span></label>
            ))}
          </fieldset>
        )}
        <div className="ajuste-meta">
          <button type="button" aria-label="Diminuir a meta" disabled={meta <= META_MIN} onClick={() => setMeta((m) => m - 1)}>−</button>
          <output aria-label="Meta">{meta}</output>
          <button type="button" aria-label="Aumentar a meta" disabled={meta >= META_MAX} onClick={() => setMeta((m) => m + 1)}>+</button>
        </div>
        <div className="acoes">
          <button type="submit" className="principal">Começar partida</button>
          <button type="button" onClick={aoVoltar}>Voltar</button>
        </div>
      </form>
    </main>
  )
}
