# Placar CATAN: spec

Status: **aprovada em 28/12/2026**. Esta spec é a referência única do desenvolvimento: o que não está aqui não entra sem antes ser acrescentado aqui.

Legenda: **[pedido]** = dito pelo usuário. **[proposta]** = decisão sugerida, aberta a correção.

## 1. Objetivo

- [pedido] App para tablet e celular que conta os pontos do CATAN normal e do CATAN Duelo.
- [pedido] Conta todos os tipos de ponto, não só os de vitória.
- [pedido] Fácil de gerenciar durante o jogo.
- [pedido] Um aparelho só, de preferência um tablet, em que todos pontuam.

**Sucesso:** a partida inteira é registrada sem papel, e a qualquer momento a mesa vê quanto cada um tem e de onde vem cada ponto.

**Fracasso, mesmo funcionando:** se mexer no app atrasar o jogo, ou se só uma pessoa conseguir ler e tocar a tela.

## 2. Fora do escopo [proposta]

- Expansões do CATAN normal e partidas de 5 a 6 jogadores.
- Contagem de recursos na mão, dados e cronômetro.
- Vários aparelhos sincronizados, contas e internet durante a partida.
- Controle de turno.
- Efeitos de cartas específicas do Duelo.
- Arte, logotipo ou ícones oficiais do CATAN: o visual é próprio.

## 3. Regras: CATAN normal (3 a 4 jogadores)

| Item | Quem informa | Pontos de vitória |
|---|---|---|
| Aldeias (0 a 5, começa em 2) | jogador | 1 cada |
| Cidades (0 a 4, começa em 0) | jogador | 2 cada |
| Maior estrada: comprimento (0 a 15, começa em 1) | jogador | 2 para o dono do bônus |
| Cavaleiros usados (0 a 14, começa em 0) | jogador | 2 para o dono do maior exército |
| Cartas de ponto reveladas (0 a 5, começa em 0) | jogador | 1 cada |

Meta padrão: 10, ajustável.

**Maior estrada**
1. Exige comprimento de pelo menos 5.
2. Quem tem o bônus fica com ele em caso de empate; para tomá-lo é preciso ultrapassar.
3. Se a estrada do dono diminuir e ele deixar de ter a maior, o bônus vai para quem tiver, sozinho, a maior com 5 ou mais. Se houver empate entre outros jogadores, ou se ninguém tiver 5, ninguém fica com o bônus.

**Maior exército:** exige pelo menos 3 cavaleiros e segue a mesma regra de empate.

**Cartas secretas** [proposta]: a tela é vista por todos, então as cartas de ponto só são lançadas quando reveladas. O total mostrado é sempre o público.

## 4. Regras: CATAN Duelo (2 jogadores)

| Item | Efeito |
|---|---|
| Aldeias (começa em 2) | 1 ponto de vitória cada |
| Cidades (começa em 0) | 2 pontos de vitória cada |
| Pontos de vitória em cartas | somados diretamente |
| Comércio | vantagem comercial: 1 ponto de vitória |
| Força | vantagem de força: 1 ponto de vitória |
| Habilidade | mostra quem lidera, para o evento Celebração |
| Progresso | mostra o limite da mão: 3 + pontos de progresso |

- Todos os contadores vão de 0 a 99.
- Vantagem de comércio ou de força: pelo menos 3 pontos **e** mais que o adversário.
- [pedido] Empate em comércio ou força: quem tinha a vantagem perde o benefício e ninguém pontua. Ela só volta quando um jogador tiver mais pontos que o outro (e pelo menos 3).
- Habilidade: em empate, ninguém é destacado.

Metas prontas: introdutório 7, temático 12, Duelo dos Príncipes 13. Também é possível ajustar para outra.

Nos dois jogos, a meta vai de 3 a 20.

## 5. Telas

### 5.1 Início
- "Continuar partida", quando existir uma em andamento.
- "Nova partida": escolher o jogo, os nomes e cores dos jogadores e a meta.
- Começar uma nova partida com outra em andamento pede confirmação.

### 5.2 Partida no tablet

[pedido] Todas as informações ficam viradas para o mesmo lado. Com a tela deitada, o conteúdo aparece girado 90°, para ser lido em pé por quem usa o tablet na vertical.

```
┌───────────────┬───────────────┐
│    ANA  8     │    BIA  6     │
│ Aldeias  − 2 +│ Aldeias  − 2 +│
│ Estrada  − 6 +│ Estrada  − 4 +│
│   ★ maior +2  │               │
├───────────────┼───────────────┤
│   CAIO  7     │    DAVI  5    │
│ Aldeias  − 3 +│ Aldeias  − 1 +│
│ Cidades  − 1 +│ Cidades  − 2 +│
├───────────────┴───────────────┤
│ ↶ desfazer   meta 10   ⟳   ≡  │
└───────────────────────────────┘
```

- **Girar** [proposta]: um botão, presente em todas as telas do tablet, gira tudo 90° por toque. O app lembra a posição escolhida, uma para a tela deitada e outra para a tela em pé. Padrão: 90° deitada, 0° em pé.
- Menu, avisos e histórico giram junto.
- Com 3 jogadores: dois painéis em cima e um, mais largo, embaixo.
- No Duelo: os dois painéis lado a lado, com as mesmas contagens na mesma altura.
- O menu ainda permite virar cada painel para o seu jogador; é opcional e vem desligado. Nesse modo, a faixa central repete Desfazer, meta e menu para os dois lados.
- Cada painel mostra uma colmeia: um hexágono por ponto até a meta, com o ícone da origem do ponto.

### 5.3 Partida no celular [proposta]
- No topo, o total de todos. Abaixo, o painel completo do jogador selecionado; tocar em um nome troca o painel.
- No Duelo, a tabela compara os dois jogadores e o painel edita o selecionado.
- Vale quando o menor lado da tela tem menos de 600 px, ou o maior tem menos de 768 px. No celular não há giro: a tela acompanha o aparelho.

### 5.4 Painel do jogador
- Total de pontos em destaque.
- Cada linha mostra o contador, os botões − e + e quanto ela rende em pontos de vitória.
- Botão "Virou cidade": tira 1 aldeia e soma 1 cidade em um toque. Fica desativado sem aldeias ou no limite de cidades.
- Bônus e vantagens aparecem com ★ e texto, nunca só pela cor.

### 5.5 Fim da partida
- Quando alguém atinge a meta, surge um aviso com o nome e as opções "Encerrar partida" e "Continuar".
- O app não encerra sozinho, porque a vitória só vale no turno do jogador. O painel de quem atingiu a meta fica marcado.
- Depois de "Continuar", o aviso só volta se o jogador cair abaixo da meta e atingi-la de novo.
- O encerramento mostra a composição dos pontos de todos e oferece "Nova partida com os mesmos jogadores". Também dá para voltar à partida, caso tenha sido encerrada por engano, ou encerrar pelo menu antes da meta.

### 5.6 Cores e temas [pedido]

- Tons pastel no lugar das cores fortes, inclusive nas cores dos jogadores e no ícone do app.
- Quatro temas: **Brisa** (padrão, verde-água claro), **Lavanda**, **Areia** e **Noite** (escuro, com tons suaves).
- A troca fica no início e no menu da partida, vale na hora e é lembrada.
- Todo texto mantém contraste de pelo menos 4,5 com o fundo, em todos os temas.

## 6. Comportamento geral

- **Desfazer:** volta uma ação por vez, até o início da partida, restaurando também quem tinha cada bônus.
- **Histórico:** lista com jogador, ação e horário.
- **Salvamento:** automático a cada toque. Fechar o app ou reiniciar o aparelho não perde a partida. Dados salvos ilegíveis são descartados com um aviso.
- **Tela acesa** durante a partida, quando o aparelho permitir; se não, o app funciona normalmente.
- **Sem internet** depois da primeira abertura.
- **Toque:** botões de pelo menos 48 px; vários jogadores podem tocar ao mesmo tempo. Um toque nunca aciona o que abrir sob o dedo, como o aviso de meta.
- **Idioma:** português do Brasil.

## 7. Abordagens

| Opção | A favor | Contra |
|---|---|---|
| **A. App web instalável (recomendada)** | Um só código para Android, iPhone, iPad e computador; instala por um link; sem loja nem mensalidade | Precisa de um endereço na internet para instalar; não aparece nas lojas |
| B. App nativo com Expo | Pode ir para as lojas | No iPhone e no iPad, distribuir exige conta paga da Apple; mais etapas para instalar |
| C. Apps separados para Android e iOS | Máxima integração com cada sistema | Dobro do trabalho, sem ganho para um placar |

Escolha [pedido]: **A**, com React, TypeScript e Vite. Onde publicar será decidido com o usuário quando o app estiver pronto; nada é publicado sem autorização.

## 8. Estrutura técnica

- **Regras** separadas da tela: funções puras que recebem a partida e uma ação e devolvem a nova partida. CATAN normal e Duelo são módulos independentes com o mesmo formato.
- O total é sempre calculado a partir dos contadores, nunca guardado.
- O dono da maior estrada e do maior exército é guardado, pois depende da ordem dos acontecimentos.
- **Armazenamento** no próprio aparelho, com número de versão.

## 9. Critérios de aceite

1. Jogador com 2 aldeias, 2 cidades e a maior estrada soma 8 pontos.
2. Ana tem estrada 5 e o bônus. Bia chega a 5: Ana mantém. Bia chega a 6: o bônus passa para Bia.
3. A estrada da dona cai para 4, e outros dois têm 5: ninguém fica com o bônus.
4. Com 3 cavaleiros surge o maior exército; outro jogador com 3 não o toma, com 4 toma.
5. "Virou cidade" aumenta o total em 1.
6. Duelo: comércio 3 a 2 dá 1 ponto de vitória; 3 a 3 não dá; 2 a 1 não dá.
7. Duelo: 2 pontos de progresso mostram limite de mão 5.
8. Desfazer uma tomada de bônus o devolve ao dono anterior.
9. Fechar e reabrir o app mantém contadores, bônus e histórico.
10. O app abre e funciona em modo avião depois da primeira visita.
11. No tablet, com 4 jogadores, tudo cabe sem rolagem em 1024 × 768, deitado ou em pé.
12. No celular de 375 px de largura, nada fica cortado e não há rolagem lateral.
13. Com a tela deitada, todos os painéis aparecem girados 90° para o mesmo lado; cada toque em Girar soma 90°.
14. O tema e o giro escolhidos continuam depois de fechar e reabrir o app.

As regras (1 a 8) terão testes automáticos; as telas (9 a 14) serão verificadas no navegador. O teste em um tablet real fica com o usuário.

## 10. Origem das regras

- Duelo: [RulesPal](https://rulespal.com/rivals-for-catan/rulebook) e [Wikipedia](https://en.wikipedia.org/wiki/The_Rivals_for_Catan), que coincidem nas metas 7, 12 e 13. São fontes não oficiais.
- CATAN normal: conhecimento geral das regras. O site oficial recusou a consulta, então esses valores não foram conferidos nele.
