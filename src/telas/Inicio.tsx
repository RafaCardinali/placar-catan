import { useState, type ReactNode } from 'react'
import { Dialogo } from '../componentes/Dialogo'
import { estiloCor } from '../cores'
import { total } from '../regras/partida'
import type { Modo, Partida } from '../regras/tipos'
import { NOME_DO_JOGO } from '../textos'

export function Inicio({ emAndamento, aoContinuar, aoCriar, temas }: {
  temas: ReactNode; emAndamento: Partida | null; aoContinuar: () => void; aoCriar: (modo: Modo) => void
}) {
  const [confirmar, setConfirmar] = useState<Modo | null>(null)
  const escolher = (modo: Modo) => (emAndamento ? setConfirmar(modo) : aoCriar(modo))
  return (
    <main className="folha inicio">
      <img src="./icone.svg" alt="" className="marca" />
      <h1>Placar CATAN</h1>
      <p>Todos os pontos da mesa, e de onde cada um veio.</p>
      {emAndamento && (
        <button type="button" className="retomar" onClick={aoContinuar}>
          <strong>Continuar partida</strong>
          <span>{NOME_DO_JOGO[emAndamento.modo]}, meta {emAndamento.meta}</span>
          <span className="fichas">
            {emAndamento.jogadores.map((j) => (
              <span key={j.id} className="ficha" style={estiloCor(j.cor)}>{j.nome} <b>{total(emAndamento, j.id)}</b></span>
            ))}
          </span>
        </button>
      )}
      <h2>Nova partida</h2>
      <div className="jogos">
        <button type="button" onClick={() => escolher('classico')}><strong>CATAN</strong><span>3 ou 4 jogadores</span></button>
        <button type="button" onClick={() => escolher('duelo')}><strong>CATAN Duelo</strong><span>2 jogadores</span></button>
      </div>
      {temas}
      {confirmar && (
        <Dialogo titulo="Começar outra partida?" aoFechar={() => setConfirmar(null)}>
          <p>A partida em andamento será apagada quando a nova começar.</p>
          <div className="acoes">
            <button type="button" className="principal" onClick={() => aoCriar(confirmar)}>Começar outra</button>
            <button type="button" onClick={() => setConfirmar(null)}>Manter a atual</button>
          </div>
        </Dialogo>
      )}
    </main>
  )
}
