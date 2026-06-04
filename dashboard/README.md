# Dash Flow — Sistema 1×10 (Tier 2, OPCIONAL)

Esta é a **dash visual** do Sistema 1×10 — um trilho **opcional (Tier 2)** para o aluno
acompanhar a fila editorial e os derivados de cada tema num quadro visual, no navegador.

> **O aluno Tier 1 NÃO precisa desta dash.** O Tier 1 opera 100% em markdown (Diretrizes,
> SOPs, FT-004). A dash é uma camada de conforto visual por cima do mesmo pipeline.

## Como abrir

Rode 100% local, sem servidor e sem Supabase: **dê duplo-clique no `index.html`** (abre
em `file://`) ou arraste-o para o navegador. O estado é guardado no `localStorage` do
navegador. As fontes e o ZIP de download vêm da pasta `assets/` ao lado do `index.html`.

Após a instalação da expansão (FT-003 §3.8), o caminho final é:
`Wiki equipe/docs-expansoes/curso-weagency/dashboard/index.html` (+ `dashboard/assets/`).
Esse destino vive na árvore ativa da WeWiki e **sobrevive ao arquivamento** da pasta da
expansão (FT-003 §7).

## Configurar a marca (passo OPCIONAL do /onboarding — Tier 2)

No topo do `index.html` há um bloco marcado `PREENCHIDO NA INSTALAÇÃO`. O Larry preenche,
no passo opcional do onboarding, com os dados do `DI-003-<marca>` do aluno:

```js
const EMPRESA = { nome: 'Sua marca', sigla: 'XX' };   // → nome + sigla da marca
const BRANDS = {
  emp: { slug:'emp', name: EMPRESA.nome, label: EMPRESA.sigla,
         color:'#9aa0a6', colorDeep:'#6b7075', colorLight:'#c9ccd0', sk:'1x10-emp-temas-v1' },
};
```

- `EMPRESA.nome` / `EMPRESA.sigla` — nome e sigla da marca do aluno.
- `color` / `colorDeep` / `colorLight` — as **3 cores derivadas do `DI-003-<marca>`**
  (cor principal, versão escura, versão clara). Saem cinzas-neutros até o aluno preencher.

## Fontes / identidade visual

Por padrão a dash declara as fontes **Lufga** e **Chalkiez** em `assets/fonts/` apenas como
**fallback de layout** — elas vêm embarcadas só para a dash não quebrar antes da
configuração. **Elas não são a identidade do aluno.** O aluno usa as fontes da marca dele,
definidas no `DI-003-<marca>` (Bloco G do onboarding): troque os `@font-face` no topo do
`index.html` (ou os arquivos em `assets/fonts/`) pelas fontes do `DI-003-<marca>`. Da mesma
forma, qualquer asset de identidade da marca-mãe (ex.: `umbrella.svg`) NÃO acompanha este
pacote — a dash é neutra e veste a marca do aluno.

## Pendência conhecida — integração agentes → Flow (trabalho FUTURO)

Hoje o conteúdo do pipeline entra na dash **manualmente**: o seed é populado à mão (ou via
Larry colando os derivados). **A integração automática agentes→seed do Flow — o depósito
direto de E5 (copy), E6 (caderno secreto) e E10 (análise) no formato do Flow — é trabalho
FUTURO**, ainda não implementado.

Para quem for implementar, o **formato do seed** (um item do array `seedThemes()`) é:

```
tema = {
  id, date, title, pStep,
  research:  { summary, content },
  interview: { answered, answers[5] },
  derivados: [ { id, type, headline, hook, content, slides[], status } ],
  caderno:   { url },
  ana:       { h24, h72, d7: { reach, engage, best, notes } }
}
```

- `E5` (Cop) → preenche `derivados[].headline / hook / content / status`.
- `E6` (Charta, caderno secreto) → preenche `caderno.url`.
- `E10` (Ana) → preenche `ana.h24 / h72 / d7`.

## Fixes presentes nesta cópia (versão do aluno)

1. **`pushState` com try/catch** (`pushUrl`) — `file://` (origin null) não permite
   `history.pushState`; sem o try/catch a exceção abortava `selectTheme()` antes do render
   e o tema nunca aparecia ao abrir a dash por duplo-clique. Agora a navegação segue normal.
2. **`designerUrlFor` retorna `null` em `file://`** — os designers visuais vivem em
   `localhost:7432-7434` (Tier 2, máquina da marca-mãe). Em `file://` não há esses
   servidores; retornar `null` faz os botões de designer sumirem em vez de apontar para
   `localhost` (botões quebrados) e **não vaza os destinos/designers da marca-mãe**.
