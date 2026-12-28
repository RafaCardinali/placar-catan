import { useState, type ReactNode } from 'react'
import { colorStyle } from '../colors'
import { Dialog } from '../components/Dialog'
import { total } from '../rules/match'
import type { Match, Mode } from '../rules/types'
import { MODE_NAME } from '../texts'

export function Home({ ongoing, onResume, onCreate, settings }: {
  ongoing: Match | null; onResume: () => void; onCreate: (mode: Mode) => void; settings: ReactNode
}) {
  const [confirming, setConfirming] = useState<Mode | null>(null)
  const choose = (mode: Mode) => (ongoing ? setConfirming(mode) : onCreate(mode))
  return (
    <main className="page home">
      <section className="intro">
        <img src="./icon.svg" alt="" className="logo" />
        <h1>Placar CATAN</h1>
        <p>Todos os pontos da mesa, e de onde cada um veio.</p>
        {ongoing && (
          <button type="button" className="resume" onClick={onResume}>
            <strong>Continuar partida</strong>
            <span>{MODE_NAME[ongoing.mode]}, meta {ongoing.goal}</span>
            <span className="chips">
              {ongoing.players.map((p) => (
                <span key={p.id} className="chip" style={colorStyle(p.color)}>{p.name} <b>{total(ongoing, p.id)}</b></span>
              ))}
            </span>
          </button>
        )}
      </section>
      <section>
        <h2>Nova partida</h2>
        <div className="modes">
          <button type="button" onClick={() => choose('base')}><strong>{MODE_NAME.base}</strong><span>3 ou 4 jogadores</span></button>
          <button type="button" onClick={() => choose('duel')}><strong>{MODE_NAME.duel}</strong><span>2 jogadores</span></button>
        </div>
        {settings}
      </section>
      {confirming && (
        <Dialog title="Começar outra partida?" onClose={() => setConfirming(null)}>
          <p>A partida em andamento será apagada quando a nova começar.</p>
          <div className="actions">
            <button type="button" className="primary" onClick={() => onCreate(confirming)}>Começar outra</button>
            <button type="button" onClick={() => setConfirming(null)}>Manter a atual</button>
          </div>
        </Dialog>
      )}
    </main>
  )
}
