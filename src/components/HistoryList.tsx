import type { Match } from '../rules/types'
import { describeAction } from '../texts'

/** Newest action first. */
export function HistoryList({ match }: { match: Match }) {
  if (match.history.length === 0) return <p>Nenhum ponto lançado ainda.</p>
  return (
    <ol className="history" tabIndex={0} aria-label="Jogadas, da mais recente para a mais antiga">
      {match.history.map((a, i) => (
        <li key={i}>
          <time>{new Date(a.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</time>
          {describeAction(match, a)}
        </li>
      )).reverse()}
    </ol>
  )
}
