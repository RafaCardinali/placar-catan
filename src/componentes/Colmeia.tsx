import type { Contador, Modo, Parcela } from '../regras/tipos'
import { pontos, rotuloDe } from '../textos'
import { DESENHOS } from './Icones'

const R = 10
const L = R * Math.sqrt(3)
const HEX = [0, 1, 2, 3, 4, 5]
  .map((i) => (Math.PI / 3) * i + Math.PI / 6)
  .map((a) => `${(Math.cos(a) * R * 0.94).toFixed(2)},${(Math.sin(a) * R * 0.94).toFixed(2)}`)
  .join(' ')

/** Um hexágono por ponto até a meta, com o ícone de onde o ponto veio. */
export function Colmeia({ parcelas, meta, modo, porLinha = 5 }: {
  parcelas: Parcela[]; meta: number; modo: Modo; porLinha?: number
}) {
  const origens: Contador[] = parcelas.flatMap((p) => Array<Contador>(p.pontos).fill(p.origem))
  const casas = Math.max(meta, Math.min(origens.length, meta + porLinha))
  const linhas = Math.ceil(casas / porLinha)
  const descricao = parcelas.filter((p) => p.pontos)
    .map((p) => `${rotuloDe(modo, p.origem).toLowerCase()} ${p.pontos}`).join(', ')

  return (
    <svg
      className="colmeia" role="img"
      viewBox={`0 0 ${L * (porLinha + (linhas > 1 ? 0.5 : 0))} ${R * 2 + (linhas - 1) * R * 1.5}`}
      aria-label={`${pontos(origens.length)} de ${meta}${descricao ? `: ${descricao}` : ''}`}
    >
      {Array.from({ length: casas }, (_, i) => {
        const linha = Math.floor(i / porLinha)
        const x = L * ((i % porLinha) + 0.5 + (linha % 2) * 0.5)
        const y = R + linha * R * 1.5
        const origem = origens[i]
        return (
          <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} className={origem ? 'casa cheia' : 'casa'}>
            <polygon points={HEX} />
            {origem && <path d={DESENHOS[origem]} fillRule="evenodd" transform="translate(-5.400 -5.400) scale(.45)" />}
          </g>
        )
      })}
    </svg>
  )
}
