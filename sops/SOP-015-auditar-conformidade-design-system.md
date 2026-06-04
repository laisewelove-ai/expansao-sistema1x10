---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "Auditar Conteúdo quanto à Conformidade com o Design System"
dono: iris
acionado_por: "audita minhas entregas, meus visuais parecem inconsistentes, novo token de DI-003 adicionado que precisa de propagação"
reutilizavel: true
referencias: [SOP-014-criar-design-system, DI-003-base]
tags: [iris, design-system, auditoria, conformidade, sistema-1x10]
---

# SOP: Auditar Conteúdo quanto à Conformidade com o Design System

> **Cópia generalizada para o curso We Agency.** A Iris audita as entregas visuais da marca do aluno contra o `DI-003-<marca>`. `<marca>` é o slug resolvido no brief do Larry em runtime. Onde o template-fonte tinha marcas fixas (DI-003-wlc/wlb/wlh), aqui é sempre o `DI-003-<marca>` do aluno.

- **Status:** Ativo.
- **Dono padrão:** Iris
- **Reutilizável por qualquer agente.** Charta e Pixel podem se autoauditar antes de entregar. O usuário pode solicitar uma varredura completa. Qualquer especialista que precise verificar consistência visual contra o `DI-003-<marca>` pode executar este procedimento.
- **Acionado por:** "audita minhas entregas", "meus slides estão alinhados com a marca", "isso está consistente com minha marca", "os visuais parecem inconsistentes entre os decks", novo token de DI-003 adicionado que precisa de propagação, varredura periódica.
- **Referências:** o `DI-003-<marca>` (o SSOT sendo auditado), [[SOP-014-criar-design-system]] (a habilidade parceira de autoria).

## Propósito

Verificar se as entregas visuais (infografias, imagens, decks de slides, cards sociais, PDFs) leem limpos a partir do `DI-003-<marca>`. Identificar desvios — valores que não rastreiam a um token, fontes fora da pilha, espaçamento fora da escala, imagens fora do guia de estilo. Recomendar correções; nunca reescrever automaticamente.

## O que este SOP não faz

- Não cria nem altera o DI-003. Isso é [[SOP-014-criar-design-system]].
- Não corrige automaticamente as entregas do usuário. Auditar, reportar, recomendar.
- Não audita a correção do conteúdo — erros de texto, afirmações factuais, desvio de metodologia. Fora do escopo. Apenas visual.

## Entradas

- **Escopo.** Uma entrega única, uma pasta de entregas, toda a árvore `Entregas/`, ou um intervalo de datas. O usuário nomeia o escopo; se não estiver claro, pergunte.
- **Limiar de severidade.** Padrão: reportar todas as violações. Opcional: "apenas severidade ALTA".

## Procedimento passo a passo

### Passo 1 — Ler o SSOT

Abra o `DI-003-<marca>`. Confirme quais seções estão preenchidas. O escopo da auditoria é delimitado pelas seções preenchidas — se §Estilo de imagens estiver vazio, a auditoria não pode sinalizar desvio de estilo de imagens, apenas sinalizar que a seção está vazia.

Se o usuário solicitou uma auditoria e o DI-003 está majoritariamente vazio, a auditoria reformula: a entrega aqui é "o DI-003 precisa ser preenchido". Roteie para [[SOP-014-criar-design-system]] para preencher primeiro; retome a auditoria depois.

### Passo 2 — Inventariar as entregas

Liste todos os arquivos no escopo. Para cada um, identifique o tipo:

- Fonte HTML/CSS (layouts estruturais de Charta)
- PNG/PDF renderizado (saídas de Charta ou Pixel)
- Imagens geradas (saídas de Pixel)
- Entregas em Markdown que incorporam imagens

Arquivos de texto estático (`.md` sem imagens) são ignorados. A auditoria é visual.

### Passo 3 — Checklist de auditoria por entrega

Para cada entrega no escopo:

1. **Conformidade de cores.** As cores estão no DI-003 §Paleta de cores? Hexadecimais fora da paleta são sinalizados.
2. **Conformidade de fontes.** As fontes estão no DI-003 §Tipografia? Faces fora da pilha são sinalizadas.
3. **Conformidade de espaçamento.** Os valores de espaçamento são múltiplos da unidade base conforme §Escala de espaçamento?
4. **Conformidade de imagens.** As imagens correspondem ao §Estilo de imagens?
5. **Conformidade de voz.** O texto incorporado corresponde ao §Amostras de voz?
6. **Semântica de status.** As cores de status são usadas semanticamente?
7. **Sinalização de DI-003 desatualizado.** O log de sessão da entrega indica "modo fallback sem estilo utilizado"? Se sim, é candidata conhecida a re-renderização.

### Passo 4 — Classificação de severidade

- **ALTA.** Cor fora da paleta em superfície primária; fonte fora da pilha em entrega hero; desvio de voz em peça voltada ao cliente.
- **MÉDIA.** Valor de espaçamento arbitrário; inconsistência de família de ícones dentro de um deck.
- **BAIXA.** Desvio leve de cor em área de baixa visibilidade; espaçamento errado por um passo de unidade.

A severidade geral da entrega é a maior severidade de violação individual.

### Passo 5 — Escrever o relatório de auditoria

Caminho: `Entregas/AAAA-MM-DD-auditoria-design-system.md`.

```markdown
# Auditoria de Design System — AAAA-MM-DD

## Escopo
- <arquivos / pastas / intervalo auditados>
- Seções do DI-003 auditadas: <lista de seções preenchidas>
- Seções vazias (auditoria cega para estas): <lista>

## Resumo
- N entregas auditadas
- M violações encontradas em L entregas
- Distribuição por severidade: A altas, M médias, B baixas

## Violações

### <caminho-entrega-1>
| Severidade | Categoria | Detalhe | Recomendação |
|---|---|---|---|
| ALTA | Cor | `<#hex>` não está em §Paleta de cores | Substituir por token da paleta ou adicionar via [[SOP-014-criar-design-system]] |

## Candidatas a sinalização de desatualizado
- <caminho> — sinalização no log de sessão: <data>

## Recomendação
<recomendação de próximo passo em um parágrafo>
```

### Passo 6 — Apresentar ao usuário; nunca corrigir automaticamente

Apresente o relatório (via Larry). Pergunte quais violações ele quer corrigir e em que ordem.

- **Charta** re-renderiza entregas HTML/CSS contra os tokens corrigidos.
- **Pixel** regenera entregas de imagem com prompts corrigidos.
- **Iris** estende o DI-003 se a violação revelou um token ausente via [[SOP-014-criar-design-system]].

A auditoria nomeia; o usuário decide; Charta/Pixel/Iris executam.

### Passo 7 — Registro de log de sessão

Escreva o log de sessão (`Wiki equipe/logs-de-sessao/AAAA/MM/...`) com tipo `end-of-session`. Capture escopo, caminho do relatório, contagem por severidade, o que foi corrigido vs. adiado, e lacunas no DI-003 reveladas (rotear para [[SOP-014-criar-design-system]]).

## Erros comuns a evitar

- Auditar contra um DI-003 vazio. A entrega é "preencha o DI-003 primeiro".
- Corrigir automaticamente as entregas. A auditoria nomeia; o usuário decide.
- Tratar candidatas a sinalização de desatualizado como violações.
- Confundir desvio visual com desvio de conteúdo. A auditoria é apenas visual.
- Pular a classificação de severidade por entrega.
- Esquecer o registro de log de sessão.

## Referências

- [[DI-003-<marca>]] — o SSOT sendo auditado
- [[SOP-014-criar-design-system]] — habilidade parceira de autoria
</content>
</invoke>
