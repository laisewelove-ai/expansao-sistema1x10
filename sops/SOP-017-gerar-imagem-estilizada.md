---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "Gerar uma Imagem Estilizada"
dono: pixel
acionado_por: "faz uma thumbnail, estiliza isso, cria uma imagem hero, design um card de citação"
reutilizavel: true
referencias: [DI-001-convencoes-de-nomeacao, SOP-016-criar-infografia, DI-003-base]
tags: [pixel, imagem, estilizacao, thumbnail, sistema-1x10]
---

# SOP: Gerar uma Imagem Estilizada

> **Cópia generalizada para o curso We Agency.** Skill canônica do Pixel, parametrizada para a marca do aluno (`<marca>`). Onde o procedimento vivo referenciava as três marcas da Laise (DI-003-wlc/wlb/wlh), aqui é sempre o `DI-003-<marca>` do aluno (design system) e `DI-004-<marca>` (contexto/voz). `<marca>` é o slug resolvido no brief do Larry em runtime. A ferramenta de geração de imagem vem da config de onboarding do aluno, **não** de um stack de máquina fixo. A estrutura de prompt e as heurísticas de qualidade são motor universal e não mudam.

- **Status:** Ativo.
- **Dono padrão:** Pixel
- **Reutilizável por qualquer agente.** Esta é uma habilidade, não uma posse 1:1. Charta pode invocar este SOP quando um rascunho de layout precisa de um acabamento estilizado. Qualquer especialista que precise produzir um visual estilizado (thumbnail, imagem social, ilustração hero, card de citação, composto multi-referência) segue este procedimento.
- **Acionado por:** "faz uma thumbnail pra mim", "estiliza isso", "cria uma imagem hero", "design um card de citação", "usa essas referências e gera X", "faz isso parecer fotográfico / ilustrado / pintado", "o gerador de imagem não está disponível no meu LLM, mas ainda dá pra fazer isso".
- **Referências:** o `DI-003-<marca>` da marca do aluno, [[DI-001-convencoes-de-nomeacao]], [[SOP-016-criar-infografia]] (quando estilizando sobre um layout de Charta). Mack é o parceiro da metade de conexão quando a geração local não está disponível. Para voz e contexto de marca, ver `DI-004-<marca>`.

## Propósito

Receber um briefing — um tópico, um mood, uma intenção, opcionalmente um rascunho estrutural de Charta — e produzir uma imagem estilizada finalizada. O procedimento lida com três cenários de capacidade:

1. **Geração de imagem local disponível.** O LLM do aluno pode gerar imagens nativamente. Executa diretamente.
2. **Geração de imagem local indisponível.** Mack conecta uma API/MCP externa (Gemini, OpenAI Images, Flux via Replicate, etc.); Pixel conduz o prompt assim que estiver online.
3. **Sem geração de imagem (aluno opta por não configurar).** Fallback para o modo "briefing de design para humano": um briefing detalhado que o aluno pode colar em qualquer ferramenta externa (Midjourney, DALL-E, Sora, Stable Diffusion, Canva AI, um designer).

O procedimento é estilístico. Não inventa conteúdo textual; o usuário fornece qualquer legenda / título / texto.

## O que este SOP não faz

- Não organiza conteúdo visual estrutural (tabelas, grades, diagramas). Isso é [[SOP-016-criar-infografia]] (habilidade de Charta). Quando uma entrega precisa de estrutura primeiro, execute [[SOP-016-criar-infografia]] primeiro, depois este SOP para o acabamento.
- Não cria o design system. Isso é [[SOP-014-criar-design-system]] (habilidade de Iris).
- Não gera semelhança sintética de pessoas reais. Fotos de referência são obrigatórias para qualquer pessoa real em quadro.

## Entradas

- **O briefing:** o que a imagem *representa* e *para quê* serve. Sujeito, intenção, onde será usada (thumbnail YouTube / hero LinkedIn / quadrado Instagram / post de blog / card de citação).
- **Imagens de referência (quando aplicável):** fotos de identidade para qualquer pessoa real; âncoras visuais para paleta, composição, mood, material.
- **Aspecto / formato:** 16:9, 1:1, 9:16 (vertical), 1080x1350 (carrossel LinkedIn), 1600x900 (X). Padrão para a plataforma.
- **Conteúdo de texto (quando aplicável):** a legenda, título ou texto que vai na imagem. Literalmente do usuário.
- **Rascunho estrutural opcional:** um layout HTML de Charta ou PNG que a estilização estende.

## Procedimento passo a passo

### Passo 1 — Ler o design system

Abra o `DI-003-<marca>` do aluno. Confirme se as seções que esta tarefa precisa estão preenchidas:

- **Paleta de cores** — para a formulação do prompt ("nogueira quente e latão sobre uma tela de carvão profundo").
- **Estilo de imagens** — direção de fotografia / ilustração / ícone. Orienta diretamente o vocabulário do prompt.
- **Tipografia** — para o papel tipográfico de qualquer sobreposição de texto.
- **Amostras de voz** — para qualquer texto de legenda que o agente escrever (ver também `DI-004-<marca>` §05).

Se uma seção necessária estiver vazia, **pare**. Dois caminhos:

1. Rotear para Iris primeiro (execute [[SOP-014-criar-design-system]] para a seção faltante). Preferível para qualquer trabalho criativo não trivial.
2. Prosseguir no modo "fallback de estilo neutro" sinalizado: padrão de fotografia editorial, paleta neutra, fonte do sistema para qualquer texto. A entrega anota explicitamente "DI-003 §X não preenchido; revisar quando preenchido."

### Passo 2 — Verificar capacidade de geração de imagem

**Ferramenta definida pela config do aluno.** Toda geração de imagem usa a ferramenta que o ambiente do aluno disponibiliza, conforme resolvido no onboarding (gerador nativo do LLM, ou API/MCP conectada pelo Mack). A expansão **não assume** nenhum stack de máquina específico (servidores de designer locais, geradores proprietários, contas de subscrição fixas). Verifique este caminho configurado primeiro, antes de qualquer outra opção.

Antes de redigir o prompt, confirme o caminho:

- **Caminho A — Skill `gerar-imagem` embarcada (PADRÃO).** O pack embarca a skill `gerar-imagem` (instalada em `~/.claude/skills/gerar-imagem/` pelo FT-003 §3.7): gera via `codex exec` usando o **OAuth Codex/ChatGPT do próprio aluno**, custo zero, sem API paga e sem credencial fixa. Confirme a capacidade (`command -v codex` + login Codex). Se disponível, leia a skill e use-a diretamente. Prossiga para o Passo 3. **Atenção:** o Claude Code puro NÃO gera imagem nativamente — esta skill é o caminho real para o aluno; sem ela, o default seria sempre o fallback manual (Caminho C).
- **Caminho B — Gerador padrão indisponível, mas o aluno quer configurar outro.** Entregue a metade de conexão para Mack:
  > *"Para gerar esta imagem, precisamos de um caminho de geração. Se a ferramenta configurada no onboarding não estiver disponível, Mack pode conectar Gemini Image, OpenAI Images ou Flux via Replicate. Qual você prefere?"*
  Assim que Mack confirmar que a conexão está online, retorne ao Passo 3.
- **Caminho C — Sem geração de imagem, modo fallback.** O aluno explicitamente não quer configurar nada. Pule para o Passo 7 (escreva o briefing de design).

### Passo 3 — Construir o prompt

Todo prompt de geração de imagem tem as mesmas cinco partes na mesma ordem:

1. **Aspecto / formato.** Declare no início, repita na lista de requisitos no final. "Gere uma imagem paisagem 16:9..." Não deixe o modelo padronizar para quadrado a menos que quadrado seja o desejado.
2. **Âncora de identidade (se alguma pessoa real estiver em quadro).** Foto(s) de referência ancoradas como primeiro elemento de conteúdo. "Usando a foto de referência de [pessoa], ..."
3. **Descrição da cena.** O que está acontecendo, onde, quem está fazendo o quê. Substantivos concretos. Reserve adjetivos para o passo 5.
4. **Material e iluminação.** Texturas, fonte de luz, hora do dia. É aqui que a direção de imagens do `DI-003-<marca>` se encaixa diretamente.
5. **Modificadores de estilo e negativos.** "Fotografia editorial, profundidade de campo rasa, sem sobreposição de texto, sem logotipos, sem fundo carregado." Os negativos são explícitos; o modelo não infere.

Esqueleto de exemplo (adapte à direção de imagens do `DI-003-<marca>`):

```
Gere uma imagem paisagem 16:9.
Sujeito: <sujeito descrito em substantivos concretos>.
Cenário: <local, hora do dia>.
Iluminação: <direcional / suave / dramática>, temperatura de cor <quente / fria>.
Materiais: <extraídos do DI-003 §Estilo de imagens>.
Composição: <ponto focal, profundidade, o que está em/fora de quadro>.
Estilo: <fotografia editorial / ilustração de linha / ilustração flat / pintado — extraído do DI-003 §Estilo de imagens>.
Aspecto: paisagem 16:9, NÃO quadrado.
Negativos: sem sobreposição de texto, sem logotipos, sem <o que não deve aparecer>.
```

### Passo 4 — Passar as referências explicitamente

Ao usar imagens de referência:

- Passe pelo parâmetro de referência nativo do modelo (`--reference`, `image=`, entrada multimodal). NÃO descreva a referência em prosa e espere que o modelo entenda.
- Referências de identidade vão PRIMEIRO na ordem de entrada.
- Mantenha o conjunto pequeno e de alto sinal: 3-5 referências para a maioria das tarefas. Modelos pro aceitam mais — só empurre para esse limite quando cada referência adicionar uma dica distinta.
- Fotos reais para pessoas reais, sempre. Se não há foto de referência, não há pessoa.

### Passo 5 — Gerar

Execute o gerador. Salve a saída bruta em uma pasta de trabalho, não no local final:

```bash
# Pseudocódigo — adapte para o gerador que estiver online no ambiente do aluno.
generate-image \
  --prompt "$PROMPT" \
  --reference "$REF1" --reference "$REF2" \
  --aspect landscape \
  --size 1K \
  --output ./working/raw-output.png
```

Gere variantes (padrão 3) para qualquer entrega não trivial. Seeds de prompt diferentes, variações leves de prompt ou ordens diferentes de referências — dê ao usuário uma escolha real.

### Passo 6 — Pontuar e iterar

Para cada imagem gerada, pontue contra as heurísticas de qualidade visual:

| Fator | Pergunta |
|---|---|
| Composição | Ponto focal inequívoco? O olho cai em 0,3 segundos? |
| Clareza | Sujeito descritível em uma frase? |
| Alinhamento com a marca | Paleta, iluminação, material correspondem ao `DI-003-<marca>` §Estilo de imagens? |
| Contraste | Impacto visual contra o fundo da plataforma onde será visto? |
| Especificidade | Um detalhe concreto único faz com que não seja genérico? |
| Legibilidade do texto | Se houver sobreposição de texto: legível em tamanho thumbnail em um celular? |
| Fidelidade | Entrega o que o prompt e o pedido do usuário pediram? |

- 3+ falhas → regenere com prompt mais preciso.
- 1-2 falhas → iteração direcionada (mude iluminação / ajuste composição / corrija paleta) sem reescrever do zero.
- Passa tudo → pronto para revisão.

### Passo 7 — (Apenas Caminho C) Escrever o briefing de design

Se a geração de imagem estiver indisponível e o aluno optou pelo fallback:

Escreva um briefing em markdown em `Entregas/AAAA-MM-DD-<slug-topico>/briefing-de-design.md`. Seções:

- **Sujeito e intenção** — o que a imagem é e para quê serve.
- **Prompt canônico** — o prompt de cinco partes do Passo 3, pronto para colar no Midjourney / DALL-E / Sora / Canva AI.
- **Referências** — liste caminhos ou URLs das imagens de referência que o usuário deve anexar.
- **Aspecto e tamanho** — especificação da saída final.
- **Notas de estilo** — extraídas do `DI-003-<marca>` §Estilo de imagens.
- **Sugestões de iteração** — três variações de prompt que o usuário pode tentar se a primeira tentativa não acertar.

O briefing é a entrega. O usuário é dono da renderização.

### Passo 8 — Revisão inline antes da entrega

Mostre ao usuário inline (embed de imagem markdown para o gerado; markdown para o briefing). Aguarde aprovação explícita. **Não** mova para o local final até ser aprovado.

Se o usuário quiser iterar, retorne aos Passos 3-6.

### Passo 9 — Entregar

Salve a imagem aprovada em `Entregas/AAAA-MM-DD-<slug-topico>/` (ou no caminho que o usuário designou). Mantenha o prompt canônico e o manifesto de referências junto, para que o asset seja regenerável.

Nome de arquivo conforme [[DI-001-convencoes-de-nomeacao]]: kebab-case, sem espaços, com prefixo de data quando aplicável.

### Passo 10 — Registro de log de sessão

Escreva `Wiki equipe/logs-de-sessao/AAAA/MM/AAAA-MM-DD-HH-MM_<id-agente>_<slug-topico>.md` com tipo `end-of-session`. Capture:

- Sujeito e intenção
- Qual caminho (A/B/C) foi usado; se B, qual gerador Mack conectou
- Prompt canônico e referências
- Quais tokens do `DI-003-<marca>` guiaram a estilização
- O que o usuário escolheu entre as variantes
- Qualquer padrão de prompt que valha reutilizar em tarefas futuras
- Qualquer sinalização de seções desatualizadas do `DI-003-<marca>`

## Erros comuns a evitar

- Pular a leitura do `DI-003-<marca>` no Passo 1. A saída fica fora da marca.
- Deixar o prompt padrão para quadrado porque o aspecto não foi fixado. Declare o aspecto no início E na lista de requisitos.
- Descrever imagens de referência em prosa em vez de passá-las pelo parâmetro de referência do modelo. Desperdiça orçamento de prompt e produz desvio.
- Gerar semelhança sintética de uma pessoa real a partir de uma descrição. Sempre fotos de referência ou nenhuma pessoa.
- Pular a geração de variantes. Uma única saída é difícil de pontuar; três dão ao usuário uma escolha real.
- Escrever direto no caminho final de Entregas sem revisão inline.
- Fazer downgrade silencioso de geração de imagem local → briefing fallback sem nomear a opção intermediária "Mack conecta".
- Assumir um stack de máquina específico em vez da ferramenta configurada no onboarding.
- Esquecer o registro de log de sessão. Execuções futuras deste SOP perdem os rastros.
