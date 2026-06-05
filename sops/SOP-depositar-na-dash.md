---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-transversal — Depositar na dash (Flow Tier 2, sem Supabase)"
dono: larry
acionado_por: "qualquer etapa do pipeline 1×10 (E1/E2/E5/E6/E10) ao concluir seu bloco, QUANDO a marca usa a dash (Tier 2)"
reutilizavel: true
referencias: [FT-004-sistema-1x10, SOP-061-1x10-e1-pax-pesquisa-tema, SOP-064-1x10-e5-cop-criar-copy, SOP-065-1x10-e5-pixel-reels-carrossel, SOP-066-1x10-e6-charta-caderno-secreto, SOP-068-1x10-e10-ana-analise-resultados]
tags: [1x10, deposito, dash, flow, seed, tier2, transversal, larry]
---

# SOP-depositar-na-dash — Depositar conteúdo do pipeline na dash (Flow, Tier 2)

> **SOP transversal, OPCIONAL (Tier 2).** Descreve COMO um agente do pipeline 1×10 deposita o conteúdo da sua etapa direto na dash visual (Flow), sem Supabase. A dash carrega `dashboard/data/seed.js`, que é a FONTE DE VERDADE do conteúdo no modo aluno Tier 1. O markdown em `Entregas/Sistema1x10/<marca>/<tema>/` continua sendo o espelho — **o Tier 1 funciona 100% sem este SOP**. Quem deposita é o agente dono da etapa; o Larry orquestra e consolida em caso de dúvida.

## Pré-requisito — a marca usa a dash (Tier 2)

> 🚦 **Gate:** este SOP só roda se a marca declarou no onboarding que usa a dash visual (Tier 2). **Marca Tier 1 só-markdown PULA este SOP inteiro** — sem dash, sem depósito. Não há nada a fazer: o markdown em `Entregas/…` já é a entrega.

Caminho da dash na máquina do aluno após a instalação (FT-003 §3.8):

```
Wiki equipe/docs-expansoes/<slug>/dashboard/data/seed.js
```

Para o curso We Agency: `Wiki equipe/docs-expansoes/curso-weagency/dashboard/data/seed.js`.

## Como a dash trata o seed.js (por que a versão importa)

- `dashboard/index.html` carrega `dashboard/data/seed.js`, que define:
  - `window.WEWIKI_1X10_SEED` — array de temas (o conteúdo);
  - `window.WEWIKI_1X10_SEED_VERSION` — carimbo de versão.
- A dash trata o seed.js como **FONTE DE VERDADE**. Ela compara `WEWIKI_1X10_SEED_VERSION` com o que está no cache do navegador (`localStorage`):
  - **mudou** → descarta o cache e re-hidrata do seed.js no próximo F5;
  - **igual** → mantém o cache antigo (o depósito NÃO aparece).
- Provado: depositar no array + **bumpar a versão** + F5 = conteúdo novo aparece.

## Passo a passo do depósito

1. **Abra** `dashboard/data/seed.js`.
2. **Localize ou crie o tema do ciclo** no array `window.WEWIKI_1X10_SEED`:
   - Se o tema já existe (etapa anterior já depositou), encontre o objeto pelo `title`/`date`/`id` e edite-o no lugar.
   - Se é o primeiro depósito do tema, crie-o com o builder `novoTema(date, title)` e dê push no array:
     ```js
     const t = novoTema('2026-06-04', 'Como precificar projetos');
     window.WEWIKI_1X10_SEED.push(t);
     ```
   > Os builders `novoTema(date, title)` e `novoDerivado(type, label)` já montam a forma certa — **não decore o schema**, use o builder.
3. **Preencha SÓ o campo da etapa concluída** (não toque nos campos das outras etapas — elas têm seus próprios donos):

   | Etapa | Campo a preencher | Como |
   |---|---|---|
   | **E1** (Pax) | `research` | `t.research = { summary:'…', content:'…', contentIsHtml:true };` |
   | **E2** (Rex) | `interview` | `t.interview = { answered:true, answers:['a1','a2','a3','a4','a5'] };` |
   | **E5** (Cop/Pixel) | `derivados[]` | um `novoDerivado(type,label)` por peça; preencher `headline`/`hook`/`content` (Cop) e `slides[]` (Pixel); `t.derivados.push(d);` |
   | **E6** (Charta) | `caderno.url` | `t.caderno.url = '…';` |
   | **E10** (Ana) | `ana` | `t.ana = { h24:…, h72:…, d7:{reach:'…',engage:'…',best:'…',notes:'…'} };` |

   Atualize também o `t.pStep` para a etapa corrente (`'e1'`…`'e10'`) quando fizer sentido sinalizar o avanço.
4. **Troque `WEWIKI_1X10_SEED_VERSION`** por um valor novo — a **data-hora do depósito** é o ideal:
   ```js
   window.WEWIKI_1X10_SEED_VERSION = '2026-06-04T14:30:00';
   ```
5. **Salve** o arquivo.

## Regra de ouro

> **NUNCA esqueça de bumpar `WEWIKI_1X10_SEED_VERSION`.** Se você depositar no array mas não trocar a versão, o aluno dá F5 e **não vê o depósito** — a dash mantém o cache antigo do `localStorage`. Versão não bumpada = depósito invisível.

## Sintaxe — o seed.js é JavaScript

> Um erro de sintaxe **derruba o carregamento** do seed.js inteiro e a dash cai no template (4 placeholders). Antes de salvar, valide mentalmente:
- Aspas e vírgulas válidas: toda string fechada, toda propriedade de objeto/elemento de array separada por vírgula.
- Aspas dentro de strings escapadas (`'texto com \'aspas\''`) ou use aspas duplas por fora.
- Sem vírgula sobrando que quebre o parser em ambientes antigos; sem chave/colchete não fechado.
- O array `WEWIKI_1X10_SEED` continua um array de objetos bem formado.

## Anti-padrão — dois agentes editando o seed.js ao mesmo tempo

No 1×10 as etapas são **sequenciais** e o Larry orquestra — E1 termina antes de E2 começar, etc. **Não há concorrência** por desenho. Se ainda assim houver dúvida (ex.: E5 com Cop e Pixel depositando no mesmo tema), o **Larry consolida**: um depósito de cada vez, ele lê o estado atual do array antes de gravar. Nunca dois agentes salvando o mesmo seed.js em paralelo.

## Anti-padrões (resumo)

- Esquecer de bumpar a versão (depósito invisível).
- Quebrar a sintaxe JS (dash cai no template).
- Tocar em campos de etapas que não são suas.
- Depositar numa marca Tier 1 só-markdown (não há dash — pular).
- Tratar a dash como fonte única e abandonar o espelho markdown (o Tier 1 ainda depende dele).

## Referências

- [[FT-004-sistema-1x10]] — pipeline 1×10 (cada etapa aponta para cá no passo final de depósito)
- `dashboard/data/seed.js` — arquivo de depósito + builders `novoTema`/`novoDerivado`
- `dashboard/README.md` — como abrir/preencher a dash
