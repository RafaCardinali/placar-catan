import { colorStyle } from '../colors'
import { Honeycomb } from '../components/Honeycomb'
import type { Dispatch } from '../components/Panel'
import { createMatch, pointSources, reopen, rulesFor, total } from '../rules/match'
import type { Match } from '../rules/types'
import { pointsText } from '../texts'

export function Final({ match, dispatch, onExit }: { match: Match; dispatch: Dispatch; onExit: () => void }) {
  const { mode, goal, winner, state } = match
  const ranking = [...match.players].sort((a, b) =>
    Number(b.id === winner) - Number(a.id === winner) || total(match, b.id) - total(match, a.id))
  const champion = match.players.find((p) => p.id === winner)
  return (
    <main className="page">
      <h1 className="final-title">
        {champion ? `${champion.name} venceu com ${pointsText(total(match, champion.id))}` : 'Placar final'}
      </h1>
      <div className="scroll-x">
        <table className="breakdown">
          <thead>
            <tr>
              <td />
              {ranking.map((p) => (
                <th key={p.id} scope="col" style={colorStyle(p.color)}>
                  <span>{p.name}</span><b>{total(match, p.id)}</b>
                  <Honeycomb sources={pointSources(match, p.id)} goal={goal} mode={mode} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rulesFor(mode).counters.map((d) => (
              <tr key={d.id}>
                <th scope="row">{d.label}</th>
                {ranking.map((p) => {
                  const earned = pointSources(match, p.id).find((s) => s.source === d.id)?.points ?? 0
                  return <td key={p.id}>{state.counters[p.id][d.id]}{earned > 0 && <b> +{earned}</b>}</td>
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>O número é a contagem; o que vem com + são os pontos de vitória que ela rendeu.</p>
      <div className="actions">
        <button type="button" className="primary" onClick={() => dispatch((m) => createMatch(m.mode, m.players, m.goal))}>Nova partida com os mesmos jogadores</button>
        <button type="button" onClick={() => dispatch(reopen)}>Voltar para a partida</button>
        <button type="button" onClick={onExit}>Ir para o início</button>
      </div>
    </main>
  )
}
