# data/ — Ponto de depósito da Dash Flow (agentes → Flow)

Esta pasta é a **fronteira de integração** entre o pipeline do Sistema 1×10 e a
dash visual. Os agentes (Larry / pipeline) **depositam conteúdo aqui** sem nunca
editar o `index.html`.

## Como funciona

- O `index.html` carrega `<script src="data/seed.js">` no `<head>` — carregamento
  **opcional e file://-friendly**. Se `seed.js` não existir, o `<script>` falha
  em silêncio e a dash usa o template interno (4 placeholders). **Nunca quebra.**
- Em `seed.js`, o array global `window.WEWIKI_1X10_SEED` é o depósito.
- A função `seedThemes()` do `index.html` usa esse array **se** for um array
  não-vazio; senão, cai no template interno.

```
data/seed.js  (window.WEWIKI_1X10_SEED = [...])
      │  array não-vazio?  ── sim ─→ dash mostra o conteúdo depositado
      └──────────────────── não ──→ dash mostra o template interno
```

## Como um agente deposita um tema (passo prático)

1. Abrir `data/seed.js`.
2. Para cada tema, montar um objeto. **Não precisa decorar o schema** — usar o
   builder `novoTema(date, title)` que já vem no `seed.js`:

   ```js
   const t = novoTema('2026-06-04', 'Como precificar projetos');
   t.pStep = 'e5';
   t.research = { summary: 'Resumo...', content: '<p>...</p>', contentIsHtml: true };
   t.derivados.push(
     Object.assign(novoDerivado('youtube', 'Roteiro YT'),
       { headline: '...', hook: '...', content: '...', status: 'pending', agent: 'Cop' })
   );
   t.caderno.url = 'https://...';
   ```

3. Empurrar no array de depósito:

   ```js
   window.WEWIKI_1X10_SEED = [ t /*, t2, t3 ... */ ];
   ```

4. Recarregar a dash (`index.html`). Se já houver estado salvo no `localStorage`,
   limpar (a dash só semeia quando o `localStorage` está vazio).

## Mapeamento etapa → campo

| Etapa | Campo no tema | Conteúdo |
|---|---|---|
| **E1** | `research` | `{ summary, content, contentIsHtml }` |
| **E2** | `interview` | `{ answered, answers:[a1..a5] }` |
| **E5** | `derivados[]` | `[{ id,type,label,angle,headline,hook,content,slides[],status,agent }]` |
| **E6** | `caderno.url` | URL do caderno secreto (Charta) |
| **E10** | `ana` | `{ h24, h72, d7:{reach,engage,best,notes} }` |

## Schema completo de um tema

```js
{
  id, date,           // date = 'YYYY-MM-DD'
  title, pStep,       // pStep = 'e0'..'e10'
  source, brand,      // brand = slug de BRANDS no index.html (ex.: 'emp')
  research:  { summary, content, contentIsHtml },
  interview: { answered, answers: [a1, a2, a3, a4, a5] },
  derivados: [ { id, type, label, angle, headline, hook, content, slides:[], status, agent } ],
  caderno:   { url },
  ana:       { h24, h72, d7: { reach, engage, best, notes } }
}
```

`status` de um derivado: `'pending' | 'aprovado' | 'publicado'`.
