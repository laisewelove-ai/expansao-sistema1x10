# assets/fonts — fontes da dash (FALLBACK)

Esta pasta hospeda as fontes referenciadas pelos `@font-face` no topo de
`../../index.html`. Elas são apenas **FALLBACK de layout** — não são a identidade
do aluno. O aluno troca pelas fontes do `DI-003-<marca>` dele.

## Arquivos esperados (binários `.otf`)

```
lufga-regular.otf
lufga-italic.otf
lufga-medium.otf
lufga-semibold.otf
lufga-bold.otf
lufga-extra-bold.otf
lufga-black.otf
Chalkiez-Regular.otf
```

## NOTA DE EMPACOTAMENTO (binários)

Os `.otf` são binários e NÃO podem ser gerados/colados por um agente de texto.
No empacotamento/instalação, copiar os 8 arquivos a partir do pacote-fonte
`Entregas/Sistema1x10/pacote-dashboard-flow-wlb/assets/fonts/` para esta pasta
(`dashboard/assets/fonts/`). Eles já estão declarados em `expansion.yaml`
(`adds_docs`) para o FT-003 §3.8 instalar junto da dash.

Se as fontes não estiverem presentes, a dash ainda funciona — o navegador cai
no fallback `system-ui, sans-serif` declarado no CSS. Substituir pelas fontes do
`DI-003-<marca>` é o caminho recomendado no onboarding (Tier 2).
