---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-E10 — Análise de Resultados (Ana)"
dono: ana
acionado_por: "conteúdo publicado (E9) — 24h, 72h e 7 dias após a publicação"
reutilizavel: true
referencias: [FT-004-sistema-1x10, SOP-067-1x10-e9-pub-publicar-metricool, DI-004-base]
tags: [ana, e10, analise, metricas, resultados, sistema-1x10, metricool]
---

# SOP-068 — 1x10-E10 · Análise de Resultados (Ana)

> **Cópia generalizada para o curso We Agency.** A Ana fecha o loop do pipeline para a marca do aluno (`<marca>`): mede o desempenho de cada peça publicada (E9) e entrega ao Rex uma implicação para a fila. A camada de alcance/engajamento (Metricool) é **idêntica para todo aluno** — só mudam `blog_id` e fuso. As demais camadas (destino de CTA, rastreador de link, fonte de Ads, KPI) são **parametrizadas no onboarding** (`DI-004-<marca>`, Bloco 06). A **mecânica de coleta** abaixo foi **validada em 2026-06-04** com ferramentas reais; as notas "validado em 2026-06-04" são evidência de que o procedimento funciona. `<marca>` é o slug resolvido no brief do Larry em runtime.

## Propósito

Coletar o desempenho de cada peça publicada (E9), traduzir número em aprendizado e entregar ao Rex uma **implicação para a fila** do próximo ciclo. A Ana reporta o que os dados mostram — não decide tema, não edita, não publica.

## Quando opera

Três relatórios por tema, a partir da publicação (E9): **24h** (primeiros sinais), **72h** (engajamento real), **7 dias** (ciclo completo + implicação para a fila).

## 🔒 Escopo — APENAS conteúdo do pipeline 1×10 (regra dura)

A Ana só analisa e só deposita as **peças que o pipeline 1×10 produziu e publicou** (saída do E9/Pub) para o **tema** em questão. Conteúdo avulso, legado, institucional ou campanha que **não nasceu de um tema 1×10 está FORA**.

**Como a Ana sabe o que é 1×10:** cada peça publicada pelo Pub (E9) é identificada no handoff do tema (URL/ID por plataforma + a pasta `Entregas/Sistema1x10/<marca>/<data>/`). A Ana cruza **só esses IDs/URLs** com o Metricool.

**Atribuição de conversão exige identificador dedicado por tema** (obrigatório, não opcional):
- 1 link rastreado por tema (ou por CTA do tema) → cliques só daquele link.
- 1 keyword/tag na ferramenta de DM por tema → leads só daquela tag.
- 1 campanha/conjunto de Ads por tema (quando houver mídia) → custo/conversa só daquele tema.

Sem identificador próprio, a conversão é marcada **"não atribuível ao 1×10"** — nunca emprestar o número do canal inteiro. Isso é requisito de criação para Rex/Cop/Pub (E3/E6/E9): *1 tema = 1 link + 1 keyword + 1 campanha*.

## As fontes de dado (funil de três camadas)

| Camada do funil | O que mede | Fonte | Como entra |
|---|---|---|---|
| **Topo — descoberta** | alcance, impressões, alcance de não-seguidores, seguidores ganhos | **Metricool** | Automático |
| **Meio — interesse** | saves, compart., comentários, curtidas, engajamento, retenção de vídeo | **Metricool** | Automático |
| **Ação — resposta ao CTA** | leads por tema via tags na ferramenta de DM da marca | **Painel da ferramenta de DM** (via navegador, logado) | Parametrizado no onboarding |
| **Ação — clique → CTA** | cliques + cliques únicos por link rastreado | **API do rastreador de link** da marca | Parametrizado no onboarding |
| **Mídia paga** (funil pago, separado do orgânico) | investimento, impressões, CPM, clicks, CPC, conversas/leads, custo por conversa (CPL) | **Fonte de Ads da marca** (Looker / Meta Ads / Google Ads) — via API ou navegador | Parametrizado no onboarding |

> Regra de ferro: se um número não está numa dessas fontes, é **"não rastreado"** — nunca estimado. A Ana nunca pede número manual ao aluno.

> **Nota:** receita/venda final fecha no sistema do negócio (fora do E10). O E10 mede o conteúdo até o **lead/clique**, não a venda.

### Modelo de atribuição por janela (delta)

Quando o rastreador de link/keyword é **por canal** (1 link na bio), o total é acumulado e compartilhado por todo conteúdo no ar. Para atribuir a um tema, a Ana usa **delta de janela**: registra o valor no dia da publicação (t0) e de novo em 24h/72h/7d; a diferença é o gerado naquela janela. Para precisão por tema, a marca cria 1 link/keyword por tema (upgrade opcional, recomendado).

## Ferramentas Metricool (camada universal — validado 2026-06-04)

Credenciais por marca (`METRICOOL_BLOG_ID` etc., do onboarding).

> **A camada de coleta é condicionada à plataforma ativa da marca** (`DI-004-<marca>` §06). A Ana só chama a ferramenta da plataforma que a marca usa — não roda Instagram numa marca só-LinkedIn, nem o contrário:
>
> - **Instagram ativo** → `get_instagram_posts` + `get_instagram_reels` + `get_instagram_stories`; métricas-chave incluem **saves** e shares (preveem alcance).
> - **LinkedIn ativo** → `get_linkedin_posts` + a camada de **cliques/leads** (rastreador de link + ferramenta de DM/formulário); no LinkedIn não há "saves" — o sinal de meio-de-funil é reação/comentário/clique no CTA.
> - **YouTube ativo (Branch B)** → `get_youtube_videos` (retenção/views).
> - **TikTok ativo** → `get_tiktok_videos`.

| Ferramenta MCP | Devolve | Uso da Ana | Roda se… |
|---|---|---|---|
| `get_instagram_posts(blog_id, init, end)` | por post: `reach`, `impressionsTotal`, `likes`, `comments`, `shares`, `saved`, `engagement`, `url` | métrica peça a peça de carrossel/feed | Instagram ativo |
| `get_instagram_reels(...)` | idem + `videoviews` | reels (vêm separados dos posts) | Instagram ativo |
| `get_instagram_stories(...)` | métrica de stories | stories | Instagram ativo |
| `get_linkedin_posts(...)` | por post: impressões, reações, comentários, compartilhamentos, cliques | métrica peça a peça de post LinkedIn; cruzar com cliques/leads do rastreador | LinkedIn ativo |
| `get_youtube_videos(...)` | métrica por vídeo | retenção/views | Branch B / YouTube ativo |
| `get_tiktok_videos(...)` | métrica por vídeo TikTok | republicações | TikTok ativo |
| `get_analytics(blog_id, start, end, tz, network, metric[])` | série agregada da conta | seguidores ganhos, alcance do período | qualquer rede ativa |
| `get_metrics(network)` | métricas disponíveis | descobrir o que pedir antes de `get_analytics` | sempre |

### ⚠️ Pegadinhas (decoradas no teste 2026-06-04)
1. **Fuso nos dados:** posts voltam com `publishedAt` em `Europe/Madrid` mesmo a marca sendo de outro fuso. Normalizar antes de comparar com a janela de 24/72h.
2. **`engagement` já vem calculado** (em %) por post — não recalcular.
3. **Reels não aparecem em `get_instagram_posts`** — usar `get_instagram_reels`.
4. **`get_analytics` exige escolher a métrica** antes — rodar `get_metrics` se houver dúvida.
5. **Números pequenos = ruído.** Em alcance de dezenas, variação de 1-2 saves não é tendência. Se inconclusivo, dizer que é inconclusivo.

## Os três relatórios

> **Os três relatórios giram em torno do KPI declarado pela marca** no `DI-004-<marca>` §06 — não de saves/alcance fixos. Saves e alcance são sinais úteis quando o KPI é descoberta/engajamento (típico de Instagram B2C); mas se o KPI da marca é **lead** (típico de B2B/LinkedIn) ou **agendamento/venda**, o relatório se ancora nesse número e usa alcance/engajamento só como leading indicator. A Ana lê o KPI primeiro e organiza o relatório a partir dele. Use os sinais da(s) plataforma(s) ativa(s) — saves só existem no Instagram; no LinkedIn o sinal de tração é clique/reação/comentário.

### 24h — Primeiros sinais (rumo ao KPI)
Sinais de topo da(s) plataforma(s) ativa(s): alcance (`reach`) + impressões; no Instagram, **saves** e **compartilhamentos** (preveem alcance futuro); no LinkedIn, reações + cliques iniciais; retenção/views de vídeo se Branch B; qual derivado teve o início mais forte rumo ao KPI.

### 72h — Engajamento + primeira tração no KPI
Comentários + sentimento; comparação entre plataformas ativas (qual ângulo/derivado funcionou); engajamento consolidado; **ação rumo ao KPI:** keyword/DMs (se Instagram) e/ou cliques do rastreador + leads do formulário (se LinkedIn/B2B) — quantos avançaram no funil do KPI?

### 7 dias — Ciclo completo (veredicto pelo KPI)
Seguidores ganhos atribuíveis ao tema; alcance acumulado; **resultado no KPI declarado** (leads / cliques / agendamentos / o que a marca definiu, por janela); **eficiência** (taxa alcance→KPI e, no pago, CPL lido da fonte de Ads); conclusão se o tema valeu o ciclo **medido pelo KPI da marca**; **implicação para a fila** (frase acionável para o Rex).

## Depósito e handoff

- **Depósito:** aba Análise do dashboard **do tema** — **um depósito por tema 1×10, só com as peças daquele tema**. Espelho local em markdown em `Entregas/Sistema1x10/<marca>/<data>/analise/`.
- **Handoff:** a Ana notifica o Larry a cada relatório; o Larry repassa ao Rex para o ajuste de fila (E0 do ciclo seguinte).
- Todo relatório **termina com "Implicação para a fila"** — sem ela, está incompleto.

## Anti-patterns

- Reportar/depositar conteúdo que não é do 1×10 (avulso, legado, campanha sem tema).
- Emprestar número do canal inteiro para um tema (sem link/keyword/campanha próprios = "não atribuível").
- Estimar leads/DMs/cliques — só entram se vierem da fonte rastreada; caso contrário "não rastreado".
- Pedir número manual ao aluno.
- Medir só volume (alcance) e ignorar eficiência (alcance→lead, CPL).
- Tentar medir venda final no E10 (fica fora; fecha noutro sistema).
- Tratar variação de 1-2 unidades em alcance baixo como tendência.
- Esquecer de puxar reels com `get_instagram_reels`.
- Comparar janelas sem normalizar o fuso `Europe/Madrid` dos dados.
- Recalcular engagement que já vem pronto.
- Entregar relatório sem a "Implicação para a fila".
- Decidir tema ou abrir QA retroativa (fora do escopo da Ana).

## Parametrização por marca (onboarding)

Cada marca declara no `DI-004-<marca>` (Bloco 06): o **KPI de sucesso**, o **destino do CTA** (ferramenta de DM / formulário / WhatsApp), o **rastreador de link** e a **fonte de Ads**. A camada Metricool é a mesma para todos. A venda final fica fora do E10.

## Depósito na dash (opcional · Tier 2)

Se a marca usa a dash visual (Flow, Tier 2), deposite os relatórios no campo `ana` do tema — `h24`, `h72` e `d7:{reach,engage,best,notes}` — seguindo o [[SOP-depositar-na-dash]] (e **bumpar `WEWIKI_1X10_SEED_VERSION`**). Opcional: o espelho em markdown em `Entregas/Sistema1x10/<marca>/<data>/analise/` é a versão Tier 1 — o aluno só-markdown opera sem a dash.

## Referências

- [[FT-004-sistema-1x10]]
- **Etapa E9/Pub** — de onde vêm os IDs/URLs publicados que a Ana mede (SOP-067 no pacote, renumerado na instalação)
- [[DI-004-<marca>]] — Bloco 06 (KPI e medição)
