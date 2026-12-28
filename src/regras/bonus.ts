type Valores = Record<string, number>

function primeiros(valores: Valores, minimo: number): string[] {
  const maior = Math.max(...Object.values(valores))
  if (maior < minimo) return []
  return Object.keys(valores).filter((id) => valores[id] === maior)
}

/** Quem está sozinho na frente, com pelo menos o mínimo. Empate não é de ninguém. */
export function lider(valores: Valores, minimo: number): string | null {
  const ids = primeiros(valores, minimo)
  return ids.length === 1 ? ids[0] : null
}

/** Igual a `lider`, mas quem já tem o bônus o mantém em caso de empate. */
export function donoDoBonus(valores: Valores, atual: string | null, minimo: number): string | null {
  if (atual !== null && primeiros(valores, minimo).includes(atual)) return atual
  return lider(valores, minimo)
}

export function valoresDe(
  contadores: Record<string, Partial<Record<string, number>>>, contador: string,
): Valores {
  return Object.fromEntries(Object.entries(contadores).map(([id, c]) => [id, c[contador] ?? 0]))
}
