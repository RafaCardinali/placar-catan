export const TEMAS = { brisa: 'Brisa', lavanda: 'Lavanda', areia: 'Areia', noite: 'Noite' } as const
export type Tema = keyof typeof TEMAS

/** Quartos de volta no sentido horário. */
export type Giro = 0 | 1 | 2 | 3
export type Posicao = 'paisagem' | 'retrato'

export interface Preferencias { tema: Tema; giro: Record<Posicao, Giro>; frenteAFrente: boolean }

export const PADRAO: Preferencias = {
  tema: 'brisa', giro: { paisagem: 1, retrato: 0 }, frenteAFrente: false,
}

const CHAVE = 'placar-catan:preferencias'

export function lerPreferencias(texto: string | null): Preferencias {
  let x: any
  try { x = JSON.parse(texto ?? 'null') } catch { return PADRAO }
  const giro = (p: Posicao): Giro => ([0, 1, 2, 3].includes(x?.giro?.[p]) ? x.giro[p] : PADRAO.giro[p])
  return {
    tema: Object.hasOwn(TEMAS, x?.tema ?? '') ? x.tema : PADRAO.tema,
    giro: { paisagem: giro('paisagem'), retrato: giro('retrato') },
    frenteAFrente: x?.frenteAFrente === true,
  }
}

export const girar = (p: Preferencias, posicao: Posicao): Preferencias => ({
  ...p, giro: { ...p.giro, [posicao]: ((p.giro[posicao] + 1) % 4) as Giro },
})

export function carregarPreferencias(): Preferencias {
  try { return lerPreferencias(localStorage.getItem(CHAVE)) } catch { return PADRAO }
}

export function salvarPreferencias(p: Preferencias) {
  try { localStorage.setItem(CHAVE, JSON.stringify(p)) } catch { /* vale só até fechar o app */ }
}
