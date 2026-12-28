import { useState, type ReactNode } from 'react'
import { colorStyle } from '../colors'
import { Dialog } from '../components/Dialog'
import { Icon } from '../components/Icon'
import { Panel, type Dispatch } from '../components/Panel'
import { TouchButton } from '../components/TouchButton'
import { useIsPhone, useWakeLock } from '../hooks'
import { finish, keepPlaying, pendingGoal, total, undo } from '../rules/match'
import type { Counter, Match } from '../rules/types'
import { HOLDER_LABEL, describeAction, labelOf, pointsText } from '../texts'

const COMPARED: Counter[] = ['trade', 'strength', 'skill', 'progress']

export function Play({ match, dispatch, faceToFace, onFaceToFaceChange, onRotate, themePicker, onExit }: {
  match: Match; dispatch: Dispatch; faceToFace: boolean; onFaceToFaceChange: (v: boolean) => void
  onRotate: () => void; themePicker: ReactNode; onExit: () => void
}) {
  useWakeLock()
  const isPhone = useIsPhone()
  const [selected, setSelected] = useState(match.players[0].id)
  // Remembers which side of the table opened the menu, so it faces whoever tapped.
  const [open, setOpen] = useState<{ what: 'menu' | 'history'; flipped: boolean } | null>(null)

  const { players, mode, goal, history, state } = match
  // In the duel, with everyone facing the same way, both panels sit side by side.
  const topCount = mode === 'duel' && faceToFace ? 1 : 2
  const isFlipped = (i: number) => !isPhone && faceToFace && i < topCount
  const pendingId = pendingGoal(match)
  const pendingIndex = players.findIndex((p) => p.id === pendingId)

  const bar = (flipped: boolean) => (
    <div className={flipped ? 'bar flipped' : 'bar'}>
      <TouchButton disabled={!history.length} onPress={() => dispatch(undo)}><Icon name="undo" /> Desfazer</TouchButton>
      <span className="last-action">{history.length ? describeAction(match, history.at(-1)!) : 'Toque em + para pontuar'}</span>
      <span className="goal">Meta <b>{goal}</b></span>
      {!isPhone && <TouchButton label="Girar a tela" onPress={onRotate}><Icon name="rotate" /></TouchButton>}
      <TouchButton label="Menu" onPress={() => setOpen({ what: 'menu', flipped })}><Icon name="menu" /></TouchButton>
    </div>
  )
  const panel = (i: number) => (
    <Panel key={players[i].id} match={match} player={players[i]} dispatch={dispatch} flipped={isFlipped(i)} />
  )

  return (
    <>
      {isPhone ? (
        <main className="phone">
          <div className="tabs" role="tablist" aria-label="Jogadores">
            {players.map((p) => (
              <button
                key={p.id} type="button" role="tab" aria-selected={p.id === selected} style={colorStyle(p.color)}
                aria-label={`${p.name}, ${pointsText(total(match, p.id))}`} onClick={() => setSelected(p.id)}
              >
                <span>{p.name}</span><b>{total(match, p.id)}</b>
              </button>
            ))}
          </div>
          {mode === 'duel' && (
            <table className="comparison">
              <tbody>
                {COMPARED.map((c) => (
                  <tr key={c}>
                    {players.map((p, i) => {
                      const holds = state.holders[c] === p.id
                      const value = state.counters[p.id][c]
                      const cell = (
                        <td key={p.id} aria-label={`${p.name}: ${value}${holds ? `, ${HOLDER_LABEL[c]}` : ''}`}>
                          {value}{holds && ' ★'}
                        </td>
                      )
                      return i === 0 ? [cell, <th key="label" scope="row">{labelOf(mode, c)}</th>] : cell
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {panel(Math.max(0, players.findIndex((p) => p.id === selected)))}
          {bar(false)}
        </main>
      ) : (
        <main className="table">
          <div className="side">{players.slice(0, topCount).map((_, i) => panel(i))}</div>
          {faceToFace && <div className="strip">{bar(false)}{bar(true)}</div>}
          {players.length > topCount && (
            <div className="side">{players.slice(topCount).map((_, i) => panel(i + topCount))}</div>
          )}
          {!faceToFace && <div className="strip">{bar(false)}</div>}
        </main>
      )}

      {pendingId && (
        <Dialog
          key={pendingId} title={`${players[pendingIndex].name} chegou a ${pointsText(total(match, pendingId))}`}
          flipped={isFlipped(pendingIndex)} onClose={() => dispatch((m) => keepPlaying(m, pendingId))}
        >
          <p>A vitória vale no turno do próprio jogador. Se for a vez de {players[pendingIndex].name}, a partida acabou.</p>
          <div className="actions">
            <button type="button" className="primary" onClick={() => dispatch((m) => finish(m, pendingId))}>Encerrar partida</button>
            <button type="button" onClick={() => dispatch((m) => keepPlaying(m, pendingId))}>Continuar</button>
          </div>
        </Dialog>
      )}

      {!pendingId && open?.what === 'menu' && (
        <Dialog title="Partida" flipped={open.flipped} onClose={() => setOpen(null)}>
          {themePicker}
          <div className="actions">
            <button type="button" onClick={() => setOpen({ ...open, what: 'history' })}>Ver histórico</button>
            {!isPhone && (
              <button type="button" onClick={() => { onFaceToFaceChange(!faceToFace); setOpen(null) }}>
                {faceToFace ? 'Virar todos para o mesmo lado' : 'Virar cada painel para o seu jogador'}
              </button>
            )}
            <button type="button" onClick={() => dispatch((m) => finish(m, null))}>Encerrar partida</button>
            <button type="button" onClick={onExit}>Ir para o início</button>
            <button type="button" className="primary" onClick={() => setOpen(null)}>Voltar para a partida</button>
          </div>
        </Dialog>
      )}
      {!pendingId && open?.what === 'history' && (
        <Dialog title="Histórico" flipped={open.flipped} onClose={() => setOpen(null)}>
          {history.length === 0 ? <p>Nenhum ponto lançado ainda.</p> : (
            <ol className="history" tabIndex={0}>
              {history.map((a, i) => (
                <li key={i}>
                  <time>{new Date(a.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</time>
                  {describeAction(match, a)}
                </li>
              )).reverse()}
            </ol>
          )}
          <div className="actions"><button type="button" className="primary" onClick={() => setOpen(null)}>Fechar</button></div>
        </Dialog>
      )}
    </>
  )
}
