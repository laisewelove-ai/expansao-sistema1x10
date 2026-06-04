---
tipo: diretriz
codigo: DI-004-<marca>
titulo: Contexto de Marca Consolidado — <nome da marca>
tags: [marca, <marca>, contexto, identidade, publico-alvo, tom-de-voz, produto, diferenciais, historia]
autora: Larry (consolida) + Pax (corpus de voz)
data: <AAAA-MM-DD do onboarding>
status: <rascunho|ativo>
design-system: DI-003-<marca>
---

# DI-004-<marca> — Contexto de Marca · <nome da marca>

> **Template em branco do curso We Agency.** Este é o esqueleto do contexto de marca do aluno — a **única camada exclusiva** do Sistema 1×10. O conteúdo é preenchido no `/onboarding` (ver `sops/SOP-conduzir-onboarding-1x10.md`). Substitua todo `<...>` pelos valores reais. **Nada aqui é uma regra universal.** As regras de voz, KPIs e formatos variam por marca; o Bloco 0 do onboarding (modelo de negócio, setor, idiomas, plataformas) governa quais campos são obrigatórios.
>
> Lido por todo agente antes de qualquer entrega da marca. Não duplica o [[DI-003-<marca>]] (design system visual) — complementa com identidade, história, público, produto, voz, diferenciais, KPI e compliance.
>
> ⚠️ **Não copie regras de outras marcas como se fossem suas.** Coisas como "zero travessão", "chamar cliente de WeLovers", "voz YouTube-first" são opt-in da marca-fonte (We Love Chile), **não** padrões universais. Só entram aqui se a marca do aluno escolher.

---

## Índice rápido

- [[#00 — Configuração do Sistema (Bloco 0 do onboarding)]]
- [[#01 — Identidade do Negócio]]
- [[#02 — Nossa História]]
- [[#03 — Público-Alvo]]
- [[#04 — Operação e Produto]]
- [[#05 — Tom de Voz]]
- [[#06 — KPI e Medição (alimenta o E10 / Ana)]]
- [[#07 — Diferenciais]]
- [[#C0 — Compliance (PREPARAÇÃO v3 — NÃO operacional na v1)]]

---

## 00 — Configuração do Sistema (Bloco 0 do onboarding)

> Capturado PRIMEIRO. Define como o motor 1×10 se adapta à marca. Os campos 🔴 são bloqueantes (sem eles nenhum agente entrega); 🟡 enriquecem.

| Campo | Valor |
|---|---|
| 🔴 Slug da marca (kebab-case) | `<ex.: cafe-da-serra>` |
| 🔴 Modelo de negócio | <B2C / B2B / local / ONG / infoproduto / outro> |
| 🔴 Setor | <preencher — marcar se é regulado, ver Bloco C0> |
| 🔴 Idiomas de publicação | <ex.: pt-BR; multilíngue?> |
| 🔴 Plataformas ativas | <Instagram / YouTube / TikTok / LinkedIn / outras> |
| 🔴 Branch B (vídeo/gravação) ativo? | <sim/não — se não, o pipeline pula reels/YouTube> |
| 🟡 Perfil operacional | <tamanho do time, quem grava, frequência> |
| 🟡 Canal próprio/extra | <newsletter / grupo / blog / nenhum> |

---

## 01 — Identidade do Negócio

### O que é a marca

<Descrição em 1 parágrafo: o que faz, para quem, como capta e como vende. Preencher no onboarding.>

- **Indústria:** <preencher>
- **Presença / porte:** <preencher>

### Missão, Visão e Valores

| | |
|---|---|
| **Missão** | <preencher> |
| **Visão** | <preencher> |

**Valores:** <listar, ou marcar `pendente-de-dados` se a marca não tiver definido>

### Liderança / rosto da marca

<Quem aparece nas redes? Fundador(a)? Mascote? Marca sem rosto? — preencher>

### Redes sociais ativas

<Listar handles por plataforma — preencher>

---

## 02 — Nossa História

> Linha do tempo ou narrativa de origem da marca. Alimenta storytelling e prova por vivência. Se a marca é nova e não tem história longa, capturar a centelha/motivação de origem. Marcar `pendente-de-dados` se o aluno não souber agora.

<preencher no onboarding>

---

## 03 — Público-Alvo

> Quanto mais concreto, melhor insumo para Rex/Pax/Cop. Se a marca não tem pesquisa formal, capturar o que o aluno sabe e marcar lacunas como 🟡.

- **Perfil demográfico:** <faixa etária, localização, renda, etc.>
- **Segmentos de público:** <listar>
- **Mapa emocional / dores:** <o que o público teme, deseja, sente>
- **Objeções à compra:** <listar>
- **Jornada de compra:** <descoberta → consideração → decisão → pós>
- **Perguntas mais frequentes:** <as dúvidas reais do público — ouro para o Rex>

---

## 04 — Operação e Produto

- **Portfólio / oferta:** <o que a marca vende — produtos, serviços, pacotes>
- **O que está incluso / proposta de valor:** <preencher>
- **Promessa central:** "<preencher>"
- **Upsells / ecossistema:** <se houver>
- **Prova social:** <números, avaliações, depoimentos — se houver>

---

## 05 — Tom de Voz

> ⚠️ **Esta seção é 100% da marca.** Não importar regras de outra marca. Capturar a voz real do aluno — idealmente com um corpus (Pax transcreve áudio/vídeo do fundador no onboarding) ou, no mínimo, exemplos escritos por ele.

### Parâmetros gerais da marca

<3 a 5 princípios de comunicação da marca — preencher>

### Regras gerais de linguagem

**✅ Sempre usar:** <listar — ex.: contrações? coloquial? formal? termos próprios?>
**❌ Nunca usar:** <listar — ex.: jargão? tom corporativo? palavra específica banida?>

> Se a marca quiser uma regra de pontuação rígida (ex.: "sem travessão"), ela é declarada **aqui** explicitamente. Não é default. O motor do pipeline lê esta seção, não assume nada.

### Expressões-assinatura da marca

<gírias, bordões, vocativos próprios — preencher ou `pendente-de-dados`>

### Corpus de voz (preenchido pelo Pax no onboarding, se houver gravação)

> Se o fundador fornecer áudio/vídeo, o Pax transcreve e extrai: muletas frequentes, contrações reais, padrões de abertura, o que a marca nunca faz. Isso vira o caderno de voz que o Cop consulta. Sem corpus, esta subseção fica `pendente-de-dados`.

<preencher>

### Nuances por formato

> Capturar, por formato ativo da marca, como a voz muda (carrossel vs. reels vs. stories vs. script de YouTube). Preencher só os formatos que a marca usa.

- **Carrosséis:** <síntese + do-not-do>
- **Reels:** <síntese + do-not-do>
- **Stories:** <síntese + do-not-do>
- **Script de YouTube** (se Branch B ativo): <síntese + do-not-do>

---

## 06 — KPI e Medição (alimenta o E10 / Ana)

> Esta seção define **o que conta como sucesso** para a marca. A Ana (E10) lê daqui o KPI, o destino de conversão, o rastreador de link e a fonte de Ads. Sem isso, o E10 não tem o que medir.

| Campo | Valor |
|---|---|
| 🔴 KPI de sucesso | <leads / vendas / agendamentos / doações / inscrições / outro> |
| 🔴 Destino do CTA | <WhatsApp / formulário / ManyChat / link na bio / DM / outro> |
| 🔴 Rastreador de link | <curt.link / bit.ly / UTM próprio / nenhum> |
| 🟡 Ferramenta de agendamento | <Metricool / Buffer / nativo da plataforma / nenhum> |
| 🟡 Fonte de Ads (se houver mídia paga) | <Looker / Meta Ads Manager / Google Ads / nenhum> |
| 🟡 Onde fecha a venda final | <CRM / sistema próprio — fica FORA do E10, que mede até o lead/clique> |

**Regra de atribuição (1 tema = 1 identificador):** para a Ana atribuir conversão a um tema, cada tema precisa de 1 link/keyword/campanha próprios. Sem isso, a conversão é "não atribuível ao 1×10". Ver `sops/SOP-068-1x10-e10-ana-analise-resultados.md`.

---

## 07 — Diferenciais

> O que só a marca do aluno oferece. Alimenta o E1 (pesquisa) e o E5 (copy de venda). Listar com prova quando houver.

<preencher — lista de diferenciais com prova/dado>

---

## C0 — Compliance (PREPARAÇÃO v3 — NÃO operacional na v1)

> 🚧 **Bloco de PREPARAÇÃO para a v3 — NÃO ativo na v1.** Estes campos existem para a futura camada de compliance (v3) e **não habilitam produção regulada agora**.
>
> ⚠️ **Na v1, setor regulado PARA no gate de elegibilidade (fila v3) e NÃO produz.** Preencher este bloco **não** torna uma marca regulada elegível — a decisão de barrar acontece antes, no gate `1c` do onboarding (`docs/escopo-lancamento-v1.md`). Não existe "preencher o C0 e publicar" na v1. Se a marca é regulada, ela fica em `fila-v3` e o pipeline não gera nada para ela.
>
> Campos abaixo ficam aqui só para a v3 herdar quando a camada de compliance entrar em operação. Não os trate como um interruptor de "agora pode".

| Campo (preparação v3 — não operacional) | Valor |
|---|---|
| Órgão regulador | <ex.: OAB / CFM / CVM / ANVISA> |
| Vedações específicas | <listar o que NÃO pode aparecer no conteúdo> |
| Termos proibidos | <listar palavras/expressões vedadas> |
| Aprovação humana extra exigida? | <sim/não — quem aprova antes de publicar> |

Se a marca **não** é regulada, remover este bloco. Se é regulada, na v1 ela não entra em produção — ver gate `1c`.

---

## Referências

- [[DI-003-<marca>]] — Design System visual
- `sops/SOP-conduzir-onboarding-1x10.md` — entrevista que preenche este arquivo
- [[DI-001-convencoes-de-nomeacao]]
- [[DI-002-convencoes-de-frontmatter]]
