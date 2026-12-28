import type { CSSProperties } from 'react'
import type { Cor } from './regras/tipos'

export const CORES: Record<Cor, string> = {
  vermelho: 'Vermelho', azul: 'Azul', branco: 'Branco', laranja: 'Laranja', verde: 'Verde', marrom: 'Marrom',
}

/** Os tons de cada cor ficam em estilo.css, porque mudam com o tema. */
export const estiloCor = (cor: Cor) =>
  ({ '--fundo': `var(--peca-${cor})`, '--tinta': `var(--tinta-${cor})` }) as CSSProperties
