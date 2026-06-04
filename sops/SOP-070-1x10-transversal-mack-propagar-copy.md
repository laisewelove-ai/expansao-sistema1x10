---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-Transversal — Propagar alteração de copy (Flow + fonte de verdade + espelho local)"
dono: mack
acionado_por: "o fundador pede no chat 'muda essa copy' / 'reescreve esse derivado' para um tema já depositado no Flow"
reutilizavel: true
referencias: [FT-004-sistema-1x10, SOP-064-1x10-e5-cop-criar-copy]
tags: [sistema-1x10, copy, bridge, espelho, caminho-reverso, mack]
---

# SOP-070 — 1x10-Transversal · Propagar alteração de copy

> **Cópia generalizada para o curso We Agency.** Quando o fundador da marca (`<marca>`) pede para alterar a copy de um derivado **já depositado** no Flow, a alteração precisa pousar em **duas** fontes ao mesmo tempo: a fonte de verdade do Flow e o espelho local em markdown. Um utilitário faz as duas em uma execução. A **mecânica** é universal; caminhos e credenciais concretos vêm da instalação do stack no onboarding. `<marca>` é o slug resolvido no brief do Larry em runtime.

## Propósito

Atualizar só uma das duas fontes cria divergência (o Flow mostra um texto, o espelho local outro). O utilitário de propagação de copy faz as duas em uma execução.

> Diferença para o SOP-064 (seção "Depositar a entrega no flow"): aquele é o caminho de **ida** (criar/depositar pela primeira vez). Este SOP-070 é o **caminho reverso** (editar copy já existente, sem mexer no depósito inicial).

## Pré-requisitos

- Stack do Sistema 1×10 instalado (projeto + utilitário de propagação + bridge de sincronização), conforme o onboarding.
- Bridge no ar (o health-check da bridge retorna OK). Se offline, reiniciar conforme a instalação.
- O derivado **já existe** no Flow. Se for criação nova, usar o SOP-064.

## Passos

1. **Receber a copy nova como arquivo.** Gravar o texto/HTML novo num arquivo. Sempre via arquivo — evita inferno de escaping com HTML e textos longos.

2. **Identificar tema e derivado.**
   - `--theme=` aceita o id do tema **ou** o slug.
   - `--derivado=` é o id do derivado: `yt1`, `c1`/`c2`/`c3`, `s1…`, `r1…`, ou `pesquisa`.

3. **Executar o utilitário** (molde — script e caminho concretos vêm da instalação):
   ```bash
   node <utilitario-apply-copy-change> \
     --theme=<slug-ou-themeId> \
     --derivado=<yt1|c1|s1|r1|pesquisa> \
     --content-file=<caminho-da-copy-nova>
   ```
   Flags opcionais: `--headline="..."`, `--hook="..."`, `--status=pronto`, `--html` (marca conteúdo HTML, convertido para Markdown no espelho), `--dry-run` (mostra o que faria sem gravar — **usar primeiro em caso de dúvida**).

4. **Conferir a saída:** como o tema foi localizado; status da fonte de verdade (esperado OK) e campos que mudaram; status da bridge e caminho do `.md` gravado.

5. **Verificar o Flow** — confirmar que o derivado mostra a copy nova.

6. **Registrar** qual derivado de qual tema foi alterado (log de sessão).

## Comportamento e garantias

- **Ordem:** fonte de verdade primeiro, espelho local depois. Se a bridge estiver offline, a fonte de verdade **ainda é atualizada** e a saída avisa que o `.md` não foi gravado — basta subir a bridge e rodar de novo.
- **Frontmatter preservado:** o espelho mantém o frontmatter YAML existente; só o corpo é substituído.
- **Idempotente:** rodar de novo com o mesmo conteúdo regrava o mesmo resultado.
- **Credenciais:** lidas do cofre/`.env` configurado na instalação. Nenhuma chave é exibida ou logada.

## O que NÃO fazer

- Não editar o `.md` no espelho local à mão e parar por aí — o Flow ficaria desatualizado. Sempre passe pelo utilitário.
- Não usar este SOP para **criar** um derivado novo — isso é depósito inicial (SOP-064).
- Não passar a copy nova como string na linha de comando — sempre `--content-file`.

## Caminho fato → derivados (sincronização manual)

A propagação de um **fato** corrigido na pesquisa para os derivados (script, carrosséis, stories, reels) é **manual**, não automática. Editar a pesquisa NÃO atualiza os derivados sozinho.

**Gatilho:** o fundador edita um dado factual na pesquisa e avisa ("atualiza os derivados" / "sincroniza").

**Procedimento:**
1. Identificar o(s) fato(s) que mudaram na pesquisa.
2. Varrer cada derivado existente do tema e localizar onde o fato aparece.
3. Alinhar o valor em cada derivado.
4. Propagar via este SOP (um por derivado) e confirmar fonte de verdade OK + bridge OK.

> **Exceção de preços:** se a marca mantém uma tabela de preços como fonte única (uma Diretriz própria, ex.: `DI-<NNN>-precos-<marca>`), os derivados apontam para ela e a mudança de preço se resolve editando só essa Diretriz.

## Referências

- [[FT-004-sistema-1x10]]
- SOP-064 — caminho de ida (depósito inicial)
