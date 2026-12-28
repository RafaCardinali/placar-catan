import { Colmeia } from '../componentes/Colmeia'
import { estiloCor } from '../cores'
import { criarPartida, parcelas, regrasDe, reabrir, total } from '../regras/partida'
import type { Partida } from '../regras/tipos'
import type { Agir } from '../componentes/Painel'
import { pontos } from '../textos'

export function Fim({ partida, agir, aoSair }: { partida: Partida; agir: Agir; aoSair: () => void }) {
  const { modo, meta, vencedor, estado } = partida
  const ordem = [...partida.jogadores].sort((a, b) =>
    Number(b.id === vencedor) - Number(a.id === vencedor) || total(partida, b.id) - total(partida, a.id))
  const quemVenceu = partida.jogadores.find((j) => j.id === vencedor)
  return (
    <main className="folha fim">
      <h1>{quemVenceu ? `${quemVenceu.nome} venceu com ${pontos(total(partida, quemVenceu.id))}` : 'Placar final'}</h1>
      <div className="rolagem">
        <table className="composicao">
          <thead>
            <tr>
              <td />
              {ordem.map((j) => (
                <th key={j.id} scope="col" style={estiloCor(j.cor)}>
                  <span>{j.nome}</span><b>{total(partida, j.id)}</b>
                  <Colmeia parcelas={parcelas(partida, j.id)} meta={meta} modo={modo} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {regrasDe(modo).contadores.map((d) => (
              <tr key={d.id}>
                <th scope="row">{d.rotulo}</th>
                {ordem.map((j) => {
                  const rende = parcelas(partida, j.id).find((p) => p.origem === d.id)?.pontos ?? 0
                  return <td key={j.id}>{estado.contadores[j.id][d.id]}{rende > 0 && <b> +{rende}</b>}</td>
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>O número é a contagem; o que vem com + são os pontos de vitória que ela rendeu.</p>
      <div className="acoes">
        <button type="button" className="principal" onClick={() => agir((p) => criarPartida(p.modo, p.jogadores, p.meta))}>Nova partida com os mesmos jogadores</button>
        <button type="button" onClick={() => agir(reabrir)}>Voltar para a partida</button>
        <button type="button" onClick={aoSair}>Ir para o início</button>
      </div>
    </main>
  )
}
