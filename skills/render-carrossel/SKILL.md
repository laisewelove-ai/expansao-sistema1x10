---
name: render-carrossel
description: >-
  Renderiza os PNGs do carrossel do Sistema 1×10 (E5) localmente, a partir do
  carrosseis.md que o Cop produz e das cores/fontes do DI-003-<marca> do aluno.
  Use quando o tema já tem carrosseis.md (saída do Cop, SOP-064) e você precisa
  dos slides em 1080×1350 (Instagram 4:5) sem depender de scripts externos, API
  paga ou do estúdio da Laise. Caminho default do render programático do
  carrossel (SOP-065 Parte B).
---

# Skill — render-carrossel

> Transforma `carrosseis.md` (markdown do Cop, E5) + `DI-003-<marca>` (design
> system do aluno) em `slide-01.png … slide-NN.png` em **1080×1350px (4:5)**.
> 100% local, custo zero, sem API key, sem Python, sem `~/Sites`, sem
> `aprovacao-visual`. Mesma abordagem do **SOP-066** (HTML/CSS embutido → PNG
> via Puppeteer headless, sem framework). Cross-ref: **SOP-065 Parte B**.

## Quando usar

- E5 do pipeline 1×10, depois que o Cop entregou o `carrosseis.md` (SOP-064).
- A marca usa carrossel em ao menos uma plataforma (Instagram/LinkedIn) — ver
  o gate da SOP-065 Parte B.
- O aluno quer o render **programático** (reprodutível, em lote). Quem não tem
  Node/Puppeteer usa o **Fallback Tier 1** (Canva manual) abaixo.

## Arquivos desta skill

| Arquivo | Papel |
|---|---|
| `template.html` | UM slide 1080×1350 standalone, todo parametrizado por tokens (`__COR_FUNDO__`, fontes, headline/subhead/corpo, número, marca). Sem valor de marca hard-coded — só fallbacks neutros. |
| `render.mjs` | Node + Puppeteer: lê `config.json`, injeta no template, exporta `slide-NN.png` em 1080×1350. |
| `config.example.json` | Exemplo de config (tokens + array de slides). Copie e preencha. |

## Princípio inegociável

**Cores e fontes vêm SEMPRE do `DI-003-<marca>`.** Nada de marca específica é
hard-coded — nem no template, nem no script. Se uma seção do DI-003 estiver
vazia, o `render.mjs` cai num **fallback neutro sinalizado** (aviso no console)
em vez de inventar a identidade. Se a paleta/tipografia inteira estiver vazia,
roteie para a **Iris** preencher o DI-003 antes de renderizar.

## Pré-requisito (instalar uma vez)

Nesta pasta da skill:

```bash
cd "Expansões/curso-weagency/skills/render-carrossel"
npm init -y          # se ainda não houver package.json
npm i puppeteer      # baixa o Chromium headless embutido — sem API, sem chave
```

> Puppeteer já traz um Chromium próprio. Não precisa de navegador instalado, de
> conta, nem de internet depois do download inicial (exceto se as fontes forem
> via `@import` de Google Fonts — ver "Fontes" abaixo).

## Processo passo a passo

### 1. Ler o `carrosseis.md`
Saída do Cop (SOP-064), em
`Entregas/Sistema1x10/<marca>/<tema>/carrosseis.md`. Cada carrossel tem 10
slides após a linha `**Slides:**`:

- `Slide 1 (capa): prefix="…", script="PALAVRA", suffix="…"`
- `Slide N (corpo VN): headline="…", subhead="…"`
- `Slide 10` = CTA / conclusão acionável.

### 2. Ler o `DI-003-<marca>` (nunca de memória)
Extraia, sempre do arquivo do design system do aluno:
- **Paleta (§2):** fundo, texto, acento, fundo-de-acento.
- **Tipografia (§3):** família display + família corpo (e pesos).
- **Espaçamento (§4):** confirme a escala — o template usa base 8px; ajuste os
  tokens `--gap-*`/`--pad` no `template.html` só se a marca declarar outra régua.

### 3. Preencher o `config.json`
Copie `config.example.json` e mapeie **um config por carrossel** (C1, C2, C3):

| Origem (carrosseis.md) | Campo no config |
|---|---|
| Slide 1 capa: `prefix`+`script`+`suffix` | slide `{ "tipo":"hook", "headline": "<prefix script suffix>", "subhead": "<gancho opcional>" }` |
| Slide N corpo: `headline` | `{ "tipo":"corpo", "headline": "<headline>", "corpo": "<subhead>" }` |
| Slide 10 (CTA) | `{ "tipo":"cta", "headline": "<chamada>", "corpo": "<ação>" }` |
| `**Kicker:**` | `"kicker"` (raiz) e/ou por slide |
| DI-003 paleta/tipografia | bloco `"tokens"` |

Tipos de slide → layout no template:
- `hook` → slide 1, fundo de acento, headline gigante + faixa de destaque.
- `corpo` → slides intermediários, headline + corpo, badge de número.
- `cta` → último slide, fundo cheio na cor de acento + "botão" visual.

Copie o **texto exato** do `carrosseis.md` — não reescreva (a copy já passou
pelo gate E4/E5).

### 4. Rodar o render
```bash
node render.mjs config.json ./saida
# saída: ./saida/slide-01.png … slide-NN.png  (1080×1350 @2x)
```
Para os 3 carrosseis, rode 3 vezes apontando para pastas distintas, ex.:
```bash
node render.mjs c1.json "Entregas/Sistema1x10/<marca>/<tema>/carrosseis/renders/c1"
node render.mjs c2.json "Entregas/Sistema1x10/<marca>/<tema>/carrosseis/renders/c2"
node render.mjs c3.json "Entregas/Sistema1x10/<marca>/<tema>/carrosseis/renders/c3"
```

### 5. Validar (VQ antes de aprovar)
- Dimensão **1080×1350** (4:5) em todos os PNGs.
- Slide 1 é o **hook** destacado; último é o **CTA**.
- Cores/fontes batem com o `DI-003-<marca>` (sem fallback neutro indevido —
  confira os avisos do console).
- Texto idêntico ao `carrosseis.md`, sem corte/overflow, legível a swipe-speed.
- Salvar os renders em
  `Entregas/Sistema1x10/<marca>/<tema>/carrosseis/renders/` (mesma pasta do
  Tier 2 — mantém o flow consistente) e registrar no flow os caminhos.

## Fontes

- **Fontes do sistema** (serif/sans nativas): deixe `tokens.fontFaceCss` vazio
  e ponha a família em `fonteDisplay`/`fonteCorpo`.
- **Google Fonts:** ponha um `@import` em `tokens.fontFaceCss` (ver o exemplo) —
  exige internet no momento do render.
- **Arquivos de fonte da marca (.woff2):** use `@font-face` com `url()` em
  `tokens.fontFaceCss` apontando para o caminho local do arquivo. Totalmente
  offline. Sempre as famílias declaradas no DI-003 — nunca de outra marca.

## Fallback Tier 1 — sem Node/Puppeteer (Canva manual)

Se o aluno não tem Node nem quer instalar Puppeteer, o `carrosseis.md` ainda
vira post à mão (espelha a SOP-065 → "Caminho manual"):

1. Abra o `carrosseis.md` — cada slide já tem o texto pronto.
2. No **Canva** (ou Figma/Keynote/PowerPoint), crie um documento
   **1080×1350 (4:5)**.
3. Aplique as cores e fontes do `DI-003-<marca>` (paleta §2, tipografia §3).
4. Um slide por bloco do `carrosseis.md`; **copie o texto exato**, não
   reescreva.
5. Foto por slide seguindo a direção de imagem do DI-003 §6 (banco da marca ou
   Unsplash/Pexels); sem repetir foto no mesmo carrossel.
6. Exporte cada slide como PNG e salve em
   `Entregas/Sistema1x10/<marca>/<tema>/carrosseis/renders/`.
7. Registre os caminhos no flow e notifique o aprovador (gate E8).

## Anti-padrões

- Hard-codear cor/fonte de marca específica no template ou no config — sempre
  do DI-003.
- Renderizar com DI-003 de paleta/tipografia vazia sem rotear para a Iris (ou
  sem sinalizar o fallback neutro).
- Reescrever a copy do `carrosseis.md` (ela já passou pelo gate).
- Slide fora de 1080×1350 / proporção errada.
- Slide 1 sem hook ou último sem CTA.

## Referências

- **SOP-065 Parte B** — slides de carrossel no E5; esta skill é o caminho
  default do render programático.
- **SOP-064** — o Cop produz o `carrosseis.md` (formato de origem).
- **SOP-066** — Caderno Secreto: mesma abordagem HTML embutido → PNG/Puppeteer.
- **DI-003-<marca>** — paleta, tipografia, espaçamento, direção de imagem.
