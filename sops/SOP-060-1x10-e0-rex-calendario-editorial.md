---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-E0 — Calendário Editorial (Rex)"
dono: rex
acionado_por: "início de um novo ciclo do pipeline 1×10 — definição do tema do dia antes da pesquisa (E1)"
reutilizavel: true
referencias: [FT-004-sistema-1x10, SOP-061-1x10-e1-pax-pesquisa-tema]
tags: [rex, e0, calendario-editorial, sistema-1x10]
---

# SOP-060 — 1x10-E0 · Calendário Editorial (Rex)

> **Cópia generalizada para o curso We Agency.** O Rex define o tema do dia a partir do calendário editorial da marca do aluno (`<marca>`), do KPI declarado no onboarding (`DI-004-<marca>`) e das implicações de fila que a Ana devolve no E10. `<marca>` é o slug resolvido no brief do Larry em runtime.

## Propósito

Abrir cada ciclo do pipeline 1×10 com um tema escolhido por estratégia, não por feeling: o Rex define o tema do dia, alinhado ao público e ao KPI da marca, antes de a pesquisa (E1) começar.

## Entradas

- Calendário editorial / banco de temas da marca (`DI-004-<marca>` — público, dores, perguntas frequentes).
- A "Implicação para a fila" do último relatório da Ana (E10), quando houver — é o sinal de dados que calibra o próximo tema.
- Sazonalidade e contexto do nicho da marca.

## Processo

1. Revisar a implicação de fila mais recente da Ana (se o ciclo anterior já fechou E10).
2. Escolher o tema do dia conectado a uma dor/pergunta real do público (Bloco 03 do `DI-004-<marca>`).
3. Registrar o tema no calendário/flow com data e ângulo de partida.
4. Passar a bola ao Pax para E1 (pesquisa).

## Anti-padrões

- Escolher tema por intuição, ignorando o sinal de dados do E10.
- Repetir um ângulo já esgotado sem novidade.
- Definir tema fora do que o público da marca realmente pergunta.

## Referências

- [[FT-004-sistema-1x10]] — pipeline completo E0–E10
- SOP-061 — E1 (Pax, pesquisa do tema)
