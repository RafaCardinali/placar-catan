export type Modo = 'classico' | 'duelo'

export type Contador =
  | 'aldeias' | 'cidades' | 'cartas'
  | 'estrada' | 'cavaleiros'
  | 'comercio' | 'forca' | 'habilidade' | 'progresso'

export type Cor = 'vermelho' | 'azul' | 'branco' | 'laranja' | 'verde' | 'marrom'

export interface Jogador { id: string; nome: string; cor: Cor }

export type Contadores = Partial<Record<Contador, number>>

export interface Estado {
  contadores: Record<string, Contadores>
  /** Quem tem cada bônus ou vantagem. Fica guardado porque depende da ordem dos acontecimentos. */
  donos: Partial<Record<Contador, string | null>>
  /** Jogadores que atingiram a meta e escolheram continuar. */
  dispensados: string[]
}

export interface Acao {
  jogadorId: string
  tipo: 'mais' | 'menos' | 'virouCidade'
  contador: Contador
  /** Valor do contador depois da ação. */
  valor: number
  hora: number
  antes: Estado
}

export interface Partida {
  versao: 1
  modo: Modo
  meta: number
  jogadores: Jogador[]
  estado: Estado
  historico: Acao[]
  encerrada: boolean
  vencedor: string | null
}

export interface DefContador { id: Contador; rotulo: string; max: number; inicial: number }

/** De onde veio cada ponto de vitória. */
export interface Parcela { origem: Contador; pontos: number }

export interface Regras {
  modo: Modo
  contadores: DefContador[]
  recalcularDonos(estado: Estado): Estado['donos']
  parcelas(estado: Estado, id: string): Parcela[]
  limiteDaMao?(estado: Estado, id: string): number
}
