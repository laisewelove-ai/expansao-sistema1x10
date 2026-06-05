---
name: gerar-imagem
description: Gera imagem estática (thumbnail, slide, foto-conceito, hero, card de citação, asset de reels/carrossel/caderno) para a marca DO ALUNO via Codex CLI no terminal — usa a subscription ChatGPT/Codex OAuth do próprio aluno, CUSTO ZERO de API. Use sempre que Pixel ou Charta precisarem produzir uma imagem na marca do aluno: "faz uma thumbnail", "gera o asset do reels", "cria o slide do carrossel", "imagem hero", "foto-conceito", "estiliza isso", "PNG estático", "lote de imagens para o caderno". É o Caminho A do SOP-017. Sem geração de imagem nativa no Claude Code puro — esta skill (Codex OAuth) é o caminho real e gratuito.
---

# gerar-imagem — Geração de imagem na marca do aluno (custo zero)

Skill operacional do pack **Sistema 1×10**. Tapa as 4 etapas foto-dependentes do pipeline (thumbnail E3, reels/carrossel E5, assets E5.5, caderno E6) com um gerador embarcado real — sem cair no fallback manual do Canva.

Caminho **único e validado**: `codex exec` (Codex/ChatGPT OAuth do **próprio aluno**). **R$ 0,00 de custo marginal** — roda na subscription ChatGPT que o aluno já paga, não em API paga e não em nenhuma credencial fixa da Laise/WeAgency.

> **Importante:** no Claude Code puro **NÃO existe geração de imagem nativa**. O LLM não desenha o PNG sozinho. Esta skill é o caminho real: ela delega a geração para o `codex` CLI logado na conta do aluno. Sem o `codex` instalado e logado, não há geração local — cai-se no fallback de briefing manual (SOP-017 Caminho C).

---

## Passo 0 — Detecção de capacidade (rode SEMPRE primeiro)

Antes de redigir qualquer prompt, descubra em qual caminho o aluno está.

### 0.1 — O `codex` CLI está instalado?

```bash
command -v codex
```

- **Achou um caminho** (ex.: `/opt/homebrew/bin/codex`, `/usr/local/bin/codex`) → siga para 0.2.
- **Nada** → o aluno não tem o CLI. Ver "Aluno sem Codex" abaixo.

### 0.2 — O `codex` está logado (OAuth ChatGPT)?

```bash
codex login status </dev/null 2>&1
```

- Resposta indicando sessão ativa / conta ChatGPT logada → **Caminho A. Pode gerar.** Siga para o Passo 1.
- Resposta de "not logged in" / pede login → o aluno tem o CLI mas falta autenticar.

### Aluno sem Codex ou não logado — o que instruir

Mostre ao aluno, sem inventar credencial:

1. **Instalar o CLI** (uma vez):
   ```bash
   npm install -g @openai/codex
   # ou via Homebrew, se disponível: brew install codex
   ```
2. **Logar com a conta ChatGPT dele** (OAuth — abre o navegador, custo zero, usa a subscription dele):
   ```bash
   codex login
   ```
3. Repetir 0.1 e 0.2. Se passar → **Caminho A**.

Se o aluno **não quiser** instalar/logar nada → **fallback SOP-017 Caminho C** (briefing de design para colar em Midjourney / DALL-E / Canva AI / designer). Esta skill não força ferramenta nenhuma; ela só oferece o caminho gratuito quando ele existe.

> Resumo da decisão: `codex` logado → **Caminho A (gera de graça aqui)**. Sem `codex` e aluno topa configurar → instala/loga e vira Caminho A. Aluno não topa → **Caminho C (briefing manual)**.

---

## Passo 1 — Ler a marca do aluno (parametrização)

A skill **não** tem look fixo. Toda a direção visual vem dos arquivos de marca do aluno:

- **`DI-003-<marca>`** — design system: **paleta de cores**, **tipografia**, **estilo de imagens** (direção de fotografia / ilustração / 3D / flat / pintado). É daqui que sai o vocabulário visual do prompt.
- **`DI-004-<marca>`** — contexto e **voz** da marca: tom, público, o que a marca representa. Orienta qualquer texto PT-BR que entre na imagem e o "mood" do conceito.

`<marca>` é o slug resolvido no brief do Larry em runtime. Se uma seção necessária do `DI-003-<marca>` estiver vazia, **pare** e ou roteie para Iris (criar a seção) ou siga em modo "estilo neutro sinalizado" — exatamente como o SOP-017 Passo 1.

---

## Passo 2 — Comando canônico (1 imagem)

```bash
codex exec --skip-git-repo-check --sandbox workspace-write \
  "<PROMPT PARAMETRIZADO PELA MARCA> Salve o PNG em <PATH ABSOLUTO>" </dev/null
```

### O fix CRÍTICO `</dev/null`

**Sempre** redirecione o stdin de `/dev/null`. Sem isso, o `codex exec` trava esperando entrada (`Reading additional input from stdin...`) e o processo nunca conclui — especialmente em lote/background. O `</dev/null` é obrigatório em **toda** invocação, single e paralela.

### Flags

- `--skip-git-repo-check` — permite rodar fora de repositório git.
- `--sandbox workspace-write` — permite escrever o PNG em disco (obrigatório).
- `-C <DIR>` — define o working dir.
- `-i, --image <FILE>` — anexa imagem de referência (consistência de marca/personagem; identidade de pessoa real **sempre** por referência, nunca sintetizada).

### Dimensões

| Aspecto | Tamanho | Uso típico no pipeline 1×10 |
|---|---|---|
| Square | `1024x1024` | post quadrado, card de citação, asset E5.5 |
| Landscape | `1536x1024` | thumbnail YouTube (E3), hero |
| Portrait | `1024x1536` | reels/stories 9:16 (E5), slide de carrossel, caderno (E6) |

Confirme o tamanho final com `sips -g pixelWidth -g pixelHeight <PATH>` depois de gerar.

---

## Passo 3 — Boilerplate de prompt PARAMETRIZADO pela marca

Template universal — substitua **todos** os placeholders pelos valores do aluno. Sem nenhum look hardcoded.

```text
Gere uma imagem nativa (image_gen) de proporção <aspecto>.

MARCA: <marca> — <uma linha de contexto/voz do DI-004-<marca>>.

PALETA: <paleta exata do DI-003-<marca> §Paleta de cores>.

ESTILO: <estilo-de-imagem-do-DI-003 — ex.: fotografia editorial / ilustração flat / 3D cartoon / pintado — copiado do DI-003-<marca> §Estilo de imagens>.

CONCEITO: <conceito — o que a imagem representa, em substantivos concretos: sujeito + cena + ação>.

ILUMINAÇÃO/MATERIAL: <temperatura de cor e materiais coerentes com o §Estilo de imagens do DI-003-<marca>>.

TEXTO: <só se a etapa pedir texto na imagem — literalmente do usuário, PT-BR, na tipografia do DI-003-<marca>. Caso contrário: SEM texto>.

NEGATIVE: SEM texto indesejado, SEM logo de terceiros, SEM watermark, SEM <o que não deve aparecer no conceito>. Pessoas reais só a partir de foto de referência anexada.

Salve o PNG em <PATH ABSOLUTO>.
```

Regras de prompt (iguais ao SOP-017 Passo 3):
- Declare o **aspecto no início E no final** — o modelo padroniza para quadrado se não fixar.
- Substantivos concretos no CONCEITO; adjetivos só no ESTILO.
- Negativos são explícitos — o modelo não infere.
- Referência de identidade vai por `-i <foto.png>`, nunca descrita em prosa.

---

## Passo 4 — Lote paralelo (várias imagens — caderno, carrossel)

`codex exec` é sequencial por chamada, mas dá pra disparar **vários processos em paralelo** com `&` + `wait`. Padrão validado — note o `</dev/null` em **cada** processo:

```zsh
#!/bin/zsh
run() {
  codex exec --skip-git-repo-check --sandbox workspace-write \
    "$1 Salve o PNG em $2" </dev/null >/tmp/gen_$3.log 2>&1
  echo "done $3"
}

run "<prompt slide 1>" "<path1.png>" "1" &
run "<prompt slide 2>" "<path2.png>" "2" &
run "<prompt slide 3>" "<path3.png>" "3" &
wait
echo "=== CONCLUIDO ==="
```

- **Cada** processo redireciona `</dev/null` — sem isso o lote inteiro trava em "Reading additional input from stdin".
- Rode o script em background; cada imagem leva ~2–4 min. **3–5 processos paralelos** são seguros.
- **Consistência entre imagens (caderno/carrossel):** o modelo não tem memória entre chamadas. Repita a MESMA descrição canônica de paleta/estilo/personagem em cada prompt do lote; para travar ainda mais, passe uma referência com `-i <ref.png>`.

---

## Passo 5 — Validação visual (6 checks após cada PNG)

1. **Zero texto indesejado** — nenhuma palavra que o usuário não pediu; texto PT-BR (se houver) correto e legível.
2. **Marca correta** — paleta e tipografia batem com o `DI-003-<marca>`; nenhum logo de terceiros, nenhuma watermark.
3. **Estilo do DI-003** — a direção de imagens (foto / ilustração / 3D / flat / pintado) corresponde ao §Estilo de imagens da marca.
4. **Conceito lê à primeira vista** — o sujeito é descritível em uma frase e o olho cai nele em ~0,3s.
5. **Aspecto certo** — não virou quadrado por engano; tamanho confirmado no `sips`.
6. **Fidelidade** — entrega o que o briefing e o usuário pediram (etapa, plataforma, formato).

Falhou em 1–2 → iteração direcionada (ajusta iluminação/composição/paleta) sem reescrever do zero. Falhou em 3+ → reescreve o prompt e regenera. **Sem custo extra** — tudo na subscription do aluno.

---

## Custo

- **Caminho A (Codex OAuth): R$ 0,00 marginal.** Roda na subscription ChatGPT/Codex do **próprio aluno**. Não usa API paga, não usa credencial da Laise/WeAgency, não tem cobrança por imagem.
- **Backup pago (ex.: OpenAI Images API):** só com **autorização explícita do aluno** e quando o Codex estiver genuinamente indisponível. Nunca o padrão. Mack só conecta um caminho pago a pedido expresso.

---

## Cross-references

- **`SOP-017-gerar-imagem-estilizada`** — esta skill É o **Caminho A** do SOP (gerador disponível). O SOP cobre o procedimento completo (ler DI-003, construir prompt, variantes, pontuar, revisão inline, entrega, log). Quando o SOP-017 cai no Caminho C, esta skill não se aplica — vira briefing manual.
- **`DI-003-<marca>`** — design system (paleta, tipografia, estilo de imagens). Fonte da parametrização visual.
- **`DI-004-<marca>`** — contexto e voz da marca. Fonte do mood e de qualquer texto PT-BR.
- **`SOP-016-criar-infografia`** (Charta) — quando o visual precisa de estrutura/diagrama primeiro: roda o SOP-016, depois esta skill para o acabamento estilizado.
- **`DI-001-convencoes-de-nomeacao`** — nome de arquivo dos PNGs (kebab-case, prefixo de data quando aplicável).
