export type Mode = 'base' | 'duel'

export type Counter =
  | 'settlements' | 'cities' | 'cards'
  | 'road' | 'knights'
  | 'trade' | 'strength' | 'skill' | 'progress'

export type PieceColor = 'red' | 'blue' | 'white' | 'orange' | 'green' | 'brown'

export interface Player { id: string; name: string; color: PieceColor }

export type Counters = Partial<Record<Counter, number>>

export interface GameState {
  counters: Record<string, Counters>
  /** Who holds each bonus or advantage. Stored because it depends on the order of events. */
  holders: Partial<Record<Counter, string | null>>
  /** Players who reached the goal and chose to keep playing. */
  dismissed: string[]
}

export interface Action {
  playerId: string
  type: 'increase' | 'decrease' | 'upgradeToCity'
  counter: Counter
  /** Counter value after the action. */
  value: number
  time: number
  before: GameState
}

export interface Match {
  version: 1
  mode: Mode
  goal: number
  players: Player[]
  state: GameState
  history: Action[]
  finished: boolean
  winner: string | null
}

export interface CounterDef { id: Counter; label: string; max: number; initial: number }

/** Where victory points came from. */
export interface PointSource { source: Counter; points: number }

export interface Rules {
  mode: Mode
  counters: CounterDef[]
  computeHolders(state: GameState): GameState['holders']
  pointSources(state: GameState, id: string): PointSource[]
  handLimit?(state: GameState, id: string): number
}
