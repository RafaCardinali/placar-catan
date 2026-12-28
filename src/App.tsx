import { useEffect, useLayoutEffect, useState } from 'react'
import { BotaoToque } from './componentes/BotaoToque'
import { Icone } from './componentes/Icones'
import type { Agir } from './componentes/Painel'
import { Temas } from './componentes/Temas'
import { useDeitada, useFormatoCelular } from './ganchos'
import { carregarPreferencias, girar, salvarPreferencias } from './preferencias'
import { carregar, salvar } from './regras/armazenamento'
import type { Modo, Partida } from './regras/tipos'
import { Fim } from './telas/Fim'
import { Inicio } from './telas/Inicio'
import { Jogo } from './telas/Jogo'
import { NovaPartida } from './telas/NovaPartida'

type Tela = { nome: 'inicio' } | { nome: 'nova'; modo: Modo } | { nome: 'partida' }

// Lido uma única vez, antes de desenhar: a leitura apaga dados ilegíveis.
const salva = carregar()

export function App() {
  const [partida, setPartida] = useState<Partida | null>(salva.partida)
  const [tela, setTela] = useState<Tela>({ nome: 'inicio' })
  const [prefs, setPrefs] = useState(carregarPreferencias)
  const [descartada, setDescartada] = useState(salva.descartada)
  const [falhouAoSalvar, setFalhouAoSalvar] = useState(false)

  useEffect(() => setFalhouAoSalvar(!salvar(partida)), [partida])

  const celular = useFormatoCelular()
  const posicao = useDeitada() ? 'paisagem' : 'retrato'
  const giro = celular ? 0 : prefs.giro[posicao]
  const girarTela = () => setPrefs((p) => girar(p, posicao))

  useEffect(() => salvarPreferencias(prefs), [prefs])
  // No elemento raiz, para valer também nos diálogos, que o navegador desenha fora do palco.
  useLayoutEffect(() => {
    const raiz = document.documentElement
    raiz.dataset.tema = prefs.tema
    raiz.dataset.giro = String(giro)
    document.querySelector('meta[name=theme-color]')
      ?.setAttribute('content', getComputedStyle(raiz).getPropertyValue('--tela').trim())
  }, [prefs.tema, giro])

  const temas = <Temas tema={prefs.tema} aoMudar={(tema) => setPrefs((p) => ({ ...p, tema }))} />
  const agir: Agir = (acao) => setPartida((p) => p && acao(p))
  const irParaInicio = () => setTela({ nome: 'inicio' })

  const jogando = tela.nome === 'partida' && partida && !partida.encerrada

  return (
    <div className="palco">
      {!celular && !jogando && (
        <BotaoToque className="girar" rotulo="Girar a tela" aoAcionar={girarTela}><Icone nome="girar" /> Girar</BotaoToque>
      )}
      {descartada && (
        <p className="alerta" role="alert">
          A partida salva não pôde ser lida e foi descartada.
          <button type="button" onClick={() => setDescartada(false)}>Fechar</button>
        </p>
      )}
      {falhouAoSalvar && (
        <p className="alerta" role="alert">Este aparelho não está deixando salvar. Não feche o app até o fim da partida.</p>
      )}
      {tela.nome === 'inicio' && (
        <Inicio
          temas={temas}
          emAndamento={partida && !partida.encerrada ? partida : null}
          aoContinuar={() => setTela({ nome: 'partida' })} aoCriar={(modo) => setTela({ nome: 'nova', modo })}
        />
      )}
      {tela.nome === 'nova' && (
        <NovaPartida
          modo={tela.modo} aoVoltar={irParaInicio}
          aoComecar={(p) => { setPartida(p); setTela({ nome: 'partida' }) }}
        />
      )}
      {tela.nome === 'partida' && partida && (partida.encerrada
        ? <Fim partida={partida} agir={agir} aoSair={irParaInicio} />
        : (
          <Jogo
            partida={partida} agir={agir} aoSair={irParaInicio} temas={temas} aoGirar={girarTela}
            frenteAFrente={prefs.frenteAFrente}
            aoMudarFrente={(frenteAFrente) => setPrefs((p) => ({ ...p, frenteAFrente }))}
          />
        ))}
    </div>
  )
}
