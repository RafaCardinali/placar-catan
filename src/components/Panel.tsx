import { useEffect, useRef } from 'react'
import { colorStyle } from '../colors'
import { canChange, canUpgradeToCity, change, pointSources, rulesFor, total, upgradeToCity } from '../rules/match'
import type { Counter, Match, Player } from '../rules/types'
import { HOLDER_LABEL, pointsText } from '../texts'
import { Honeycomb } from './Honeycomb'
import { Icon } from './Icon'
import { TouchButton } from './TouchButton'

export type Dispatch = (action: (m: Match) => Match) => void

/** Counters that turn straight into points; the others are contested or informative. */
const DIRECT: Counter[] = ['settlements', 'cities', 'cards']

export function Panel({ match, player, dispatch, flipped, currentRow }: {
  match: Match; player: Player; dispatch: Dispatch; flipped?: boolean; currentRow?: number
}) {
  const current = useRef<HTMLLIElement>(null)
  // The braces matter: scrollIntoView returns a promise, which React would take for a cleanup function.
  useEffect(() => { current.current?.scrollIntoView({ block: 'nearest' }) }, [currentRow])

  const { id, name, color } = player
  const { state, mode, goal } = match
  const rules = rulesFor(mode)
  const sum = total(match, id)
  const sources = pointSources(match, id)
  const reached = sum >= goal

  return (
    <section
      className={`panel ${flipped ? 'flipped' : ''} ${reached ? 'reached' : ''}`}
      style={colorStyle(color)} aria-label={name}
    >
      <div className="panel-body">
        <div className="summary">
          <h2 className="name">{name}</h2>
          <p className="total" aria-label={pointsText(sum)}><span key={sum}>{sum}</span></p>
          <Honeycomb sources={sources} goal={goal} mode={mode} />
          {reached && <p className="goal-badge">★ Atingiu a meta</p>}
          <TouchButton
            className="upgrade" disabled={!canUpgradeToCity(match, id)}
            onPress={() => dispatch((m) => upgradeToCity(m, id))}
          >
            <Icon name="cities" /> Virou cidade
          </TouchButton>
        </div>
        <ul className="rows">
          {rules.counters.map((d, i) => {
            const value = state.counters[id][d.id]!
            const earned = sources.find((s) => s.source === d.id)?.points
            const note = state.holders[d.id] === id ? `★ ${HOLDER_LABEL[d.id]}`
              : d.id === 'progress' ? `Mão de até ${rules.handLimit!(state, id)} cartas` : null
            return (
              <li
                key={d.id} ref={i === currentRow ? current : undefined}
                className={`row ${DIRECT.includes(d.id) ? 'direct' : 'contested'} ${i === currentRow ? 'current' : ''}`}
              >
                <Icon name={d.id} />
                <span className="label">{d.label}{note && <small>{note}</small>}</span>
                <TouchButton
                  className="step" label={`Tirar 1 de ${d.label.toLowerCase()} de ${name}`}
                  disabled={!canChange(match, id, d.id, -1)} onPress={() => dispatch((m) => change(m, id, d.id, -1))}
                >−</TouchButton>
                <output className="value">{value}</output>
                <TouchButton
                  className="step" label={`Somar 1 em ${d.label.toLowerCase()} de ${name}`}
                  disabled={!canChange(match, id, d.id, 1)} onPress={() => dispatch((m) => change(m, id, d.id, 1))}
                >+</TouchButton>
                <span className="earned" aria-label={earned === undefined ? undefined : `rende ${pointsText(earned)}`}>
                  {earned ? `+${earned}` : ''}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
