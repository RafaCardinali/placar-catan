import { useState } from 'react'
import { COLORS, colorStyle } from '../colors'
import { createMatch } from '../rules/match'
import type { Match, Mode, PieceColor, Player } from '../rules/types'
import { MODE_NAME } from '../texts'

const DUEL_GOALS = [
  { goal: 7, name: 'Introdutório' }, { goal: 12, name: 'Temático' }, { goal: 13, name: 'Duelo dos Príncipes' },
]
const MIN_GOAL = 3
const MAX_GOAL = 20
const ALL_COLORS = Object.keys(COLORS) as PieceColor[]

export function NewMatch({ mode, onStart, onBack }: {
  mode: Mode; onStart: (m: Match) => void; onBack: () => void
}) {
  const [count, setCount] = useState(mode === 'duel' ? 2 : 4)
  const [seats, setSeats] = useState<Player[]>(
    (['red', 'blue', 'white', 'orange'] as PieceColor[]).map((color, i) => ({ id: `p${i + 1}`, name: '', color })),
  )
  const [goal, setGoal] = useState(mode === 'duel' ? 7 : 10)
  const players = seats.slice(0, count)

  const pickColor = (i: number, color: PieceColor) => setSeats((all) => {
    // Color already taken: the two players swap.
    const owner = all.findIndex((s) => s.color === color)
    return all.map((s, k) => (k === i ? { ...s, color } : k === owner ? { ...s, color: all[i].color } : s))
  })

  return (
    <main className="page">
      <form className="setup" onSubmit={(e) => {
        e.preventDefault()
        onStart(createMatch(mode, players.map((p, i) => ({ ...p, name: p.name.trim() || `Jogador ${i + 1}` })), goal))
      }}>
        <h1>{MODE_NAME[mode]}</h1>
        <section>
          {mode === 'base' && (
            <fieldset className="options">
              <legend>Quantos jogam</legend>
              {[3, 4].map((n) => (
                <label key={n}><input type="radio" name="count" checked={count === n} onChange={() => setCount(n)} /><span>{n} jogadores</span></label>
              ))}
            </fieldset>
          )}
          <h2>Jogadores</h2>
          <ol className="seats">
            {players.map((p, i) => (
              <li key={p.id} style={colorStyle(p.color)}>
                <label className="name-field">
                  <span>Jogador {i + 1}</span>
                  <input
                    type="text" value={p.name} maxLength={14} placeholder="Nome" autoComplete="off"
                    onChange={(e) => setSeats((all) => all.map((s, k) => (k === i ? { ...s, name: e.target.value } : s)))}
                  />
                </label>
                <fieldset className="color-options">
                  <legend className="sr-only">Cor do jogador {i + 1}</legend>
                  {ALL_COLORS.map((color) => (
                    <label key={color} style={colorStyle(color)} title={COLORS[color]}>
                      <input type="radio" name={`color-${p.id}`} checked={p.color === color} onChange={() => pickColor(i, color)} aria-label={COLORS[color]} />
                      <span />
                    </label>
                  ))}
                </fieldset>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2>Meta de pontos</h2>
          {mode === 'duel' && (
            <fieldset className="options">
              <legend className="sr-only">Tipo de partida</legend>
              {DUEL_GOALS.map((g) => (
                <label key={g.goal}><input type="radio" name="goal" checked={goal === g.goal} onChange={() => setGoal(g.goal)} /><span>{g.name} <b>{g.goal}</b></span></label>
              ))}
            </fieldset>
          )}
          <div className="goal-stepper">
            <button type="button" aria-label="Diminuir a meta" disabled={goal <= MIN_GOAL} onClick={() => setGoal((g) => g - 1)}>−</button>
            <output aria-label="Meta">{goal}</output>
            <button type="button" aria-label="Aumentar a meta" disabled={goal >= MAX_GOAL} onClick={() => setGoal((g) => g + 1)}>+</button>
          </div>
          <div className="actions">
            <button type="submit" className="primary">Começar partida</button>
            <button type="button" onClick={onBack}>Voltar</button>
          </div>
        </section>
      </form>
    </main>
  )
}
