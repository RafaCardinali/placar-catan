type Values = Record<string, number>

function leaders(values: Values, minimum: number): string[] {
  const highest = Math.max(...Object.values(values))
  if (highest < minimum) return []
  return Object.keys(values).filter((id) => values[id] === highest)
}

/** The player alone in the lead with at least the minimum. A tie belongs to nobody. */
export function soleLeader(values: Values, minimum: number): string | null {
  const ids = leaders(values, minimum)
  return ids.length === 1 ? ids[0] : null
}

/** Same as `soleLeader`, but the current holder keeps the bonus on a tie. */
export function bonusHolder(values: Values, current: string | null, minimum: number): string | null {
  if (current !== null && leaders(values, minimum).includes(current)) return current
  return soleLeader(values, minimum)
}

export function valuesOf(
  counters: Record<string, Partial<Record<string, number>>>, counter: string,
): Values {
  return Object.fromEntries(Object.entries(counters).map(([id, c]) => [id, c[counter] ?? 0]))
}
