---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-E5 — Criar Copy (Cop)"
dono: cop
acionado_por: "E5 — hooks aprovados (E4) · cada bloco concluído deposita imediatamente no flow"
output: "carrosseis.md com 3 carrosseis estruturados + seção Slides para cada um · entrega depositada no flow"
reutilizavel: true
referencias: [FT-004-sistema-1x10, SOP-069-1x10-transversal-cop-tom-de-voz, SOP-065-1x10-e5-pixel-reels-carrossel]
tags: [cop, carrossel, conteudo, copy, deposito, flow, sistema-1x10]
---

# SOP-064 — 1x10-E5 · Criar Copy (Cop)

> **Cópia generalizada para o curso We Agency.** O Cop produz a copy de E5 para a marca do aluno (`<marca>`), sempre na voz definida no `DI-004-<marca>` (seção Tom de Voz) e no caderno de voz da marca (SOP-069, que no curso é um template a preencher por marca). A **estrutura técnica** do `carrosseis.md` (parser, 10 slides, capa/corpo) é universal; a **voz** é 100% da marca. `<marca>` é o slug resolvido no brief do Larry em runtime.

## Propósito

Guiar o Cop na produção da copy de E5 — principalmente o `carrosseis.md`: o arquivo que define os 3 carrosseis do tema, com estrutura exata para o gerador (SOP-065) produzir os slides sem intervenção manual. Trata **o que escrever** e **como depositar**, não como gerar imagens (Pixel, SOP-065).

## O que é um carrossel no Sistema 1×10

- **3 carrosseis por tema** (C1, C2, C3), com swipe.
- **Cada carrossel = EXATAMENTE 10 slides** (1 capa + 9 de corpo; slide 10 = CTA/conclusão acionável).
- **Distribuir o conteúdo nos 10 slides para cada um respirar** — sem amontoar, sem esvaziar.
- **Formato visual:** conforme o componente carrossel do `DI-003-<marca>` (tipicamente 1080×1350 / 4:5).
- **Cada carrossel tem um ângulo único.**

**Regra de ouro:** se os 3 carrosseis forem "mesma ideia, ordem diferente", o Cop reescreve antes de entregar.

**Regra fixa:** 10 slides exatos por carrossel, sem exceção.

## Inputs obrigatórios

- `hooks.md` aprovado (E4)
- `pesquisa.md` do tema (E1)
- Script (E5), se a marca produz vídeo

## Passo 1 — Mapear os 3 ângulos

| Carrossel | Pergunta que responde | Público-alvo do ângulo |
|---|---|---|
| C1 | Qual é o erro / problema central? | Quem ainda não sabe |
| C2 | Qual é a descoberta / dado surpreendente? | Quem acha que já sabe |
| C3 | Qual é o caminho / decisão prática? | Quem quer agir |

Pontos de partida adaptáveis ao tema. Inegociável: ângulos distintos.

## Passo 2 — Escrever cada carrossel

### 2.1 Hook (capa)
Vem do hook aprovado em E4. O Cop usa o aprovado, não reescreve sem justificativa.

### 2.2 Kicker
Identificador de canal/marca, lowercase (ex.: o handle/nome da marca conforme `DI-003-<marca>`).

### 2.3 Slide de capa
Divide a frase do hook em 3 campos: `prefix` (contexto), `script` (palavra-chave em destaque, 1–3 palavras MAIÚSCULAS), `suffix` (fecha a frase). `prefix` + `script` + `suffix` = a frase completa.

### 2.4 Slides de corpo
Cada slide de corpo = **uma fatia da prosa da fonte de autoridade da marca** (fundador, especialista interno, ou documentação técnica — conforme o `DI-004-<marca>`; pode ser marca sem rosto), com voz, dado e o "pulo do gato". Não é título seco inventado pelo Cop, nem textão amontoado.

- **TÍTULO** do slide = **1ª frase da prosa** (fonte de destaque do `DI-003-<marca>`; se a marca tiver fallback de acento configurado, o gerador trata).
- **CORPO** = resto da prosa (fonte de corpo, auto-fit), pode ter mais de uma linha.
- O **respiro** vem de distribuir a prosa em mais slides, nunca de comprimir o slide.

São 9 slides de corpo (2 a 10). Slide 10 = CTA ou conclusão acionável.

## Passo 3 — Alternar variações de corpo (V1–V9)

Variações alternam visual (foto vs. fundo claro com elemento). Padrão recomendado: alternar V1/V2 ao longo dos 9 slides. **Nunca** todos os slides na mesma variação.

## Passo 4 — Escrever o carrosseis.md

O parser do gerador (SOP-065) lê este formato; desvio ativa fallback genérico. **Sempre 10 slides por carrossel.**

```markdown
## CARROSSEL 1
**Hook:** [frase completa do hook aprovado]
**Kicker:** [marca lowercase]
**Slides:**
- Slide 1 (capa): prefix="[antes]", script="[PALAVRA CHAVE]", suffix="[depois]"
- Slide 2 (corpo V1): headline="[1ª frase da prosa]", subhead="[resto da prosa]"
- … (até Slide 10)
```

### Regras de formatação do parser
- A linha `**Slides:**` é o gatilho — exatamente assim.
- Cada slide começa com `- Slide N`.
- Parênteses definem o template: `(capa)` ou `(corpo VN)`.
- Campos com aspas duplas: `campo="valor"`.
- O `kicker` vem da linha `**Kicker:**`, não inline.

## Anti-padrões

- Capa genérica que qualquer marca poderia usar.
- Todos os slides em V1 (sem ritmo).
- `script` com mais de 3 palavras.
- Slide sem dado/insight concreto.
- Título seco inventado pelo Cop em vez da 1ª frase da prosa.
- 3 carrosseis com o mesmo ângulo.
- Textão amontoado num slide (distribua em mais slides).
- Menos ou mais de 10 slides.

## Passo 5 — Depositar no flow

1. Salvar em `Entregas/Sistema1x10/<marca>/<slug-do-tema>/carrosseis.md`.
2. Rodar o depositor de derivados (molde — script/caminho concretos vêm da instalação do stack).

Depois o Pixel roda o gerador visual (SOP-065).

## Checklist antes de entregar

- [ ] 3 carrosseis com ângulos distintos
- [ ] Cada carrossel com EXATAMENTE 10 slides
- [ ] Cada slide de corpo é fatia da prosa (1ª frase = título; resto = corpo)
- [ ] Capa com `prefix` + `script` (1–3 palavras MAIÚSCULAS) + `suffix`
- [ ] `kicker` na linha própria
- [ ] Slides de corpo alternam variações
- [ ] Slide 10 é CTA/conclusão acionável
- [ ] Seção `**Slides:**` no formato do parser
- [ ] Voz conferida contra `DI-004-<marca>` + caderno de voz (SOP-069)
- [ ] Depositado no flow

---

# Depositar a entrega no flow

> Mecânica de depósito de qualquer bloco de E5/E6 no flow. O caminho reverso (editar copy já depositada) é o SOP-070.

## Regra de ouro
> Arquivo em `Entregas/` sem registro correspondente no flow = entrega fantasma.

> **Regra de velocidade (v2):** cada agente deposita **imediatamente** ao concluir seu bloco. Não aguarda QA de terceiro nem outro agente. O flow é a fonte de verdade.

## Ordem de depósito por agente

> **Os formatos depositados derivam das plataformas/branches ativas do `DI-004-<marca>`, não são fixos.** Carrossel, Stories e Reels são formatos de Instagram; Stories e Reels só existem se a marca tem Instagram. Carrossel também pode ir para LinkedIn. **Não trate Stories como obrigatório de Branch A** — uma marca B2B só-LinkedIn deposita carrossel/post mas não Stories nem Reels. O Cop deposita exatamente os formatos que a marca usa.

| Agente | Quando deposita | Bloco (só os formatos ativos da marca) |
|---|---|---|
| Cop | Ao terminar script (se Branch B / YouTube ativo) | Script → yt1 |
| Cop | Ao terminar os formatos de feed/post (E5) | Carrosseis c1/c2/c3 (Instagram/LinkedIn) + Stories s1/s2/s3 (só se Instagram) |
| Cop | Ao terminar os formatos de vídeo curto (E5, se Instagram ativo) | Reels r1/r2/r3 |
| Charta | Ao terminar caderno (E6, se a marca usa) | Caderno |

## Mecânica

O depósito reflete cada bloco concluído no flow (via o mecanismo configurado na instalação — migration/upsert). Para cada derivado: `headline`, `hook`, `content`, `status = 'pronto'`, `agent`, `depositedAt`; atualizar `pStep` da etapa. Verificar no flow antes de encerrar a sessão.

## O que NÃO fazer

- Criar o arquivo em `Entregas/` e considerar concluído sem verificar o flow.
- Pular a verificação pós-sessão.

## Depósito na dash (opcional · Tier 2)

Se a marca usa a dash visual (Flow, Tier 2), deposite cada peça como um derivado no array `derivados[]` do tema — um `novoDerivado(type,label)` por peça com `headline`/`hook`/`content` preenchidos — seguindo o [[SOP-depositar-na-dash]] (e **bumpar `WEWIKI_1X10_SEED_VERSION`**). Opcional: o `carrosseis.md` em `Entregas/Sistema1x10/<marca>/<tema>/` é o espelho — o aluno Tier 1 (só-markdown) opera sem a dash.

## Referências

- [[FT-004-sistema-1x10]]
- **Etapa E5/Pixel** — geração visual dos slides e reels (SOP-065 no pacote, renumerado na instalação)
- **Etapa transversal/Cop** — caderno de voz da marca, template a preencher por marca (SOP-069 no pacote, renumerado na instalação)
- **Etapa E3/Rex** — onde os hooks de carrossel são produzidos (SOP-062 no pacote, renumerado na instalação)
- **Etapa transversal/Mack** — caminho reverso, editar copy já depositada (SOP-070 no pacote, renumerado na instalação)
