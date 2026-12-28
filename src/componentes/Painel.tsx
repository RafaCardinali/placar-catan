import { estiloCor } from '../cores'
import { mudar, parcelas, podeMudar, podeVirarCidade, regrasDe, total, virarCidade } from '../regras/partida'
import type { Contador, Jogador, Partida } from '../regras/tipos'
import { DESTAQUE, pontos } from '../textos'
import { BotaoToque } from './BotaoToque'
import { Colmeia } from './Colmeia'
import { Icone } from './Icones'

export type Agir = (acao: (p: Partida) => Partida) => void

/** Contadores que viram ponto direto; os outros são disputados ou só informativos. */
const DIRETOS: Contador[] = ['aldeias', 'cidades', 'cartas']

export function Painel({ partida, jogador, agir, virado }: {
  partida: Partida; jogador: Jogador; agir: Agir; virado?: boolean
}) {
  const { id, nome, cor } = jogador
  const { estado, modo, meta } = partida
  const regras = regrasDe(modo)
  const soma = total(partida, id)
  const ps = parcelas(partida, id)
  const naMeta = soma >= meta

  return (
    <section className={`painel ${virado ? 'virado' : ''} ${naMeta ? 'na-meta' : ''}`} style={estiloCor(cor)} aria-label={nome}>
      <div className="painel-corpo">
        <div className="resumo">
          <h2 className="nome">{nome}</h2>
          <p className="total" aria-label={pontos(soma)}><span key={soma}>{soma}</span></p>
          <Colmeia parcelas={ps} meta={meta} modo={modo} />
          {naMeta && <p className="selo-meta">★ Atingiu a meta</p>}
          <BotaoToque
            className="virar-cidade" disabled={!podeVirarCidade(partida, id)}
            aoAcionar={() => agir((p) => virarCidade(p, id))}
          >
            <Icone nome="cidades" /> Virou cidade
          </BotaoToque>
        </div>
        <ul className="linhas">
          {regras.contadores.map((d) => {
            const valor = estado.contadores[id][d.id]!
            const rende = ps.find((x) => x.origem === d.id)
            const dono = estado.donos[d.id] === id
            const nota = dono ? `★ ${DESTAQUE[d.id]}`
              : d.id === 'progresso' ? `Mão de até ${regras.limiteDaMao!(estado, id)} cartas` : null
            return (
              <li key={d.id} className={`linha ${DIRETOS.includes(d.id) ? 'direta' : 'disputa'}`}>
                <Icone nome={d.id} />
                <span className="rotulo">{d.rotulo}{nota && <small>{nota}</small>}</span>
                <BotaoToque
                  className="passo" rotulo={`Tirar 1 de ${d.rotulo.toLowerCase()} de ${nome}`}
                  disabled={!podeMudar(partida, id, d.id, -1)} aoAcionar={() => agir((p) => mudar(p, id, d.id, -1))}
                >−</BotaoToque>
                <output className="valor">{valor}</output>
                <BotaoToque
                  className="passo" rotulo={`Somar 1 em ${d.rotulo.toLowerCase()} de ${nome}`}
                  disabled={!podeMudar(partida, id, d.id, 1)} aoAcionar={() => agir((p) => mudar(p, id, d.id, 1))}
                >+</BotaoToque>
                <span className="rende" aria-label={rende ? `rende ${pontos(rende.pontos)}` : undefined}>
                  {rende && rende.pontos > 0 ? `+${rende.pontos}` : ''}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
