---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-E6 — Criar Caderno Secreto (Charta)"
dono: charta
acionado_por: "E6 — etapa padrão do pipeline: aprofundar o tema da semana num caderno visual standalone"
reutilizavel: true
referencias: [FT-004-sistema-1x10, SOP-064-1x10-e5-cop-criar-copy]
tags: [charta, caderno, infografico, e6, sistema-1x10]
---

# SOP-066 — 1x10-E6 · Criar Caderno Secreto (Charta)

> **Etapa padrão do pipeline 1×10.** O "Caderno Secreto" é o artefato de **E6**: um material visual aprofundado (HTML standalone, formato **álbum visual**) que pega o tema da semana e o desdobra numa peça de leitura imersiva — hero + N estações verticais, uma ideia por estação. Todo tema do pipeline gera o seu caderno. O artefato aplica o design system da marca (`DI-003-<marca>`): paleta, tipografia, direção de imagem e identidade. `<marca>` é o slug resolvido no brief do Larry em runtime.

## Quando aciona

E6, automaticamente, depois de E5 (copy aprovada). O Charta deriva o caderno da copy que o Cop entregou — não inventa conteúdo novo, aprofunda visualmente o que já foi aprovado.

## O que é o Caderno Secreto

Arquivo **HTML standalone** (CSS embutido, sem framework pesado: sem React/JSX, JS mínimo) que apresenta o tema em **formato álbum visual**. A marca o abre/publica como uma peça de leitura visual: o leitor scrolla ou navega por sessões como se fosse um deck.

Características universais do artefato:

- **HTML standalone com CSS embutido.** JS mínimo: toggle claro/escuro, navegação por sessões e fallback de imagem. Nada de bibliotecas pesadas.
- **Layout álbum visual:** 1 hero full-bleed + N estações verticais. Cada estação = 1 bloco visual (visual + texto curto).
- **Fontes da marca** carregadas via `@font-face`, **parametrizadas no `DI-003-<marca>`** (seção Tipografia). Nunca tipografia hard-coded de outra marca — o caderno usa as famílias que a marca declarou no onboarding.
- **Tema default conforme o `DI-003-<marca>`** (claro ou escuro — o que a marca declarou no design system; não impor estética escura), com toggle claro/escuro persistido em `localStorage` quando o design system permitir os dois modos.

## Estrutura do entregável

### 1. Hero (abertura)

Hero full-bleed com foto/arte de fundo da marca, título grande, subtítulo curto e (opcional) tagline expressiva na fonte display do `DI-003-<marca>`. Background com **máscara local** (halo radial centrado atrás do texto) em vez de overlay full-screen — a imagem da marca respira nas bordas e o texto lê na primeira leitura.

### 2. Navegação por sessões (show/hide)

O caderno é navegado por **sessões isoladas**: só uma sessão aparece por vez. Tabbar abaixo do hero, 1 chip por capítulo + 1 para a abertura, com numeração `00, 01, 02…`. No fim de cada sessão, um botão grande leva à próxima. URL hash (`#cap=<slug>`) sincroniza para link direto e back/forward do navegador. Scroll instantâneo (jump) ao trocar de sessão, não rolagem animada.

### 3. Hero por capítulo (chap-head)

Cada capítulo abre com uma **sessão hero própria** (≈100vh) com imagem de contexto da marca, número/título do capítulo e subtítulo na fonte display. É a "porta de entrada" do capítulo — confirma onde o leitor está. Mesma régua de máscara local do hero principal.

### 4. Estações (conteúdo)

Cada estação carrega **uma única sentença pedagógica curta** (~25 palavras máx.) acompanhada de **um visual**. Se uma ideia precisa de 3 frases, vira 3 estações (cada uma com seu visual). Ordem canônica por estação: **label curto → frase-hook → visual → legenda**. Texto centralizado, prose com `max-width` confortável. **Texto em cima, visual embaixo** — o leitor lê o conceito antes de ver a ilustração que o reforça.

### 5. Money lines (frases de pico)

1 a 2 por caderno: a frase canônica que define o conceito-chave do tema, tratada com a fonte display + glow/destaque do `DI-003-<marca>`. Centralizada, com `max-width` — destaque conceitual, não bandeira gigante. Posicionada no momento de pico emocional da narrativa.

### 6. Divisores entre capítulos

Divisor visual (estilo "seta apontando para baixo" + rótulo curto de 2–4 palavras) **antes** do botão de próxima sessão, anunciando a virada. Cor escolhida pelo tom temático da transição, dentro da paleta do `DI-003-<marca>`.

### 7. Fechamento (duas camadas)

O caderno termina com um **fechamento de duas camadas**, nesta ordem:

1. **Camada afetiva** — bloco de síntese: eyebrow + síntese do tema em 1–2 linhas + gancho conceitual na fonte display + 1–2 frases conectando o tema ao todo. Inclui um card "gancho" com teaser do próximo material.
2. **Camada navegacional** — botão/CTA clicável para o próximo caderno da série (ou para o índice/canal da marca quando for o último da sequência).

A síntese da camada 1 é uma versão **curta** do fechamento — o conteúdo completo vive na copy aprovada (E5).

### 8. Rodapé

Logo da marca + linha de assinatura curta do caderno (tema, número da peça). Encerramento limpo, sem CTA agressivo.

## Princípios de produção (genéricos)

1. **Estação = 1 sentença + 1 visual.** Se uma ideia precisa de 3 frases, vira 3 estações. É álbum visual, não livro.
2. **Aplicar o `DI-003-<marca>`:** paleta, tipografia (famílias + pesos), direção de imagem e identidade da marca — nunca tokens ou fontes de outra marca.
3. **Tradução em linha de jargão:** toda palavra técnica vem com explicação conversacional na primeira menção. O leitor nunca descobre por intuição.
4. **Zero duplicatas de imagem:** cada visual aparece 1×. VQ pós-fechamento confirma.
5. **Sincronia de superfícies:** o texto do caderno vive em sincronia com a copy aprovada (E5) — o Charta não inventa conteúdo novo, deriva do que o Cop entregou.
6. **Backup antes de cada edição** do arquivo.
7. **Validação visual** de cada imagem gerada antes de aplicar (conferir conceito, idioma, ausência de texto indevido, fidelidade à direção do `DI-003`).

## Geração de imagem

Usar a skill `gerar-imagem` embarcada (Caminho A — `codex exec` via OAuth Codex/ChatGPT do aluno, custo zero; ver [[SOP-017-gerar-imagem-estilizada]]), mesmo caminho do Pixel. Validar cada imagem por leitura multimodal antes de aplicar. Sem `codex` disponível, cair no fallback briefing/manual (SOP-017 Caminho C) e sinalizar em vez de aplicar placeholder.

## Depósito

O caderno é depositado/publicado conforme o canal configurado no `DI-004-<marca>` (E9, Pub). Registrar o caderno no flow do tema como derivado de E6.

## Anti-padrões

- Importar identidade visual ou tipografia de outra marca em vez do `DI-003-<marca>`.
- Inventar conteúdo que não veio da copy aprovada em E5.
- Duplicar imagens; pular a VQ de duplicatas.
- Texto longo por estação (textão) em vez de 1 sentença + 1 visual.
- Overlay full-screen escurecendo a imagem da marca em vez de máscara local atrás do texto.

## Depósito na dash (opcional · Tier 2)

Se a marca usa a dash visual (Flow, Tier 2), deposite a URL do caderno no campo `caderno.url` do tema, seguindo o [[SOP-depositar-na-dash]] (`t.caderno.url = '…'` e **bumpar `WEWIKI_1X10_SEED_VERSION`**). Opcional: o HTML standalone em `Entregas/Sistema1x10/<marca>/<tema>/` é o espelho — o aluno Tier 1 (só-markdown) opera sem a dash.

## Referências

- [[FT-004-sistema-1x10]]
- SOP-064 — copy de E5 (fonte do conteúdo que o caderno aprofunda)
- [[DI-003-<marca>]] — design system da marca (paleta, tipografia, imagens)
- [[DI-004-<marca>]] — contexto de marca e canal de publicação
