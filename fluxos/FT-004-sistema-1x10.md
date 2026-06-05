---
tipo: fluxo_trabalho
id: FT-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "Sistema 1×10 — Pipeline de Conteúdo"
dono: larry
agentes_envolvidos: [larry, rex, pax, cop, charta, pub, ana, pixel]
acionado_por: "início de ciclo de produção de conteúdo da marca do aluno (<marca>)"
referencias: [SOP-060-1x10-e0-rex-calendario-editorial, SOP-061-1x10-e1-pax-pesquisa-tema, SOP-062-1x10-e3-rex-hooks-titulo, SOP-063-1x10-e3-pixel-thumbnail, SOP-064-1x10-e5-cop-criar-copy, SOP-065-1x10-e5-pixel-reels-carrossel, SOP-066-1x10-e6-charta-caderno-secreto, SOP-067-1x10-e9-pub-publicar-metricool, SOP-068-1x10-e10-ana-analise-resultados, SOP-069-1x10-transversal-cop-tom-de-voz, SOP-070-1x10-transversal-mack-propagar-copy, DI-001-convencoes-de-nomeacao]
tags: [sistema-1x10, conteudo, pipeline, we-agency]
---

# FT-004 — Sistema 1×10

> **Cópia generalizada para o curso We Agency.** Pipeline de produção de conteúdo para a marca do aluno (`<marca>`). 1 tema → 10 derivados nas plataformas ativas da marca. Tudo depositado no flow/dashboard configurado no onboarding (ver `DI-004-<marca>`). O Obsidian é espelho automático — não depósito manual. `<marca>` é o slug resolvido no brief do Larry em runtime. **As plataformas, branches e o canal de publicação NÃO são fixos** — vêm do `DI-004-<marca>` (capturado no onboarding). O exemplo abaixo assume Instagram + YouTube; uma marca só-LinkedIn ou só-YouTube adapta os formatos conforme suas plataformas ativas.

---

## O que é o 1×10

1 tema gera 10 derivados nas plataformas ativas da marca. Exemplo de distribuição (Instagram + YouTube ativos):

| Plataforma | Derivados | Branch |
|---|---|---|
| YouTube (se Branch B ativo) | 1 vídeo longo | Branch B — aguarda gravação |
| Carrosseis | 3 carrosseis | Branch A — execução imediata |
| Stories (se Instagram ativo) | 3 sequências de stories | Branch A — execução imediata · **publicação MANUAL pela pessoa da marca (Pub NÃO agenda)** |
| Reels (se Branch B ativo) | 3 reels curtos | Branch B — aguarda gravação |

**Total: 10 derivados por tema** na configuração de exemplo. A distribuição exata segue as plataformas e branches que a marca declarou no `DI-004-<marca>`.

---

## Dois ciclos

| Ciclo | Cadência | Etapa |
|---|---|---|
| **Planejamento** | 1×/mês · antes do ciclo de execução | E0 — calendário editorial com temas aprovados |
| **Execução** | Por tema (cadência definida pela marca no onboarding) | E1–E10 — do dossiê de pesquisa à análise de resultados |

---

## Pipeline — E0 + E1–E10

| #       | Etapa                                                                             | Agente(s)                | Input                                          | Output                                                                                                                                                                                                 | SOP                                                                               |
| ------- | --------------------------------------------------------------------------------- | ------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| **E0**  | Planejamento do Calendário Editorial                                              | Rex + fundador (gate)    | Pesquisa de mercado mensal                     | Calendário aprovado · temas com data e ângulo por plataforma                                                                                                                                           | [[SOP-060-1x10-e0-rex-calendario-editorial]]                                      |
| **E1**  | Pesquisa do tema                                                                  | Pax                      | Tema do dia                                    | Dossiê apostila + 5 perguntas de entrevista                                                                                                                                                            | [[SOP-061-1x10-e1-pax-pesquisa-tema]] |
| **E2**  | Fundador lê + Entrevista de ângulos                                               | Fundador + Rex           | Dossiê E1                                      | 5 respostas → briefing de ângulo para os 10 derivados                                                                                                                                                  | — (Rex conduz a entrevista ao vivo · Larry só orquestra)                          |
| **E3**  | Hooks + título YT + thumbnail                                                     | Rex + Pixel              | Dossiê E1 + respostas E2                       | Rex: 10 hooks + 3 títulos YT + briefing de thumbnail · Pixel: 5 variações de thumbnail (A–E) em PNG 1280×720 — ambos depositam no dashboard antes da E4                                                | Rex: [[SOP-062-1x10-e3-rex-hooks-titulo]] · Pixel: [[SOP-063-1x10-e3-pixel-thumbnail]] |
| **E4**  | **Gate do fundador — Hooks**                                                      | Fundador                 | Hooks + títulos + 5 thumbnails (E3)            | Aprovação pelo canal configurado no onboarding                                                                                                                                                         | — (gate humano · aprovação explícita do fundador)                                 |
| **E5**  | Execução paralela (Script + Branch A + Branch B)                                  | Cop + Pixel              | Hooks aprovados (E4) + dossiê E1               | Cop: script YT + carrosseis + stories + reels (copy) depositados · Pixel: reels e carrossel visuais — **cada agente deposita imediatamente no flow ao terminar cada bloco**                            | Cop: [[SOP-064-1x10-e5-cop-criar-copy]] · Pixel: [[SOP-065-1x10-e5-pixel-reels-carrossel]] |
| **E5.5**| Coleta de assets do tema                                                          | Pixel (lista) + Larry (solicita) + aluno/Pixel (entrega/gera) | Lista de fotos F1..Fn das peças (E5) | Pixel consolida F1..Fn (cena, hora/luz, mapa de uso) → Larry apresenta e solicita ao aluno → aluno deposita em `fotos/` (ou Pixel gera) → cada asset ligado ao derivado que o consome. **Gate:** peça foto-dependente não vai ao E7 sem asset real (senão fica `placeholder, pendente de foto real`, bloqueada) | [[SOP-065-1x10-e5-pixel-reels-carrossel]] (Parte D) |
| **E6**  | Caderno Secreto                                                                   | Charta                   | Script YT (E5) + assets do tema (E5.5)         | HTML standalone: espelho condensado do script YT · design system da marca · imagens conforme a direção do `DI-003-<marca>` · usado pelo fundador como apresentação na gravação — **Charta deposita imediatamente no flow** | [[SOP-066-1x10-e6-charta-caderno-secreto]]                              |
| **E8**  | **Gate do fundador — Aprovação final**                                            | Fundador                 | Todos os derivados já visíveis na dash (E5+E6) | Aprovação em bloco pelo canal configurado                                                                                                                                                              | — (gate humano · aprovação explícita do fundador)                                 |
| **E9**  | Publicação                                                                        | Pub                      | Aprovação do fundador (E8)                      | Branch A agendada · Branch B agendada pós-gravação · Caderno publicado · **Stories publicado MANUALMENTE pela pessoa da marca (não entra no agendador)**                                               | [[SOP-067-1x10-e9-pub-publicar-metricool]]                              |
| **E10** | Análise de resultados                                                             | Ana                      | Dados pós-publicação                           | Relatório 24h / 72h / 7 dias na dash                                                                                                                                                                   | [[SOP-068-1x10-e10-ana-analise-resultados]]                            |

---

## Branch A vs Branch B

**Branch A — sem gravação:** Carrosseis + Stories → Cop deposita ao terminar E5 → E8 (gate do fundador) → E9

> **Exceção de publicação (E9):** Stories é o ÚNICO derivado que o Pub NÃO agenda. A pessoa da marca publica os stories MANUALMENTE (sequências interativas com enquete/quiz que sobe na hora, no app da plataforma). No E9, o Pub agenda apenas Carrosseis (Branch A) e, pós-gravação, Reels + YouTube (Branch B). Os 3 scripts de stories, após o E8, ficam prontos pra postar à mão — não entram no agendador (Metricool ou equivalente). **Stories só se aplica quando a marca tem Instagram ativo.**

**Branch B — com gravação:** Reels + YouTube → Cop deposita template ao terminar E5 → fundador grava → Edição → E8 → E9. **Branch B só roda se a marca declarou vídeo/gravação ativos no `DI-004-<marca>`.**

---

## Onde tudo vive

| Aba da dash | Conteúdo |
|---|---|
| 📄 Pesquisa | Dossiê apostila E1 |
| Entrevista | 5 perguntas E1 + 5 respostas do fundador + briefing de ângulo E2 |
| Hooks | 10 hooks + títulos + 5 thumbnails A–E (E3) — thumbnails chegam na E3, aprovadas junto com hooks no gate E4 |
| Script | Script YT E5 |
| Derivados | 10 derivados depositados em E5/E6 |
| 📓 Caderno Secreto | HTML E6 |
| 📊 Análise | Relatório 24h/72h/7 dias E10 |

**Dashboard/flow:** configurado no onboarding (ver `DI-004-<marca>`). O Tier 2 usa o flow web; o Tier 1 (sem infra) usa a própria pasta `Entregas/Sistema1x10/<marca>/<tema>/` como flow.

---

## Objetivo universal

Todo derivado tem um único objetivo: **informar E mover a pessoa em direção ao objetivo de conversão da marca** (`DI-004-<marca>` §04 e §06) — entrar na comunidade, virar lead, comprar, agendar, doar, conforme o KPI que a marca declarou no onboarding.

---

## Regras inegociáveis

1. **E4 é o gate que abre a produção.** Sem hooks aprovados, nenhuma linha de script ou copy começa.
2. **E1 é uma apostila + 5 perguntas.** Menos de 10 vídeos ou menos de 20 deep research = não entregue.
3. **E1 cobre as plataformas ativas da marca separadamente.**
4. **Rex decide os hooks** — não os executores de copy.
5. **Depósito imediato:** cada agente deposita no flow assim que conclui seu bloco — Cop ao terminar script (E5), ao terminar Branch A (E5), ao terminar Branch B template (E5); Charta ao terminar o Caderno (E6). Nenhum agente aguarda review de terceiro para depositar.
6. **E8 é em bloco** pelo canal configurado — o fundador vê tudo já na dash, aprova de uma vez.
7. **E10 retroalimenta a fila:** Rex ajusta temas com base no relatório da Ana.
8. **Todo depósito = no flow configurado.** O Obsidian espelha — nunca depósito manual paralelo. **Quando a marca usa a dash visual (Flow, Tier 2), o depósito segue o [[SOP-depositar-na-dash]]** (cada agente escreve o campo da sua etapa no `seed.js` e bumpa a versão). Marca Tier 1 só-markdown não tem dash e pula o depósito — o markdown em `Entregas/Sistema1x10/<marca>/<tema>/` já é a entrega.

---

## Anti-padrões

- Copy ou Design iniciarem execução sem hooks aprovados (E4)
- Cop ou Charta terminarem um bloco e **não depositarem imediatamente** no flow
- Pub publicar peça a peça em vez de agendar em bloco
- Pub tentar agendar Stories no agendador (Stories é manual)
- Usar a mesma copy adaptada entre plataformas
- Copy decidir hooks — quem decide é Rex
- Design ou Copy iniciarem E6 sem script aprovado (E5)

---

## Guardiões

Larry é o orquestrador oficial. Rex é guardião da fila estratégica (E0, E3, E10). Mudanças no fluxo exigem aprovação do fundador antes de editar este FT.

---

## Referências

### SOPs do pipeline (1 SOP = 1 etapa × 1 agente)

- E0 — [[SOP-060-1x10-e0-rex-calendario-editorial]] (Rex)
- E1 — [[SOP-061-1x10-e1-pax-pesquisa-tema]] (Pax)
- E3 — [[SOP-062-1x10-e3-rex-hooks-titulo]] (Rex) · [[SOP-063-1x10-e3-pixel-thumbnail]] (Pixel)
- E5 — [[SOP-064-1x10-e5-cop-criar-copy]] (Cop) · [[SOP-065-1x10-e5-pixel-reels-carrossel]] (Pixel)
- E6 — [[SOP-066-1x10-e6-charta-caderno-secreto]] (Charta)
- E9 — [[SOP-067-1x10-e9-pub-publicar-metricool]] (Pub)
- E10 — [[SOP-068-1x10-e10-ana-analise-resultados]] (Ana)
- **E4 e E8 — gates humanos, sem SOP** (aprovação explícita do fundador pelo canal configurado)

### SOPs transversais

- [[SOP-069-1x10-transversal-cop-tom-de-voz]] (Cop) — caderno de voz da marca (`DI-004-<marca>` §05)
- [[SOP-070-1x10-transversal-mack-propagar-copy]] (Mack) — editar copy já depositada
- [[SOP-depositar-na-dash]] (Larry) — como cada agente deposita o campo da sua etapa na dash visual (Flow, Tier 2 · opcional)

### Outras

- [[DI-003-<marca>]] — design system da marca do aluno
- [[DI-004-<marca>]] — contexto de marca, plataformas ativas e canal de notificação/aprovação dos gates
- [[DI-001-convencoes-de-nomeacao]]
</content>
</invoke>
