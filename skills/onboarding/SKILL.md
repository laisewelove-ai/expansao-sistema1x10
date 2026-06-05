---
name: onboarding
description: Conduz a entrevista de onboarding do Sistema 1×10. O Larry facilita uma sessão guiada bloco a bloco para capturar a marca do aluno (identidade, história, público, produto, tom de voz, diferenciais, design system, operacional) e gerar as Diretrizes DI-004 (contexto) e DI-003 (design system) da marca. Use quando o aluno digitar /onboarding, pedir para "configurar minha marca", "começar o 1×10", ou equivalente. Procedimento canônico no SOP de slug SOP-conduzir-onboarding-1x10 (numerado na instalação pelo FT-003).
---

# Onboarding do Sistema 1×10

Sessão guiada conduzida pelo **Larry** que transforma a marca do aluno num Sistema 1×10 funcionando. Segue o procedimento canônico do SOP de slug `SOP-conduzir-onboarding-1x10` (instalado em `Wiki equipe/SOPs/` com o número atribuído pelo FT-003).

## O que esta skill faz

Captura a **única camada exclusiva** do sistema — as Diretrizes de marca. O motor (agentes, SOPs, pipeline FT-004) é idêntico para todo aluno e chega via instalação de expansão (FT-003). Esta entrevista preenche:
- `DI-004-<marca>` — contexto de marca (identidade, história, público, produto, voz, diferenciais)
- `DI-003-<marca>` — design system visual

## Processo

### Passo 0 — Ler o procedimento
Antes de qualquer pergunta, leia o SOP de slug `SOP-conduzir-onboarding-1x10` (instalado em `Wiki equipe/SOPs/`; o FT-003 atribui o número na instalação). Ele é a autoridade sobre como conduzir. Esta skill é o gatilho; a SOP é o cérebro.

### Passo 1 — Abrir a sessão
1. Peça/confirme o **slug da marca** em kebab-case (ex.: `cafe-da-serra`). Tudo deriva dele.
2. Copie o template `Wiki equipe/Modelos/entrevista-onboarding-1x10.md` para
   `Entregas/Sistema1x10/<marca>/onboarding/entrevista-<marca>.md`.
3. Explique em uma frase o que vai acontecer.

### Passo 1b — Bloco 0 primeiro (governa o resto)
Antes dos blocos A–H, descubra o TIPO de marca: modelo de negócio (B2C/B2B/local/ONG), setor regulado?, idiomas, solo ou equipe, plataformas. Isso adapta quais campos seguintes são obrigatórios/opcionais/proibidos. **Se setor regulado → abra o Bloco C0 (Compliance), obrigatório, e injete o quadro de vedações no DI-004.** Nunca aplique regras da WLC (zero-travessão, "WeLovers", voz acolhedora, YouTube-first) como universais — são opt-in.

### Passo 1c — Gate de elegibilidade v1 (PARE se lista vermelha)
Depois do Bloco 0, confira o escopo de lançamento v1 (`docs/escopo-lancamento-v1.md`, embarcado nesta expansão). A v1 só atende a lista verde (não-regulada, categoria não-banida, um idioma pt, conteúdo perene — vale para B2C **e** B2B não-regulado). Se a marca for da lista vermelha (regulado, categoria banida por plataforma, evento/data, catálogo grande, multilíngue, imagem sensível, B2G), **não conduza o resto** — explique com cuidado que o nicho entra na próxima leva (v3), registre na fila e encerre sem gerar DI-004/DI-003.

### Passo 2 — Conduzir blocos A–H (só se passou no gate)
Regras de ferro (detalhe na SOP de onboarding):
- **Uma pergunta por vez.** Nunca despeje o bloco inteiro.
- **Escreva ao vivo.** A cada resposta, grave no arquivo de formulário. O aluno responde no chat, nunca digita no arquivo.
- **🔴 bloqueante / 🟡 enriquece.** Não avance com campo 🔴 vazio — repergunte com exemplo. Se o dado não existe (marca nova), marque `pendente-de-dados` em vez de inventar.

### Passo 3 — Fechar a captura
Releia os campos 🔴 com o aluno. Marque `status: completo` (ou `parcial`) no topo do formulário.

### Passo 4 — Rotear os outputs
O Larry conduz e roteia; não escreve o design system sozinho.
- **DI-004-<marca>** (blocos A–F): Larry sintetiza a partir do formulário, usando `DI-004-base` (template embarcado em `guidelines/`) como estrutura de referência → `Wiki equipe/Diretrizes/DI-004-<marca>.md`.
- **DI-003-<marca>** (bloco G): rotear para a **Iris** via SOP-014. Só a Iris escreve DI-003.
- **Corpus de voz** (bloco E, opcional): rotear para o **Pax**.

### Passo 4b — (OPCIONAL · Tier 2) Configurar a dash visual (Flow)
**Opcional.** Só se o aluno quiser o trilho visual Tier 2. O aluno Tier 1 opera 100% em markdown e pode pular este passo. A dash fica em `Wiki equipe/docs-expansoes/curso-weagency/dashboard/index.html` (instalada pelo FT-003 §3.8; abre no navegador em `file://`). O Larry preenche, no topo do `index.html`, o bloco marcado `PREENCHIDO NA INSTALAÇÃO`:
- `EMPRESA = { nome, sigla }` — nome e sigla da marca do aluno.
- `BRANDS.emp.color / colorDeep / colorLight` — as **3 cores derivadas do `DI-003-<marca>`** (cor principal + versão escura + versão clara).

Deixe claro: é Tier 2, opcional; o conteúdo entra na dash manualmente por enquanto (integração automática agentes→Flow é trabalho futuro — ver `dashboard/README.md`).

### Passo 4c — Configurar as ferramentas de produção
Deixe as ferramentas ligadas já no onboarding (detalhe na SOP):
- **Gerador de imagem (custo zero):** verifique `codex` CLI + login do aluno; registre a skill `gerar-imagem` como Caminho A no DI-004 §06. Sem ela, toda peça visual sai manual (o Claude Code puro não gera imagem).
- **Render de carrossel:** se a marca usa carrossel, confirme `node`/`puppeteer` para a skill `render-carrossel`.
- **Publicação/análise (opcional):** se o aluno quiser E9/E10 automáticos, acione a skill `conectar-metricool` (credenciais em `.env` local, nunca no markdown). Senão, modo manual — não trava o ciclo.

### Passo 5 — Próximo passo
Anuncie que a marca está configurada, confirme o estado das ferramentas (imagem/carrossel/publicação) e aponte: rodar o primeiro ciclo de teste E0→E10 do FT-004 com um tema piloto.

## Anti-padrões
- Despejar um bloco inteiro de uma vez.
- Deixar o aluno digitar no arquivo.
- Avançar com campo 🔴 vazio.
- O Larry escrever o DI-003 sozinho (é da Iris).
