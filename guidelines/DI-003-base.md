---
tipo: diretriz
codigo: DI-003-<marca>
titulo: Design System — <nome da marca>
tags: [marca, <marca>, design-system, identidade-visual, paleta, tipografia, componentes]
autora: Iris
data: <AAAA-MM-DD do onboarding>
status: <rascunho|ativo>
contexto-de-marca: DI-004-<marca>
---

# DI-003-<marca> — Design System · <nome da marca>

> **Template em branco do curso We Agency.** Este é o esqueleto do design system da marca do aluno. O conteúdo é preenchido no `/onboarding` (ver `sops/SOP-conduzir-onboarding-1x10.md`), com a Iris escrevendo o domínio visual. Substitua todo `<...>` pelos valores reais da marca. **Nada aqui é uma regra universal** — cada marca define a sua paleta, tipografia e componentes. Os valores de exemplo do template-fonte (We Love Chile) foram removidos de propósito; não os copie como default.
>
> Lido por todo agente antes de qualquer entrega da marca. Edições passam pela Iris via [[SOP-014-criar-design-system]]. O contexto de marca (identidade, história, público, produto, tom de voz, diferenciais) vive em [[DI-004-<marca>]].

Assets físicos (fontes, CSS de tokens, logos, ícones, elementos, stamps, media-kit) vivem em:
`Wiki equipe/Diretrizes/DI-003-<marca>-assets/` (criar no onboarding se a marca tiver assets próprios).

---

## Índice rápido

**Design System**
- [[#0. Pontos de partida (opcional — troque depois)]]
- [[#1. Identidade visual (resumo)]]
- [[#2. Paleta de cores]]
- [[#3. Tipografia]]
- [[#4. Escala de espaçamento]]
- [[#5. Componentes visuais]]
- [[#6. Estilo de imagens]]
- [[#7. Voz — exemplos canônicos]]
- [[#8. Componentes específicos da marca (opcional)]]

---

## 0. Pontos de partida (opcional — troque depois)

> ⚠️ **Isto NÃO é regra, é andaime.** Para o aluno **solo, iniciante e sem identidade visual fechada**, a folha em branco de `<#hex>` trava a sessão. Aqui vão sementes **substituíveis** só para destravar: escolha uma e ajuste, ou ignore tudo e monte do zero. Nenhuma delas é a paleta/fonte de nenhuma marca real do curso. Assim que a marca tiver valores próprios, **apague esta seção** e preencha as §2 e §3 com o que é seu. A Iris oferece estes pontos de partida no onboarding via [[SOP-014-criar-design-system]] — e sempre como sugestão, nunca como default silencioso.

### Paletas-semente (escolha no máximo uma; troque qualquer hex)

**A — Neutro quente + acento terroso** (boa para marca calorosa/artesanal/local)
| Papel | Valor | Intenção |
|---|---|---|
| Primária | `#2F2A26` | texto/âncora escura quente |
| Fundo | `#F7F3EC` | canvas claro, papel quente |
| Acento | `#C2663A` | destaques, CTAs, tags |
| Apoio | `#7C8B6F` | secundário sereno |

**B — Frio sóbrio + acento vivo** (boa para B2B/tech/serviço sério)
| Papel | Valor | Intenção |
|---|---|---|
| Primária | `#1B2A3A` | âncora corporativa |
| Fundo | `#F4F6F8` | canvas claro neutro |
| Acento | `#2E8C9E` | links, destaques |
| Apoio | `#5B6B7B` | textos secundários |

**C — Monocromático contrastado + 1 acento** (boa para editorial/minimalista)
| Papel | Valor | Intenção |
|---|---|---|
| Primária | `#111111` | texto/títulos |
| Fundo | `#FFFFFF` | canvas |
| Acento | `#E5484D` | um único ponto de cor por composição |
| Apoio | `#6E6E6E` | cinza de apoio |

### Pares tipográficos seguros (Google Fonts, gratuitos; troque à vontade)

1. **Fraunces** (display/serif, títulos) + **Inter** (sans, corpo) — caráter editorial + legibilidade.
2. **Space Grotesk** (sans com personalidade, títulos) + **IBM Plex Sans** (corpo) — moderno, bom para tech/B2B.
3. **Libre Franklin** (títulos) + **Source Sans 3** (corpo) — neutro confiável, funciona em quase tudo.

> Regra do andaime: se você adotar um destes, registre no §2/§3 com a nota "ponto de partida do onboarding — revisar". Não deixe que vire a identidade definitiva por inércia.

---

## 1. Identidade visual (resumo)

- **Nome da marca:** <preencher no onboarding>
- **Descritores de voz/tom:** <preencher no onboarding — ex.: 3 a 5 adjetivos>
- **Público:** <preencher no onboarding — quem é, o que busca, qual a dor/insegurança>

---

## 2. Paleta de cores

> Preencher com as cores reais da marca. Defina um papel para cada cor (primária, âncora, fundo, acentos). Use tokens CSS nomeados pela marca (ex.: `--<marca>-primaria`).

| Papel | Token | Valor | Intenção |
|---|---|---|---|
| Primária | `--<marca>-primaria` | `<#hex>` | <onde usar / onde não usar> |
| Âncora | `--<marca>-ancora` | `<#hex>` | <texto, ícones, fundos sérios> |
| Fundo principal | `--<marca>-fundo` | `<#hex>` | <canvas / proporção dominante> |
| Acento | `--<marca>-acento` | `<#hex>` | <destaques, tags, badges> |
| <papel adicional> | `<token>` | `<#hex>` | <intenção> |

**Regra de proporção (opcional):** <ex.: 60-30-10, definir no onboarding se a marca tiver uma>.

---

## 3. Tipografia

> Preencher com as famílias reais da marca, pesos e uso. Indicar onde cada família é permitida e onde não.

| Papel | Família | Pesos | Uso |
|---|---|---|---|
| Primária universal | `<fonte>` | `<pesos>` | <títulos, corpo, UI> |
| Display expressivo | `<fonte>` | `<peso>` | <frases de impacto, limite de palavras> |
| <papel adicional> | `<fonte>` | `<peso>` | <uso> |

**Regras absolutas (definidas no onboarding):**
- <ex.: sentence case vs. ALL CAPS, onde cada um vale>
- <limite de palavras para fontes display>
- <fontes proibidas em dashboards/one-pagers, se houver>

---

## 4. Escala de espaçamento

Unidade base: <ex.: 8px — definir no onboarding>

| Token | Valor |
|---|---|
| `--space-xs` | <preencher> |
| `--space-sm` | <preencher> |
| `--space-md` | <preencher> |
| `--space-lg` | <preencher> |
| `--space-xl` | <preencher> |

---

## 5. Componentes visuais

> Preencher conforme os componentes que a marca usa (botões, cards, chips, bordas, radii, sombras, regras de gradiente/emoji). Remover linhas que não se aplicam.

- **Botões primários:** <preencher>
- **Botões secundários:** <preencher>
- **Cards:** <preencher>
- **Chips/tags:** <preencher>
- **Bordas / radii / sombras:** <preencher>
- **Gradientes / emoji no chrome:** <permitido? proibido? definir>

---

## 6. Estilo de imagens

- **Fotográfico:** <tratamento, mood, tipo de cena — preencher>
- **Ilustração:** <estilo, biblioteca de elementos, se houver>
- **Ícones:** <set próprio? genérico? regra de mistura>

---

## 7. Voz — exemplos canônicos

> 3 a 5 frases de exemplo que soam como a marca, capturadas no onboarding. Servem de calibragem para Cop/Pixel.

1. "<exemplo de voz da marca>"
2. "<exemplo de voz da marca>"
3. "<exemplo de voz da marca>"

**Tom:** <síntese do tom em 1 frase>
**Pronomes:** <quais usar / quais evitar>
**O que evitar:** <antipadrões de voz da marca>

---

## 8. Componentes específicos da marca (opcional)

> Algumas marcas têm componentes próprios (cartão-título, carrossel com layout específico, thumbnail com âncora de rosto). Documentar aqui apenas os que a marca de fato usa, no padrão capturado pela Iris no onboarding. Se a marca não tiver componentes próprios, remover esta seção.

### Componente — Carrossel (formato 4:5)

- **Dimensão:** <ex.: 1080×1350 px — confirmar>
- **Estrutura de slides:** <quantos slides, capa + corpo + CTA — confirmar com o pipeline E5>
- **Capa:** <layout, kicker/assinatura, hierarquia tipográfica>
- **Slides de conteúdo:** <alternância de fundo, alinhamento, hierarquia>
- **Regras gerais:** <maiúsculas, diagonal, paleta do editor>

### Componente — Thumbnail YouTube (se a marca usa YouTube)

- **Dimensão:** 1280×720 px (16:9). Área de segurança de texto: margem confortável em todos os lados.
- **Glance Test:** legível a 168×94 px em 0,3 s. Se não funcionar nesse tamanho, refazer. (Regra de mecânica universal — vale para qualquer marca que faça thumbnail.)
- **Âncora de identidade:** <rosto da fundadora? produto? mascote? — definir>
- **Texto de impacto:** <limite de palavras, contraste mínimo>
- **Paleta e tipografia:** referenciar §2 e §3 (SSOT).

---

## Referências

- [[DI-004-<marca>]] — contexto de marca (identidade, história, público, produto, voz, diferenciais)
- [[SOP-014-criar-design-system]] — como a Iris cria/atualiza o design system
- [[DI-001-convencoes-de-nomeacao]]
- [[DI-002-convencoes-de-frontmatter]]
