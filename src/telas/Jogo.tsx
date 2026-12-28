import { useState, type ReactNode } from 'react'
import { BotaoToque } from '../componentes/BotaoToque'
import { Dialogo } from '../componentes/Dialogo'
import { Icone } from '../componentes/Icones'
import { Painel, type Agir } from '../componentes/Painel'
import { estiloCor } from '../cores'
import { useFormatoCelular, useTelaAcesa } from '../ganchos'
import { aguardandoAviso, continuar, desfazer, encerrar, total } from '../regras/partida'
import type { Contador, Partida } from '../regras/tipos'
import { DESTAQUE, pontos, rotuloDe, textoDaAcao } from '../textos'

const COMPARADOS: Contador[] = ['comercio', 'forca', 'habilidade', 'progresso']

export function Jogo({ partida, agir, frenteAFrente, aoMudarFrente, aoGirar, temas, aoSair }: {
  aoGirar: () => void; temas: ReactNode
  partida: Partida; agir: Agir; frenteAFrente: boolean; aoMudarFrente: (v: boolean) => void; aoSair: () => void
}) {
  useTelaAcesa()
  const celular = useFormatoCelular()
  const [escolhido, setEscolhido] = useState(partida.jogadores[0].id)
  // Guarda de que lado da mesa o menu foi aberto, para virá-lo para quem tocou.
  const [aberto, setAberto] = useState<{ qual: 'menu' | 'historico'; virado: boolean } | null>(null)

  const { jogadores, modo, meta, historico, estado } = partida
  // No Duelo, com todos para o mesmo lado, os dois painéis ficam lado a lado.
  const deCima = modo === 'duelo' && frenteAFrente ? 1 : 2
  const viraPainel = (i: number) => !celular && frenteAFrente && i < deCima
  const idAviso = aguardandoAviso(partida)
  const iAviso = jogadores.findIndex((j) => j.id === idAviso)

  const barra = (virado: boolean) => (
    <div className={virado ? 'barra virado' : 'barra'}>
      <BotaoToque disabled={!historico.length} aoAcionar={() => agir(desfazer)}><Icone nome="desfazer" /> Desfazer</BotaoToque>
      <span className="ultima">{historico.length ? textoDaAcao(partida, historico.at(-1)!) : 'Toque em + para pontuar'}</span>
      <span className="meta">Meta <b>{meta}</b></span>
      {!celular && <BotaoToque rotulo="Girar a tela" aoAcionar={aoGirar}><Icone nome="girar" /></BotaoToque>}
      <BotaoToque rotulo="Menu" aoAcionar={() => setAberto({ qual: 'menu', virado })}><Icone nome="menu" /></BotaoToque>
    </div>
  )
  const painel = (i: number) => (
    <Painel key={jogadores[i].id} partida={partida} jogador={jogadores[i]} agir={agir} virado={viraPainel(i)} />
  )

  return (
    <>
      {celular ? (
        <main className="jogo-celular">
          <div className="abas" role="tablist" aria-label="Jogadores">
            {jogadores.map((j) => (
              <button
                key={j.id} type="button" role="tab" aria-selected={j.id === escolhido} style={estiloCor(j.cor)}
                aria-label={`${j.nome}, ${pontos(total(partida, j.id))}`} onClick={() => setEscolhido(j.id)}
              >
                <span>{j.nome}</span><b>{total(partida, j.id)}</b>
              </button>
            ))}
          </div>
          {modo === 'duelo' && (
            <table className="comparacao">
              <tbody>
                {COMPARADOS.map((c) => (
                  <tr key={c}>
                    {jogadores.map((j, i) => {
                      const dono = estado.donos[c] === j.id
                      const celula = (
                        <td key={j.id} aria-label={`${j.nome}: ${estado.contadores[j.id][c]}${dono ? `, ${DESTAQUE[c]}` : ''}`}>
                          {estado.contadores[j.id][c]}{dono && ' ★'}
                        </td>
                      )
                      return i === 0 ? [celula, <th key="rotulo" scope="row">{rotuloDe(modo, c)}</th>] : celula
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {painel(Math.max(0, jogadores.findIndex((j) => j.id === escolhido)))}
          {barra(false)}
        </main>
      ) : (
        <main className="mesa">
          <div className="lado">{jogadores.slice(0, deCima).map((_, i) => painel(i))}</div>
          {frenteAFrente && <div className="faixa">{barra(false)}{barra(true)}</div>}
          {jogadores.length > deCima && (
            <div className="lado">{jogadores.slice(deCima).map((_, i) => painel(i + deCima))}</div>
          )}
          {!frenteAFrente && <div className="faixa">{barra(false)}</div>}
        </main>
      )}

      {idAviso && (
        <Dialogo
          key={idAviso} titulo={`${jogadores[iAviso].nome} chegou a ${pontos(total(partida, idAviso))}`}
          virado={viraPainel(iAviso)} aoFechar={() => agir((p) => continuar(p, idAviso))}
        >
          <p>A vitória vale no turno do próprio jogador. Se for a vez de {jogadores[iAviso].nome}, a partida acabou.</p>
          <div className="acoes">
            <button type="button" className="principal" onClick={() => agir((p) => encerrar(p, idAviso))}>Encerrar partida</button>
            <button type="button" onClick={() => agir((p) => continuar(p, idAviso))}>Continuar</button>
          </div>
        </Dialogo>
      )}

      {!idAviso && aberto?.qual === 'menu' && (
        <Dialogo titulo="Partida" virado={aberto.virado} aoFechar={() => setAberto(null)}>
          {temas}
          <div className="acoes">
            <button type="button" onClick={() => setAberto({ ...aberto, qual: 'historico' })}>Ver histórico</button>
            {!celular && (
              <button type="button" onClick={() => { aoMudarFrente(!frenteAFrente); setAberto(null) }}>
                {frenteAFrente ? 'Virar todos para o mesmo lado' : 'Virar cada painel para o seu jogador'}
              </button>
            )}
            <button type="button" onClick={() => agir((p) => encerrar(p, null))}>Encerrar partida</button>
            <button type="button" onClick={aoSair}>Ir para o início</button>
            <button type="button" className="principal" onClick={() => setAberto(null)}>Voltar para a partida</button>
          </div>
        </Dialogo>
      )}
      {!idAviso && aberto?.qual === 'historico' && (
        <Dialogo titulo="Histórico" virado={aberto.virado} aoFechar={() => setAberto(null)}>
          {historico.length === 0 ? <p>Nenhum ponto lançado ainda.</p> : (
            <ol className="historico" tabIndex={0}>
              {historico.map((a, i) => (
                <li key={i}>
                  <time>{new Date(a.hora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</time>
                  {textoDaAcao(partida, a)}
                </li>
              )).reverse()}
            </ol>
          )}
          <div className="acoes"><button type="button" className="principal" onClick={() => setAberto(null)}>Fechar</button></div>
        </Dialogo>
      )}
    </>
  )
}
