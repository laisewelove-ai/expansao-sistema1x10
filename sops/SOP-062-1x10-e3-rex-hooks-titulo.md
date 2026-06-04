---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-E3 — Hooks, Título e Ângulo de Thumbnail (Rex)"
dono: rex
acionado_por: "E2 concluído (5 respostas do fundador entregues)"
output: "hooks.md depositado no flow com hooks + título + briefing de thumbnail (l1/l2/l3 das 5 variações)"
reutilizavel: true
referencias: [FT-004-sistema-1x10, SOP-063-1x10-e3-pixel-thumbnail, SOP-064-1x10-e5-cop-criar-copy]
tags: [rex, e3, hooks, titulo, thumbnail, sistema-1x10]
---

# SOP-062 — 1x10-E3 · Hooks, Título e Ângulo de Thumbnail (Rex)

> **Cópia generalizada para o curso We Agency.** O Rex produz hooks, título e briefing de thumbnail para a marca do aluno (`<marca>`), todos rastreáveis à pesquisa (E1) e à **fonte de autoridade da marca** (E2). Lê o design system da marca (`DI-003-<marca>`) para o conceito visual. `<marca>` é o slug resolvido no brief do Larry em runtime.
>
> **"Fonte de autoridade da marca" (E2)** = quem dá voz e conteúdo de primeira mão à marca, conforme o `DI-004-<marca>`: pode ser o(a) **fundador(a)**, um **especialista interno**, ou **documentação técnica** da própria empresa. Uma marca institucional/sem rosto não tem fundador-narrador — nesse caso a E2 vem do material de autoridade declarado no onboarding. Onde este SOP diz "fundador", leia "fonte de autoridade da marca".

## Propósito

Guiar o Rex na parte de **estratégia** da etapa E3: produzir os hooks de conteúdo, o título YouTube aprovável (se Branch B ativo) e o **briefing de thumbnail** (textos l1/l2/l3 de cada variação + conceito visual) — estruturado para o Pixel gerar 5 variações sem intervenção manual (SOP-063).

> **Divisão em E3:** este SOP é **só do Rex** — define o que a thumbnail deve dizer. **Produzir** as 5 thumbnails é do Pixel (SOP-063).

**Rex nunca decide por feeling.** Todo hook tem origem rastreável na pesquisa (E1) e nas respostas do fundador (E2).

## Inputs obrigatórios

- `pesquisa.md` do tema (E1)
- `entrevista.md` com as 5 respostas do fundador (E2)
- `DI-003-<marca>` (design system da marca)

## Passo 1 — Ler e sintetizar E1 + E2

Identificar a objeção central do público e os dados mais surpreendentes (E1); extrair o ângulo pessoal e a voz do fundador (E2).

**Regra:** o hook precisa conter ≥1 dado concreto do E1 ou ≥1 experiência real do fundador do E2. Hook sem dado rastreável é rejeitado antes de chegar à aprovação.

## Passo 2 — Escrever os hooks

Hooks por **formato ativo da marca** — a lista abaixo é derivada das plataformas/branches declaradas no `DI-004-<marca>` (Bloco 0 / §06), **não é fixa**. O Rex produz só as linhas cujo formato a marca de fato usa; pula as demais. Cada formato listado abaixo traz o gate que decide se ele entra:

| Formato | Quantidade | Formato do hook | Gate (entra só se…) |
|---|---|---|---|
| YouTube — hook de abertura (0–30s) | 1 | Narrativo, situação → surpresa → promessa | Branch B / YouTube ativo |
| Carrossel | 3 hooks | Frase de capa, máx 8 palavras | a marca usa carrossel (ex.: Instagram/LinkedIn ativos) |
| Stories | 3 hooks | Pergunta ou dado, gera deslize | Instagram ativo (Stories é Instagram-only) |
| Reels | 3 hooks | Primeiros 3s, verbal + visual | Instagram ativo (Branch B de vídeo curto) |
| Feed/post de outra plataforma (ex.: LinkedIn, X) | 1–3 hooks | conforme o formato da plataforma | plataforma declarada no DI-004 |

> **Regra:** se a marca não tem Instagram, não há Stories nem Reels — não force esses formatos. Se não tem YouTube (Branch B off), não há hook de abertura de vídeo. O conjunto de formatos é exatamente o conjunto de plataformas/branches ativas do `DI-004-<marca>`.

**Anti-padrões que o Rex elimina:** hook genérico que qualquer concorrente poderia usar; pergunta retórica sem tensão ("você sabia que…?"); superlativo vazio; hook que entrega a resposta na pergunta.

## Passo 3 — 3 opções de título (se a marca usa YouTube)

Cada título: 50–70 caracteres, ≥1 curiosity gap ou dado surpreendente, testável (isolar o que muda entre A e B). Marcar 1 como **recomendado** com justificativa de 1 linha baseada no E1.

## Passo 4 — Briefing de thumbnail (se Branch B / YouTube ativo)

> **Gate:** este passo só roda se a marca usa YouTube (Branch B ativo no `DI-004-<marca>`) — thumbnail é um artefato de YouTube. Se a marca não tem YouTube, **pule o Passo 4 inteiro** e a seção `## Thumbnail` não entra no `hooks.md`. (Capas de Reels e slides de carrossel não passam por aqui — são E5/Pixel, SOP-065.)

Cada variação testa um ângulo visual diferente. Os campos l1/l2/l3 mudam entre variações; o conceito visual é compartilhado.

```markdown
## Thumbnail
**Conceito visual:** [composição, expressão/âncora de identidade da marca, elemento dominante]

**Variação A:**
**l1:** [texto linha 1 — fonte de destaque da marca, máx 4 palavras]
**l2:** [texto linha 2 — bloco accent, MAIÚSCULAS, máx 3 palavras]
**l3:** [texto linha 3 — bloco primary, máx 5 palavras]

(Variações B, C, D, E no mesmo formato.)
```

### Regras dos campos l1/l2/l3

| Campo | Fonte | Limite |
|---|---|---|
| `l1` | Voz da fonte de autoridade da marca (E2) — tom pessoal/institucional conforme a marca | 4 palavras |
| `l2` | Dado mais surpreendente do E1 | 3 palavras, MAIÚSCULAS |
| `l3` | Complemento que cria contexto | 5 palavras |

Cada variação testa um ângulo distinto. **O conjunto l1+l2+l3 deve ser legível em 0,3 s a 168×94 px** (Glance Test). Se precisar de mais de 1 s para absorver, reescrever.

## Passo 5 — Estrutura final do hooks.md

```markdown
---
marca: <marca>
tema: "[título do tema]"
data: [AAAA-MM-DD]
tipo: hooks
etapa: E3-E4
responsavel: Rex
gate: [a preencher na aprovação E4]
---

# E3 — Hooks + Título + Thumbnail
## YouTube (se Branch B)
## Carrossel
## Stories
## Reels (se Branch B)
## Thumbnail
```

## Passo 6 — Depositar e acionar o Pixel

1. Salvar em `Entregas/Sistema1x10/<marca>/<slug-do-tema>/hooks.md`.
2. Rodar o depositor de derivados (mecânica na etapa **E5/Cop — SOP-064** no pacote, renumerado na instalação).
3. **Só se Branch B / YouTube ativo:** acionar o Pixel para gerar as thumbnails (etapa **E3/Pixel — SOP-063** no pacote). Confirmar que a seção `## Thumbnail` está completa antes. Se a marca não tem YouTube, **não há thumbnail e o Pixel não é acionado nesta etapa** (E3); o Pixel entra só em E5 (SOP-065) para Reels/carrossel, conforme as plataformas ativas.

## Checklist do Rex antes de entregar

- [ ] Hooks só dos formatos ativos da marca (derivados das plataformas/branches do DI-004)
- [ ] Títulos (se YouTube ativo) com 1 recomendado
- [ ] Seção `## Thumbnail` **só se Branch B/YouTube ativo** — 5 variações (A–E), cada uma com l1/l2/l3
- [ ] Cada variação testa um ângulo diferente
- [ ] Glance Test mental (0,3 s / 168×94 px)
- [ ] `hooks.md` depositado no flow
- [ ] Pixel acionado **só se YouTube ativo** (etapa E3/Pixel — SOP-063)

## Referências

- [[FT-004-sistema-1x10]]
- **Etapa E3/Pixel** — produção das thumbnails (SOP-063 no pacote, renumerado na instalação)
- **Etapa E5/Cop** — onde os hooks de carrossel viram copy (SOP-064 no pacote, renumerado na instalação)
