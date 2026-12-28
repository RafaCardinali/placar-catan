# Placar CATAN: plano de implementação

> **Execução:** direta nesta sessão (superpowers:executing-plans), marcando cada passo.

**Objetivo:** app web instalável que conta todos os pontos do CATAN normal e do CATAN Duelo em um único aparelho.

**Arquitetura:** regras em funções puras (`src/regras`), sem depender da tela. As telas em React leem a partida e disparam ações. A partida é salva no aparelho a cada ação.

**Tecnologias:** React 19, TypeScript 7, Vite 8, Vitest 5, vite-plugin-pwa 2, fonte Archivo embutida.

**Spec:** [2026-12-28-placar-catan-design.md](../specs/2026-12-28-placar-catan-design.md)

## Restrições gerais

- Textos em português do Brasil; nenhum logotipo, arte ou ícone oficial do CATAN.
- Botões de toque com pelo menos 48 px.
- Bônus e vantagens com ★ e texto, nunca só pela cor.
- Sem rede durante a partida: nenhuma fonte, script ou imagem externa.
- Tablet deitado de 1024 × 768 sem rolagem; celular de 375 px sem rolagem lateral.
- Sem repositório git: não há commits neste plano.

## Pontos de atenção

1. Partida salva ilegível ou de outra versão: descartar com aviso, sem tela em branco (Tarefa 2).
2. Dois dedos ao mesmo tempo em painéis diferentes: os dois toques contam (Tarefa 3).
3. Um toque que faz a estrada mudar de dono pode levar alguém à meta sem que essa pessoa toque em nada: o aviso aparece para quem chegou (Tarefa 1).
4. Nome vazio vira "Jogador N"; nome longo é cortado sem quebrar o painel (Tarefa 3).
5. Girar o aparelho no meio da partida troca o formato da tela sem perder nada (Tarefa 3).

---

### Tarefa 1: regras

**Arquivos:** `src/regras/tipos.ts`, `bonus.ts`, `classico.ts`, `duelo.ts`, `partida.ts`; testes em `src/regras/regras.test.ts`.

**Produz:**
- `donoDoBonus(valores: Record<string, number>, atual: string | null, minimo: number): string | null`
- `lider(valores: Record<string, number>, minimo: number): string | null` (estritamente maior)
- `Regras { modo, contadores: DefContador[], inicial(ids): Estado, recalcular(estado): Estado, parcelas(estado, id): Parcela[] }`
- `criarPartida(modo, jogadores, meta): Partida`
- `mudar(partida, jogadorId, contador, delta: 1 | -1): Partida`
- `virarCidade(partida, jogadorId): Partida`, `podeVirarCidade(partida, jogadorId): boolean`
- `desfazer`, `continuar(partida, jogadorId)`, `encerrar(partida, vencedorId | null)`, `reabrir`
- `total(partida, jogadorId): number`, `aguardandoAviso(partida): string | null`

- [x] Testes que falham, um para cada critério de aceite de 1 a 8 da spec, e mais: limites de cada contador; "Virou cidade" sem aldeias ou com 4 cidades não muda nada; ponto de atenção 3; aviso só volta depois de cair abaixo da meta.
- [x] `npx vitest run src/regras/regras.test.ts`: falha por módulo ausente.
- [x] Implementar. Cada ação guarda no histórico uma cópia do estado anterior; desfazer restaura essa cópia, com os donos dos bônus.
- [x] Mesmo comando: tudo passa.

### Tarefa 2: salvamento

**Arquivos:** `src/regras/armazenamento.ts`; teste em `armazenamento.test.ts`.

**Produz:** `salvar(partida | null, armazem?): boolean`, `carregar(armazem?): { partida: Partida | null; descartada: boolean }`. Chave `placar-catan`, versão 1.

- [x] Testes: ida e volta mantém contadores, bônus e histórico; JSON quebrado, versão diferente e contador faltando devolvem `descartada: true`; armazenamento cheio devolve `false` sem lançar erro.
- [x] Rodar e ver falhar; implementar; rodar e ver passar.

### Tarefa 3: telas

**Arquivos:** `src/App.tsx`, `src/main.tsx`, `src/estilo.css`, `src/cores.ts`, `src/ganchos.ts`; `src/telas/{Inicio,NovaPartida,Jogo,Fim}.tsx`; `src/componentes/{Painel,BotaoToque,Colmeia,Icones,Dialogo}.tsx`.

**Visual:** a mesa é o mar (azul-petróleo) e cada painel é uma ilha na cor das peças do jogador. O elemento marcante é a **colmeia de pontos**: um hexágono por ponto até a meta, com o ícone de onde o ponto veio. Fonte única, Archivo, larga e pesada no total e estreita nos rótulos.

- [x] `BotaoToque`: age em `pointerup` para toque e em `click` para mouse e teclado, sem contar em dobro.
- [x] Painel, colmeia e os formatos de mesa e celular. O formato de celular vale para largura menor que 768 px ou altura menor que 600 px (celular deitado).
- [x] Início, nova partida, menu, histórico, aviso de meta e placar final.
- [x] `npm run build`: sem erros.

### Tarefa 4: instalação e uso offline

**Arquivos:** `vite.config.ts`, `index.html`, `scripts/gerar-icones.mjs`, `public/`.

- [x] Ícones 192, 512, 512 adaptável e 180 (Apple), desenho próprio.
- [x] Manifesto em português, `display: standalone`, e cache de todos os arquivos na primeira visita.
- [x] Tela acesa por Wake Lock, refeita quando o app volta a ficar visível.

### Tarefa 5: verificação no navegador

- [x] 1024 × 768 com 3 e 4 jogadores e no Duelo: sem rolagem nem corte.
- [x] 375 × 812 nos dois jogos: sem rolagem lateral.
- [x] Toques simultâneos, desfazer, recarregar no meio da partida, aviso de meta e placar final.
- [x] Parar o servidor e recarregar: o app abre e a partida continua.
