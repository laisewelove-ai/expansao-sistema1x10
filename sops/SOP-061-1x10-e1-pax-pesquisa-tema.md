---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-E1 — Pesquisa do Tema (Pax)"
dono: pax
acionado_por: "início da etapa E1 do pipeline 1×10 — tema do dia definido no calendário editorial (E0)"
reutilizavel: true
referencias: [FT-004-sistema-1x10, DI-004-base, SOP-064-1x10-e5-cop-criar-copy, SOP-070-1x10-transversal-mack-propagar-copy]
tags: [1x10, e1, pesquisa, notebooklm, dossie, deposito, escopo, pax]
---

# SOP-061 — 1x10-E1 · Pesquisa do Tema (Pax)

> **Cópia generalizada para o curso We Agency.** Pax executa este SOP no início de cada ciclo diário do pipeline 1×10. Output: dossiê apostila completo + 5 perguntas de entrevista, depositados na aba Pesquisa do dashboard. Os prompts de pesquisa são parametrizados para a marca do aluno (`<marca>`) — público, diferenciais e transformação vêm do `DI-004-<marca>`, não de uma marca fixa.

## Pré-condições

- Tema do dia aprovado no calendário editorial (E0).
- Fontes de pesquisa carregadas no NotebookLM (mínimo: 10 vídeos transcritos + artigos relevantes + dados internos da marca).
- `DI-003-<marca>` e `DI-004-<marca>` lidos antes de iniciar.

## Processo

1. Carregar fontes no NotebookLM (respeitar regra de mínimo abaixo).
2. Rodar os prompts abaixo, seção por seção, na ordem.
3. Montar o dossiê no template canônico.
4. Depositar na aba Pesquisa do dashboard do flow da marca.

> **Depósito é automático** (ver "Escopo de depósito da pesquisa" no fim). O dossiê vive sob `Entregas/Sistema1x10/<marca>/<theme.id>/` e sincroniza nos destinos configurados no onboarding. Nenhum agente faz upsert manual; o aluno nunca deposita à mão.

### Regra de mínimo para fontes

> "Menos de 10 vídeos ou menos de 20 deep research = não entregue." — FT-004

---

## Prompts NotebookLM — por seção

> Os prompts abaixo são genéricos. Onde aparece `[tema]`, usar o tema do dia. Onde aparece `<público da marca>` / `<o que a marca oferece>`, puxar do `DI-004-<marca>` (Blocos 03, 04 e 07). Adaptar a linguagem ao nicho do aluno (B2C, B2B, local, ONG, regulado).

### Seção 1 — O tema em si

**Explicação do tema (apostila — base universal):**
```
Explique [tema] do zero, como se eu nunca tivesse ouvido falar.
Escreva como apostila de curso: o que é, por que existe, como funciona
na prática, quais são os conceitos-chave que preciso entender antes
de qualquer outra coisa. Sem jargão desnecessário.
```

**O que o público quer saber (parametrizar pela marca):**
```
O que <público da marca, conforme DI-004-<marca>> realmente quer saber
sobre [tema]? Qual dúvida concentra 80% das perguntas em fóruns,
comentários e DMs do nicho?
```

**Por que agora (base universal):**
```
Por que este tema é urgente ou relevante agora? Qual contexto de mercado,
temporada, tendência ou dado novo torna este o momento certo
para publicar sobre [tema]?
```

### Seção 2 — Dados e números

```
Liste TODOS os dados quantitativos sobre [tema] que aparecem nas fontes:
preços, percentuais, datas, capacidades, comparativos, estatísticas de
mercado. Organize em tabela quando possível. Para cada dado: valor exato +
fonte + data de verificação. Sinalize com ⚠️ qualquer dado a confirmar antes de publicar.
```

### Seção 3 — Diferenciais da marca

```
Quais aspectos de [tema] se conectam diretamente ao que <a marca>
oferece (ver diferenciais no DI-004-<marca>)? O que nenhum concorrente
oferece nesse contexto?
Formato: diferencial → por que é único → prova (dado ou citação).
```

### Seção 4 — Transformação

```
Como [tema] muda a experiência / realidade de <público da marca>?
Descreva o antes e o depois (a transformação concreta que a marca promete,
conforme DI-004-<marca>).
```

### Seção 5 — Ângulos e hooks

```
Baseado nas fontes e no tema, proponha:
GANCHOS — 3 opções para os primeiros segundos (emocional / dado / identidade).
ÂNGULO INÉDITO — 1 ângulo que nenhum concorrente está explorando sobre [tema].
TÍTULOS — 5 opções de alto CTR (urgência / dado / erro / revelação / pergunta).
O QUE EVITAR — ângulos óbvios ou já esgotados.
OPORTUNIDADES — 2-3 ângulos ainda não explorados.
```

### Seção 6 — Objeções do público

```
Liste as 5 principais objeções ou medos do público sobre [tema].
Para cada: como o público a expressa (linguagem real), a resposta correta,
e como <a marca> especificamente resolve ou alivia essa objeção.
```

### Seção 7 — Logística / processo (quando o tema pedir)

```
Com base nas fontes internas carregadas, descreva o processo / cronograma /
passo a passo operacional relacionado a [tema]: o que o público precisa saber
antes de agir, pontos de atenção, sequência.
```

### Seção 8 — FAQs reais

```
Com base nas fontes (comentários, fóruns, grupos, DMs), liste as perguntas
mais frequentes e literais do público sobre [tema]. Para cada: como o público
realmente a formula + resposta direta e prática + variação regional/sazonal se houver.
```

### Seção 9 — Sazonalidade (opcional, se o nicho tiver)

```
Existe fator sazonal que torna [tema] mais ou menos relevante em determinada
época? Períodos de pico, janelas de melhor custo-benefício, calendários externos
que afetam [tema]. Tabela quando possível.
```

### Seção 10 — Fontes

```
Liste todas as fontes usadas. Formato: [Nome](URL) — data de verificação.
Separe fontes externas / fontes internas da marca.
```

### Seção 11 — 5 perguntas de entrevista

```
Gere 5 perguntas de entrevista sobre [tema] para fazer ao fundador/especialista
da marca. Critérios: revelar perspectivas que não aparecem em blog/guia; provocar
histórias concretas; ≥1 contraintuitiva; ≥1 sobre erro ou aprendizado difícil;
todas abertas (nunca sim/não).
```

---

## Output esperado

| Entrega | Formato | Destino |
|---|---|---|
| Dossiê apostila (seções 1–10) | Markdown estruturado | Aba Pesquisa do dashboard |
| 5 perguntas de entrevista (seção 11) | Lista numerada | Aba Entrevista do dashboard |

## Anti-padrões

- Iniciar sem atingir o mínimo de fontes (10 vídeos / 20 deep research).
- Pular seções ou entregar dossiê incompleto.
- Publicar dado sem fonte e data de verificação.
- Misturar conteúdo de marcas diferentes no mesmo dossiê.

---

# Escopo de depósito da pesquisa

> Regra de governança: decide **onde cada pesquisa do Pax passa a viver** depois de concluída. Política, não mecanismo.

## A regra

### 1. Pesquisa do Sistema 1×10 → destinos SINCRONIZADOS

Vale para todo arquivo sob `Entregas/Sistema1x10/<marca>/<theme.id>/...`. Essa pesquisa é espelhada nos destinos que o onboarding da marca configurou (fonte de verdade + aba Pesquisa do flow + espelho local). O depósito é **automático**; o aluno nunca deposita à mão; nenhum agente faz upsert manual.

### 2. Qualquer OUTRA pesquisa do Pax → só o espelho local

Pesquisa que **não** é do Sistema 1×10 (due diligence, mercado avulso, pessoal) vive **somente no espelho local** (Obsidian). Não vai para a fonte de verdade do flow. Sem exceção.

## Como decidir

- A pesquisa está sob `Entregas/Sistema1x10/<marca>/<theme.id>/`? **Sim** → destinos sincronizados (regra 1). **Não** → só local (regra 2).

## Anti-padrões (escopo de depósito)

- Depositar manualmente na fonte de verdade ou editar o flow à mão para registrar pesquisa.
- Pedir ao aluno que deposite qualquer pesquisa.
- Mandar pesquisa avulsa para o flow.
- Salvar pesquisa 1×10 fora da convenção `<marca>/<theme.id>/`.

## Relacionados

- SOP-064 — depósito de entregas (E5/E6) no flow.
- SOP-070 — propagação de alterações de copy no pipeline 1×10.

---

## Depósito na dash (opcional · Tier 2)

Se a marca usa a dash visual (Flow, Tier 2), deposite o dossiê desta etapa no campo `research` do tema, seguindo o [[SOP-depositar-na-dash]] (abrir `seed.js`, preencher `research.summary`/`research.content`, **bumpar `WEWIKI_1X10_SEED_VERSION`**). Opcional: o markdown em `Entregas/Sistema1x10/<marca>/<tema>/` continua sendo o espelho — o aluno Tier 1 (só-markdown) opera sem a dash.
