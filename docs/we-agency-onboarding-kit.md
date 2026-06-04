---
tipo: doc
titulo: "Kit de Onboarding — Sistema 1×10 para Alunos We Agency"
contexto: "Visão geral da entrega do Sistema 1×10 como deliverable do curso We Agency."
autor: Larry
status: ativo
relacionados: [FT-004-sistema-1x10, FT-003-instalar-uma-expansao, SOP-conduzir-onboarding-1x10, SOP-014-criar-design-system]
tags: [sistema-1x10, onboarding, we-agency, entrega-aluno, visao-geral]
---

# Kit de Onboarding — Sistema 1×10 (Curso We Agency)

> Documento embarcado na expansão `curso-weagency`. Visão geral de como o sistema se entrega ao aluno. O roteiro de perguntas detalhado vive no template `templates/entrevista-onboarding-1x10.md` e o procedimento de condução no `SOP-conduzir-onboarding-1x10`.
>
> **O que é isto.** A camada que transforma a marca de um aluno do curso We Agency num Sistema 1×10 funcionando. O resultado do onboarding é o par de Diretrizes de marca do aluno (contexto + design system), que é a única peça exclusiva do sistema. Tudo o mais (agentes, SOPs, pipeline) é idêntico para todo aluno e entra via instalação de expansão.

---

## 1. Como o sistema se entrega — as 3 camadas

| Camada | Igual para todo aluno? | O que é | Como o aluno recebe |
|---|---|---|---|
| **Motor** | ✅ Idêntico | Agentes de conteúdo (Rex, Cop, Pub, Ana) + design pack (Iris, Charta, Pixel) + SOPs + FT-004 | Instalação de expansão via [[FT-003-instalar-uma-expansao]] |
| **Marca** | ❌ Exclusivo | Contexto de marca (`DI-004-<marca>`) + design system (`DI-003-<marca>`) | **O onboarding** preenche os dois, a partir dos templates `DI-004-base` / `DI-003-base` |
| **Trilho** | ⚙️ Igual em código, dados isolados | Dashboard Flow + editor de carrossel + (opcional) storage próprio | Local-first; storage web é upgrade opcional |

O onboarding cobre **a camada Marca**. As outras duas são processo técnico de instalação.

---

## 2. Decisão de infraestrutura — local-first

**Todo aluno começa local.** O motor roda 100% na máquina dele: os agentes leem markdown e depositam markdown em `Entregas/Sistema1x10/<marca>/<tema>/`. O Obsidian é o visualizador grátis. Isso já é um sistema completo no dia 1, sem nenhuma conta externa.

**Storage web + Flow web = upgrade opcional (Tier 2).** Servem para: dashboard web, gates de aprovação (E4/E8) pelo celular, sincronização entre dispositivos. Não são o motor. Quando ofertado, cada aluno recebe **projeto/instância próprio** (dados isolados, nunca compartilhado entre marcas).

| Tier | Quem | Inclui |
|---|---|---|
| **Tier 1 (todos)** | Todo aluno | Pasta + agentes (expansão) + Obsidian como visualizador |
| **Tier 2 (opcional)** | Quem quer dashboard/gates no celular | Template de storage 1-clique + Flow web |

---

## 3. O onboarding — em uma frase

Sessão guiada conduzida pelo Larry (`/onboarding`). Captura a marca bloco a bloco (Bloco 0 → A–H) e gera `DI-004-<marca>` (contexto) e `DI-003-<marca>` (design system, via Iris). Marcação **🔴 bloqueante / 🟡 enriquece**. Detalhe das perguntas no template; detalhe da condução no `SOP-conduzir-onboarding-1x10`. O Bloco 0 governa o resto: modelo de negócio (B2C/B2B/local/ONG), setor regulado?, idiomas, plataformas — e o gate de elegibilidade v1 (ver `docs/escopo-lancamento-v1.md`).

---

## 4. O que acontece depois do onboarding (resumo do fluxo de entrega)

1. **Capturar respostas** → preencher `DI-004-<marca>` e `DI-003-<marca>` a partir dos templates `DI-004-base` / `DI-003-base`.
2. **Instalar a expansão de conteúdo** na máquina do aluno via [[FT-003-instalar-uma-expansao]] (traz Rex, Cop, Pub, Ana, Iris, Charta, Pixel + SOPs). *Esta expansão (`curso-weagency`) é esse bundle.*
3. **Corpus de voz** (opcional, alto impacto) — Pax transcreve 5–10 peças do aluno e refina o Bloco E. Se a marca quase não tem conteúdo, gravar áudio guiado da fonte de autoridade da marca como semente; nunca inventar voz.
4. **Primeiro ciclo de teste** — rodar E0→E10 do FT-004 com um tema piloto.
5. **Tier 2 opcional** — provisionar storage + Flow se o aluno quiser dashboard/gates no celular.

> ⚠️ **Dois tipos de asset — não confundir.** O acervo **BASE** (estilo visual, rosto da marca, paleta, referências de identidade) é capturado **no onboarding** e vive no `DI-003-<marca>` — é o que define *como* a marca se parece. Os assets **POR TEMA** (as fotos específicas de cada peça do ciclo, F1..Fn: a cena daquele carrossel, a thumbnail daquele tema) são coletados **no E5.5**, dentro de cada ciclo de produção (ver `sops/SOP-065-1x10-e5-pixel-reels-carrossel.md`, Parte D), depositados em `Entregas/Sistema1x10/<marca>/<tema>/fotos/`. O onboarding **não** coleta as fotos de cada tema — só o estilo base. Marca foto-dependente entrega os assets por tema no E5.5; marca que gera o visual produz no E5.5 via Pixel.

---

## Referências

- [[FT-004-sistema-1x10]] — o pipeline que o aluno vai operar (E0–E10)
- [[FT-003-instalar-uma-expansao]] — como o motor chega na máquina do aluno
- `SOP-conduzir-onboarding-1x10` — procedimento de condução do onboarding
- `guidelines/DI-004-base.md` · `guidelines/DI-003-base.md` — templates-fonte (contexto + design system)
- [[SOP-014-criar-design-system]] — procedimento da Iris para o bloco visual
