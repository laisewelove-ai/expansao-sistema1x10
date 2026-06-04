---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "Criar uma Infografia"
dono: charta
acionado_por: "faz uma infografia, organiza isso como uma imagem só, preciso de um fluxograma, faz um one-pager"
reutilizavel: true
referencias: [DI-001-convencoes-de-nomeacao, SOP-017-gerar-imagem-estilizada, DI-003-base]
tags: [charta, infografia, layout, html-css-svg, sistema-1x10]
---

# SOP: Criar uma Infografia

> **Cópia generalizada para o curso We Agency.** Skill canônica da Charta, parametrizada para a marca do aluno (`<marca>`). Onde o procedimento vivo referenciava as três marcas da Laise (DI-003-wlc/wlb/wlh), aqui é sempre o `DI-003-<marca>` do aluno (design system) e `DI-004-<marca>` (contexto/voz). `<marca>` é o slug resolvido no brief do Larry em runtime. O kit de diagramas e a arquitetura HTML/CSS/SVG são motor universal e não mudam.

- **Status:** Ativo.
- **Dono padrão:** Charta
- **Reutilizável por qualquer agente.** Esta é uma habilidade, não uma posse 1:1. Pixel pode invocar este SOP ao estilizar sobre um rascunho estrutural. Qualquer especialista que precise transformar informação em um layout de imagem única e escaneável segue este procedimento.
- **Acionado por:** "faz uma infografia pra mim", "organiza isso como uma imagem só", "preciso de um fluxograma / árvore de decisão / swimlane / linha do tempo / hub-and-spoke / matriz quadrante", "faz um one-pager", "cria um cheat sheet", "rascunha o layout, depois a gente polida".
- **Referências:** o `DI-003-<marca>` da marca do aluno, [[DI-001-convencoes-de-nomeacao]], [[SOP-017-gerar-imagem-estilizada]] (para o handoff de estilização). Para voz e contexto de marca, ver `DI-004-<marca>`.

## Propósito

Transformar um briefing — um tópico, uma comparação, um processo, um conjunto de passos, uma hierarquia — em uma única imagem escaneável (ou um pequeno carrossel) que comunica o ponto em menos de dez segundos. O resultado é um PNG (ou PDF) pronto para produção, construído a partir de HTML/CSS/SVG e renderizado via navegador headless.

O procedimento é estrutural. Não inventa conteúdo. O usuário fornece o texto; este SOP o organiza visualmente.

## O que este SOP não faz

- Não gera acabamentos fotográficos, ilustrados ou renderizados por IA. Isso é [[SOP-017-gerar-imagem-estilizada]] (habilidade de Pixel). Quando uma entrega precisa tanto de layout quanto de estilização, execute este SOP primeiro e depois faça o handoff para [[SOP-017-gerar-imagem-estilizada]].
- Não cria o design system em si. Esse é o território de Iris em [[SOP-014-criar-design-system]].
- Não escreve textos. O texto é uma entrada, nunca inventado durante o layout.

## Entradas

- **O briefing:** sobre o que a infografia *trata*. Uma frase basta; três é melhor.
- **O conteúdo:** as linhas / nós / passos / células reais. Texto simples que o layout vai conter.
- **O formato:** imagem única, carrossel, PDF. Se não estiver claro, pergunte.
- **O aspecto:** paisagem 16:9 (slide / hero), quadrado 1:1 (social), 1080x1350 (carrossel LinkedIn), 1600x900 (X), carta / A4 (PDF). Padrão para a plataforma que o usuário nomear.

## Procedimento passo a passo

### Passo 1 — Ler o design system

Abra o `DI-003-<marca>` do aluno. Confirme se as seções que esta tarefa precisa estão preenchidas:

- **Paleta de cores** — para qualquer bloco colorido, borda, acento.
- **Tipografia** — para papéis de tipo em títulos e corpo.
- **Escala de espaçamento** — para padding, margens, gaps.
- **Estilo de imagens** (apenas se ícones ou imagens forem incorporados).

Se uma seção necessária estiver vazia, **pare**. Dois caminhos:

1. Rotear para Iris primeiro (execute [[SOP-014-criar-design-system]] para a seção faltante). Preferível para qualquer trabalho criativo não trivial.
2. Prosseguir no modo "fallback sem estilo" sinalizado: escala de cinza neutro, pilha de fontes do sistema, espaçamento padrão de 8px. A entrega anota explicitamente "DI-003 §X não preenchido; revisar quando preenchido."

### Passo 2 — Escolher o formato de layout

A decisão de formato emerge do formato do conteúdo:

| Formato do conteúdo | Layout |
|---|---|
| 2-3 colunas, N linhas de atributos | Tabela de comparação (CSS Grid, tracks de coluna explícitos) |
| N itens, mesmo formato interno (ícone + título + 1-2 frases) | Grade de recursos (CSS Grid 2-4 colunas, células de altura igual) |
| Sequência linear de passos | Fluxo de processo (Flex coluna ou linha + linhas retas SVG) |
| Passos com ramificações sim/não | Árvore de decisão (Flex linhas + clip-path losango + cotovelos SVG) |
| Nós que voltam ao início | Fluxo circular (posicionamento absoluto + arcos SVG) |
| Nó central + N nós periféricos | Hub-and-spoke (posicionamento absoluto + linhas retas ou tracejadas SVG) |
| Dois eixos, quatro células | Matriz 2x2 / quadrante (CSS Grid 2x2) |
| Eventos em ordem temporal | Linha do tempo (Flex linha ou coluna + linha SVG + pontos) |
| Papéis (linhas) × passos (colunas) | Swimlane (CSS Grid, linhas=raias + cotovelos SVG entre raias) |
| Denso demais para uma imagem, mas cada bloco é autocontido | Carrossel (um arquivo HTML por slide; renderize cada um como PNG) |

Se dois formatos se encaixam, opte pelo mais simples. Um fluxograma que quer ser uma lista deve ser uma lista.

### Passo 3 — Verificar densidade

- Imagem única: 5-9 blocos de conteúdo distintos. Acima de 9, divida.
- Slide de carrossel: 1-3 blocos de conteúdo por slide.
- Tabela de comparação: 4-7 linhas × 2-4 colunas. Acima disso, ilegível.

Se o conteúdo exceder o orçamento, proponha uma divisão antes de layoutar. Duas infografias limpas são melhores do que uma bagunçada.

### Passo 4 — Construir o HTML/CSS/SVG

Arquitetura de duas camadas para qualquer diagrama:

- **Camada 1 (HTML/CSS):** Nós posicionados via CSS Grid, Flexbox ou posicionamento absoluto. Superfícies de card, texto, ícones. Leia cor/tipografia/espaçamento a partir dos tokens do `DI-003-<marca>` (literalize os valores em CSS no momento de criação, mas extraia-os do DI-003 — nunca invente).
- **Camada 2 (SVG overlay):** `position: absolute`, mesmas dimensões da Camada 1, `z-index: 5`. Todos os conectores, setas, caminhos curvos. Definições `<marker>` reutilizáveis em `<defs>`.

Referência rápida de conectores:

```svg
<!-- Sempre markerUnits="userSpaceOnUse" — nunca "strokeWidth" -->
<marker id="arrow" markerWidth="12" markerHeight="9"
        refX="11" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
  <polygon points="0 0, 12 4.5, 0 9" fill="var(--accent)"/>
</marker>
```

- Reta: `<line>` com `marker-end`
- Cotovelo: `<path d="M x1 y1 L midX y1 L midX y2">`
- Curva: `<path d="M x1 y1 Q cx cy x2 y2">` (quadrática) ou `C` (cúbica)
- Arco: `<path d="M x1 y1 A rx ry 0 0 1 x2 y2">`
- Tracejado: adicione `stroke-dasharray="8,6"`

Padrões de forma de nó:
- Retângulo: `border-radius: 12px`. Padrão.
- Chip pequeno: `border-radius: 4px`. Status, badges.
- Círculo: `border-radius: 50%` apenas em divs com proporção perfeita. Reservado para o nó central do hub-and-spoke e nós de ciclo.
- Losango: `clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)`. Apenas para decisão.
- Container agrupado: `border: 1px dashed`, label posicionado `top: -12px` sobre a tela.

Formas pill (`border-radius: 9999px`) são proibidas. A exceção de avatar/ciclo se aplica apenas a divs com proporção quadrada perfeita.

### Passo 5 — Renderizar para PNG (ou PDF)

Use um navegador headless (Puppeteer, Playwright, Chromium-headless). O comando de renderização:

```bash
# Pseudocódigo — adapte para o runner que o projeto usa.
node render.js \
  --input ./infographic.html \
  --output ./Entregas/AAAA-MM-DD-<slug>/infographic.png \
  --width 1280 --height 720 \
  --device-scale-factor 2
```

Para PDF: flag `--pdf`, `--format Letter` (ou `A4`).

Device-scale-factor 2 produz saídas em qualidade retina. Reduza para 1 em entregas apenas para mobile.

### Passo 6 — Verificação de qualidade

Antes de entregar, verifique a saída renderizada contra estas checagens:

1. **Escaneável em 10 segundos?** Um leitor que nunca viu este conteúdo entende o ponto de relance.
2. **Hierarquia clara?** Três níveis de tamanho tipográfico no máximo. O olho cai no título primeiro, depois na seção, depois no corpo.
3. **Consistente com a marca?** Cada cor, fonte e valor de espaçamento rastreia ao `DI-003-<marca>`. Sem desvios.
4. **Geometria dos conectores correta?** As setas apontam para onde devem. Sem sobreposições. Curvas de cotovelo em ângulo reto. Curvas sem dobras bruscas.
5. **Sem pills.** Exceto quando a exceção de avatar/ciclo se aplica.
6. **Texto legível no tamanho de entrega?** Se a entrega for um thumbnail, verifique o tipo em zoom 1× em um celular.

Se alguma checagem falhar, volte ao Passo 4. Uma entrega que falhou não é enviada.

### Passo 7 — Entregar

Salve em `Entregas/AAAA-MM-DD-<slug-topico>/` (ou no caminho que o usuário designou). O HTML/CSS/SVG fonte fica junto com a saída renderizada para que o asset seja regenerável.

Mostre ao usuário inline (embed de imagem markdown) para revisão. Não mova para o local final até ser aprovado.

### Passo 8 — (Opcional) Handoff para Pixel para estilização

Se a entrega estiver estruturalmente completa, mas precisar de acabamento fotográfico, ilustrado ou gerado por IA sobre o layout, faça o handoff para Pixel via [[SOP-017-gerar-imagem-estilizada]]. Pixel usa o HTML renderizado ou PNG como referência estrutural e produz o final estilizado.

**Preferência de gerador:** Pixel sempre usa primeiro a ferramenta de geração de imagem configurada no onboarding do aluno (gerador nativo do LLM, ou API/MCP conectada pelo Mack). A expansão não assume nenhum stack de máquina específico; só escala para outra opção se a ferramenta padrão estiver indisponível.

### Passo 9 — Registro de log de sessão

Escreva `Wiki equipe/logs-de-sessao/AAAA/MM/AAAA-MM-DD-HH-MM_<id-agente>_<slug-topico>.md` com tipo `end-of-session`. Capture:

- Briefing e formato do conteúdo
- Layout escolhido e o porquê
- Quais tokens do `DI-003-<marca>` foram consumidos
- Qualquer padrão de toolkit que valha reutilizar
- Se o handoff de estilização para Pixel aconteceu
- Qualquer sinalização de seções desatualizadas do `DI-003-<marca>`

## Erros comuns a evitar

- Pular a leitura do `DI-003-<marca>` no Passo 1. A infografia fica fora da marca.
- Hardcodar valores no HTML fonte sem rastreá-los ao `DI-003-<marca>`. A próxima renderização contra uma paleta evoluída fica desatualizada.
- Forçar 12 blocos em uma única imagem porque "o usuário disse uma infografia". Duas infografias limpas sempre vencem uma bagunçada.
- Conectores puramente em CSS para diagramas. SVG overlay sempre para conectores.
- Inventar losangos para decoração. Losango é apenas para decisão; sua seta de saída carrega o momento de destaque.
- Pular a revisão inline e escrever direto no caminho final de Entregas.
- Esquecer o registro de log de sessão. O próximo agente que executar este SOP precisa dos rastros.
