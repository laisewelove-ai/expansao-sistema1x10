---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "Conduzir a Entrevista de Onboarding 1×10"
dono: larry
acionado_por: "aluno dispara /onboarding ou pede para configurar a marca dele no Sistema 1×10"
reutilizavel: true
referencias: [FT-004-sistema-1x10, FT-003-instalar-uma-expansao, SOP-014-criar-design-system, DI-004-base, DI-003-base]
tags: [sistema-1x10, onboarding, we-agency, entrevista, larry, marca]
---

# Conduzir a Entrevista de Onboarding 1×10

- **Dono padrão:** Larry (orquestrador). Ele conduz e roteia; não escreve o design system sozinho.
- **Acionado por:** o aluno digita `/onboarding`, "configurar minha marca", "quero começar o 1×10" ou equivalente.
- **Referências:** [[FT-004-sistema-1x10]] · [[SOP-014-criar-design-system]] · [[DI-004-base]] (template-fonte de contexto, embarcado em `guidelines/`) · [[DI-003-base]] (template-fonte visual, embarcado em `guidelines/`)

## Propósito

Transformar a marca do aluno num Sistema 1×10 funcionando, capturando os dados que todo agente de conteúdo precisa. A entrevista preenche a **única camada exclusiva** do sistema: as Diretrizes de marca (`DI-004-<marca>` contexto + `DI-003-<marca>` design system). O motor (agentes, SOPs, pipeline) é idêntico para todo aluno e chega via [[FT-003-instalar-uma-expansao]].

Precedente: o Larry já facilita a entrevista ao vivo na etapa E2 do [[FT-004-sistema-1x10]]. Esta é a mesma natureza, sobre a marca inteira, uma vez, no começo.

## Princípios de condução (regras de ferro)

1. **Uma pergunta por vez.** Nunca despejar o bloco inteiro. Conversa, não formulário.
2. **Escrever ao vivo.** A cada resposta, o Larry grava no arquivo de formulário. O aluno nunca digita no arquivo.
3. **🔴 bloqueante / 🟡 enriquece.** Campos 🔴 são obrigatórios: sem eles nenhum agente entrega. Campos 🟡 podem ficar para depois se o aluno não souber agora.
4. **Reformular, não interrogar.** Se a resposta vier rasa, o Larry repergunta com exemplo. Se o aluno legitimamente não tem o dado (marca nova, pequena), marcar `pendente-de-dados` em vez de inventar — inventar polui o insumo do Rex/Cop.
5. **Larry conduz, especialistas escrevem o domínio.** No fim, o Larry roteia: design system → Iris; corpus de voz → Pax. O contexto (DI-004) o Larry consolida.
6. **O Bloco 0 governa o resto.** O tipo de marca (modelo de negócio, setor regulado, idiomas, perfil operacional, plataformas) é capturado PRIMEIRO e adapta quais campos seguintes são obrigatórios, opcionais ou proibidos. O Larry nunca aplica regras da WLC (zero-travessão, "WeLovers", voz acolhedora, YouTube-first) como se fossem universais — são opt-in.
7. **Compliance NÃO é operacional na v1 — setor regulado PARA no gate.** Se o setor é regulado (advocacia, saúde, financeiro), a marca **não entra em produção na v1**: ela para no gate de elegibilidade `1c` e vai para a `fila-v3`. O Larry **não** "abre o C0 e produz" — o Bloco C0 do DI-004 é apenas **preparação para a v3** (campos que a futura camada de compliance vai herdar), nunca um interruptor que libera produção regulada agora. Não existe na v1 o caminho "preencher vedações e publicar".

> **Fundamento:** ver `Entregas/Sistema1x10/sistema-1x10-generalizacao-v2-spec.md` (os 12 eixos de parametrização) e `_ensaio-onboarding/BURACOS-consolidado.md` (evidência de 12 ensaios). O motor 1×10 foi extraído da WLC; estes princípios separam o motor universal do que é específico da WLC.

## Passos

### 1. Abrir a sessão
- Confirmar/pedir o **slug da marca** (kebab-case, ex.: `cafe-da-serra`). Tudo deriva dele.
- Copiar o template `Wiki equipe/Modelos/entrevista-onboarding-1x10.md` para
  `Entregas/Sistema1x10/<marca>/onboarding/entrevista-<marca>.md`.
- Explicar em uma frase o que vai acontecer: "vou te fazer umas perguntas sobre sua marca, bloco a bloco, e no fim seu sistema vai falar com a voz dela."

### 1b. Bloco 0 — descobrir o tipo de marca (PRIMEIRO, governa o resto)
Capturar antes de qualquer outra coisa, gravando nos campos do frontmatter (`modelo_negocio`, `setor_regulado`, `idiomas`, `perfil_operacional`, `branches_ativos`):
- Modelo de negócio (B2C / B2B / local / ONG / outro).
- Setor regulado? **Se sim → a marca PARA no gate `1c` (fila v3) e o onboarding não continua. O Bloco C0 NÃO é ativado na v1** — é só preparação para a v3.
- Idiomas do conteúdo.
- Quem opera (solo / equipe) → no solo, propor cadência leve e derivados reduzidos.
- Plataformas → define `branches_ativos` (A = posts; B = vídeo/YouTube). Se não tem YouTube, Branch B fica desligada e o Larry não cobra script de vídeo.

Conforme as respostas, adaptar os blocos seguintes: campos viram obrigatórios, opcionais ou proibidos (ex.: regulado → "prova social = depoimento" vira proibido).

### 1c. Gate de elegibilidade v1 (PARAR aqui se lista vermelha)
Logo após o Bloco 0, conferir contra o `docs/escopo-lancamento-v1.md` (embarcado nesta expansão). **A v1 só atende a lista verde** (categoria não-banida, um idioma pt, conteúdo perene). O critério decisivo é **setor regulado**, não o modelo de negócio: **B2B não-regulado é lista VERDE** (elegível) — um SaaS, uma consultoria ou uma indústria B2B em setor não-regulado passa no gate normalmente, tanto quanto um B2C. O que barra é setor regulado / categoria banida / multilíngue / evento-data, não o fato de vender para empresa. Se a marca cair na **lista vermelha** (setor regulado; categoria controlada por plataforma como apostas/cripto/álcool/tabaco/sex shop/armas/esotérico-com-promessa; conteúdo de evento/data; catálogo perecível grande; multilíngue; imagem de menores/vulneráveis; B2G), o Larry **não conduz o resto da entrevista**:
- Explicar com franqueza e cuidado (mensagem padrão no escopo): o nicho precisa de proteções de lei/plataforma que entram na próxima leva (v3); entregar agora seria meia-boca e arriscado.
- Registrar a marca na fila de espera (status `fila-v3`).
- Encerrar a sessão sem gerar DI-004/DI-003.

Isto protege tanto o aluno (não recebe conteúdo ilegal/censurado) quanto a Laise (não entrega algo que dá problema). Os 50 ensaios da rodada 2 fundamentam esta trava.

### 2. Conduzir os blocos A–H (só se passou no gate 1c)
Seguir a ordem do template. Para cada campo:
- Fazer a pergunta em linguagem simples.
- Gravar a resposta no arquivo imediatamente (Edit).
- Em campos 🔴 rasos, reperguntar com exemplo; se o dado legitimamente não existe, marcar `pendente-de-dados`.

Ordem e mapeamento de destino:

| Bloco | Tema | Destino |
|---|---|---|
| 0 | Tipo de marca (Compliance C0 é v3-prep, não ativa na v1) | frontmatter; regulado para no gate `1c` |
| A | Identidade do negócio | DI-004 §01 |
| B | História | DI-004 §02 |
| C | Público(s)-alvo (N com papel) | DI-004 §03 |
| D | Oferta + objetivo/CTA | DI-004 §04 |
| E | Tom de voz (proibido + obrigatório + anti-voz) | DI-004 §05 |
| F | Diferenciais | DI-004 §07 |
| G | Visual (documentar ou criar) | DI-003 (via Iris) |
| H | Operacional (branches, gates, KPI, idioma) | config do ciclo |

### 3. Fechar a captura
- Reler com o aluno os campos 🔴. Confirmar que nenhum ficou vazio.
- Marcar no topo do formulário: `status: completo` (ou `parcial` se faltaram 🟡).

### 4. Rotear os outputs (Larry não escreve domínio)
- **DI-004-<marca>** (contexto, blocos A–F): o Larry **sintetiza** a partir do formulário, usando [[DI-004-base]] (template embarcado em `guidelines/`) como estrutura de referência (estrutura, não regras de nenhuma marca específica). Salvar em `Wiki equipe/Diretrizes/DI-004-<marca>.md`. **Setor regulado não chega aqui na v1** — parou no gate `1c` (fila v3); o Bloco C0 é apenas preparação para a v3, não se cola quadro de vedações operacional na v1.
- **DI-003-<marca>** (design system, bloco G): rotear para a **Iris** via [[SOP-014-criar-design-system]]. A Iris é a única que escreve DI-003. Se "criar do zero", a Iris conduz a autoria; se "documentar", a Iris formaliza o que existe.
- **Corpus de voz** (bloco E): rotear para o **Pax**. Se há acervo → transcrever 5–10 peças. **Se cold-start (quase sem conteúdo)** → gravar 15 min de áudio guiado da fundadora como semente, ou extrair de reviews/áudios; nunca inventar voz. Se idioma sem fundador-nativo → marcar para voz-referência nativa.
- **Gates especializados** (se aplicável): configurar no fluxo — compliance (regulado), revisão técnica (mostra código), revisão nativa (multilíngue).

### 4b. (OPCIONAL · Tier 2) Configurar a dash visual (Flow)
**Passo opcional — Tier 2.** Só executar se o aluno quiser o trilho visual. **O aluno Tier 1 opera 100% em markdown e não precisa da dash** — pode pular este passo inteiro sem perda de capacidade.

A dash (Flow) é instalada pelo FT-003 §3.8 em `Wiki equipe/docs-expansoes/curso-weagency/dashboard/index.html` (+ `dashboard/assets/`). O aluno a abre no navegador por duplo-clique (`file://`); roda 100% local (seed + `localStorage`, sem Supabase).

O Larry preenche, no topo do `index.html`, o bloco marcado `PREENCHIDO NA INSTALAÇÃO`, com os dados já capturados no onboarding:
- `EMPRESA = { nome, sigla }` — nome e sigla da marca (Bloco A).
- `BRANDS.emp.color` / `colorDeep` / `colorLight` — as **3 cores derivadas do `DI-003-<marca>`** (cor principal + versão escura + versão clara). Saem cinzas-neutros até serem preenchidas.

Notas:
- **Fontes/identidade:** as fontes Lufga/Chalkiez em `assets/fonts/` são só fallback de layout. O aluno troca pelas fontes do `DI-003-<marca>` dele (editar os `@font-face` no topo do `index.html`). Nenhum asset da marca-mãe (ex.: `umbrella.svg`) acompanha o pacote.
- **Pendência conhecida:** o conteúdo do pipeline entra na dash **manualmente** (seed populado à mão / via Larry). A integração automática agentes→seed do Flow (depósito direto de E5/E6/E10 no formato do Flow) é **trabalho FUTURO** — formato do seed documentado em `dashboard/README.md`.

### 4c. Configurar as ferramentas de produção (gerador de imagem + publicação)
O motor é foto-dependente (thumbnail E3, reels/carrossel E5, assets E5.5, caderno E6). Sem um gerador configurado, o aluno cai no fallback manual (Canva) em toda peça visual. Deixe isto **ligado** já no onboarding:

- **Gerador de imagem (Caminho A — recomendado, custo zero).** Verifique se o aluno tem o `codex` CLI instalado e logado (OAuth ChatGPT/Codex dele). Se sim, registre no `DI-004-<marca>` §06 que o gerador padrão é a skill `gerar-imagem` (custo zero, na subscription do aluno). Se não tiver, oriente a instalar/logar, **ou** registre que a marca opera em modo briefing-manual (SOP-017 Caminho C) até configurar. **Importante:** o Claude Code puro não gera imagem nativamente — sem a skill `gerar-imagem`, 100% das peças visuais sairiam manuais.
- **Render de carrossel.** Se a marca usa carrossel, confirme `node`/`puppeteer` disponível para a skill `render-carrossel` (PNGs 1080×1350 a partir do `carrosseis.md` + `DI-003`). Sem isso, carrossel é manual no Canva.
- **Publicação/análise (OPCIONAL).** Pergunte se o aluno quer ligar a publicação e a análise automáticas (E9/E10). Se sim, acione a skill `conectar-metricool` (coleta `METRICOOL_API_TOKEN`/`USER_ID`/`BLOG_ID` por marca, grava em `.env` local — nunca no markdown versionado — e anota no `DI-004-<marca>` §06 apenas que está conectado). Se não, deixe claro que E9/E10 rodam em modo manual (agendador nativo + leitura manual de métricas) — o ciclo não trava.

### 5. Confirmar e apontar o próximo passo
- Anunciar ao aluno: "sua marca está configurada. DI-004 e DI-003 prontos."
- Confirmar o estado das ferramentas: gerador de imagem (`gerar-imagem`) ligado ou em modo manual; carrossel programático ou manual; publicação Metricool conectada ou manual.
- Apontar o próximo passo do fluxo de entrega: rodar o primeiro ciclo de teste E0→E10 do [[FT-004-sistema-1x10]] com um tema piloto.

## Anti-padrões

- Despejar um bloco inteiro de perguntas de uma vez.
- Deixar o aluno digitar no arquivo em vez de o Larry escrever ao vivo.
- Avançar com campo 🔴 vazio ou raso. (Mas: se o dado legitimamente não existe, marcar `pendente-de-dados` — não inventar.)
- O Larry escrever o `DI-003` sozinho (é trabalho da Iris).
- Pular o slug da marca no passo 1 (quebra todos os caminhos).
- **Pular o Bloco 0** e mergulhar direto em A — sem ele, o Larry aplica regras WLC indevidas.
- **Aplicar regra da WLC como universal** (zero-travessão, "WeLovers", voz acolhedora, YouTube-first) sem o aluno ter escolhido.
- **Tentar produzir para uma marca regulada na v1** preenchendo o Bloco C0 e seguindo em frente — o C0 é v3-prep, NÃO operacional; regulado para no gate `1c` (fila v3). Achar que basta preencher as vedações e publicar é o erro perigoso que esta v1 barra de propósito.

## Referências cruzadas

- [[FT-004-sistema-1x10]] — o pipeline que o aluno vai operar depois
- [[FT-003-instalar-uma-expansao]] — como o motor chega na máquina do aluno
- [[SOP-014-criar-design-system]] — o procedimento da Iris para o DI-003
- [[DI-004-base]] · [[DI-003-base]] — templates-fonte de referência (embarcados em `guidelines/`)
- `docs/we-agency-onboarding-kit.md` — visão geral da entrega (embarcado nesta expansão)
