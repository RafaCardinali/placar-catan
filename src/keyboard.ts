import { useEffect, useRef, useState } from 'react'
import type { Dispatch } from './components/Panel'
import { change, rulesFor, undo, upgradeToCity } from './rules/match'
import type { Match } from './rules/types'

/** The player and counter that the keyboard acts on. */
export interface Cursor { player: number; row: number }

const START: Cursor = { player: 0, row: 0 }
const MOVES: Record<string, Cursor> = {
  ArrowLeft: { player: -1, row: 0 }, ArrowRight: { player: 1, row: 0 },
  ArrowUp: { player: 0, row: -1 }, ArrowDown: { player: 0, row: 1 },
}

/** Returns the new cursor, or null when the key is not an arrow. */
export function moveCursor(cursor: Cursor | null, key: string, players: number, rows: number): Cursor | null {
  const move = MOVES[key]
  if (!move) return null
  if (!cursor) return START
  return {
    player: (cursor.player + move.player + players) % players,
    row: (cursor.row + move.row + rows) % rows,
  }
}

/** Scores the match with the keyboard. The cursor stays hidden until the first key is used. */
export function useScoringKeys(match: Match, dispatch: Dispatch): Cursor | null {
  const [cursor, setCursor] = useState<Cursor | null>(null)
  // The listener reads the latest values through a ref, so it is attached only once.
  const latest = useRef({ match, dispatch, cursor })
  latest.current = { match, dispatch, cursor }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || document.querySelector('dialog[open]')) return
      const { match, dispatch, cursor } = latest.current
      const key = e.key.toLowerCase()
      if (e.ctrlKey || e.metaKey) {
        if (key === 'z' && !e.shiftKey && !e.altKey) { e.preventDefault(); dispatch(undo) }
        return
      }
      if (e.altKey) return
      // Arrows scroll the history while it is focused.
      if (key.startsWith('arrow') && (e.target as Element).closest?.('.history')) return

      const { counters } = rulesFor(match.mode)
      const moved = moveCursor(cursor, e.key, match.players.length, counters.length)
      if (moved) { e.preventDefault(); setCursor(moved); return }

      const delta = key === '+' || key === '=' ? 1 : key === '-' ? -1 : 0
      if (!delta && key !== 'c') return
      e.preventDefault()
      // Nothing is selected yet: show where the selection is instead of changing it blindly.
      if (!cursor) { setCursor(START); return }
      const { id } = match.players[cursor.player]
      if (delta) dispatch((m) => change(m, id, counters[cursor.row].id, delta))
      else if (!e.repeat) dispatch((m) => upgradeToCity(m, id))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return cursor
}
