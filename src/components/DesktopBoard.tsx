import { useScoringKeys } from '../keyboard'
import { undo } from '../rules/match'
import type { Match } from '../rules/types'
import { MODE_NAME, describeAction } from '../texts'
import { HistoryList } from './HistoryList'
import { Icon } from './Icon'
import { Panel, type Dispatch } from './Panel'
import { TouchButton } from './TouchButton'

const SHORTCUTS = [
  { keys: ['←', '→'], text: 'Escolher jogador' },
  { keys: ['↑', '↓'], text: 'Escolher contagem' },
  { keys: ['+', '−'], text: 'Somar ou tirar 1' },
  { keys: ['C'], text: 'Virou cidade' },
  { keys: ['Ctrl', 'Z'], text: 'Desfazer' },
]

export function DesktopBoard({ match, dispatch, onMenu }: {
  match: Match; dispatch: Dispatch; onMenu: () => void
}) {
  const cursor = useScoringKeys(match, dispatch)
  const { mode, goal, players, history } = match
  return (
    <main className="desktop" data-count={players.length}>
      <header className="bar">
        <h1>{MODE_NAME[mode]}</h1>
        <span className="goal">Meta <b>{goal}</b></span>
        <span className="last-action">{history.length ? describeAction(match, history.at(-1)!) : 'Clique em + para pontuar'}</span>
        <TouchButton disabled={!history.length} onPress={() => dispatch(undo)}><Icon name="undo" /> Desfazer</TouchButton>
        <TouchButton onPress={onMenu}><Icon name="menu" /> Menu</TouchButton>
      </header>
      <div className="columns">
        {players.map((p, i) => (
          <Panel
            key={p.id} match={match} player={p} dispatch={dispatch}
            currentRow={cursor?.player === i ? cursor.row : undefined}
          />
        ))}
      </div>
      <aside className="sidebar">
        <h2>Histórico</h2>
        <HistoryList match={match} />
        <h2>Atalhos</h2>
        <dl className="shortcuts">
          {SHORTCUTS.map((s) => (
            <div key={s.text}>
              <dt>{s.keys.map((k) => <kbd key={k}>{k}</kbd>)}</dt>
              <dd>{s.text}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </main>
  )
}
