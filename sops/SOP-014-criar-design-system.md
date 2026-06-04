---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "Criar ou Atualizar o Design System"
dono: iris
acionado_por: "configura meu design system, vamos fixar minha marca, primeira solicitação criativa quando o DI-003 da marca está vazio"
reutilizavel: true
referencias: [DI-001-convencoes-de-nomeacao, SOP-015-auditar-conformidade-design-system, DI-003-base]
tags: [iris, design-system, identidade-visual, sistema-1x10]
---

# SOP: Criar ou Atualizar o Design System

> **Cópia generalizada para o curso We Agency.** Procedimento que a Iris usa para preencher o `DI-003-<marca>` do aluno (a partir do template embarcado `guidelines/DI-003-base.md`). `<marca>` é o slug resolvido no brief do Larry em runtime. Onde o template-fonte tinha marcas fixas (DI-003-wlc/wlb/wlh), aqui é sempre o `DI-003-<marca>` do aluno.

- **Status:** Ativo.
- **Dono padrão:** Iris
- **Reutilizável por qualquer agente.** Esta é uma habilidade, não uma posse 1:1. Qualquer especialista pode executar este procedimento quando o usuário pedir para configurar ou expandir sua identidade visual. Na prática, Iris o executa.
- **Acionado por:** "configura meu design system", "vamos fixar minha marca", "quais cores / fontes / espaçamentos devo usar", "quero adicionar um novo acento / papel tipográfico / token", primeira solicitação criativa quando o `DI-003-<marca>` está vazio.
- **Referências:** o `DI-003-<marca>` da marca do aluno (o artefato que este SOP popula), [[DI-001-convencoes-de-nomeacao]], [[SOP-015-auditar-conformidade-design-system]] (a habilidade de auditoria complementar).

## Propósito

Conduzir o usuário pelo preenchimento do `DI-003-<marca>` em uma única sessão guiada: identidade, paleta de cores, tipografia, escala de espaçamento, estilo de imagens, amostras de voz. O resultado é um arquivo DI-003 preenchido que Charta, Pixel e qualquer agente criativo lerá a cada tarefa.

O procedimento é orientado por decisões, não prescritivo. O usuário escolhe; este SOP faz as perguntas certas na ordem certa.

## ⚠️ Iniciante sem identidade visual (caminho com DEFAULTS)

> No onboarding We Agency o aluno-alvo é frequentemente **solo e sem identidade visual fechada**. Quando, no Bloco G da entrevista, o aluno responde "não tenho marca visual ainda / a Iris cria do zero", **não deixe a sessão travar numa folha em branco**. Ofereça os **pontos de partida opcionais** do template (`guidelines/DI-003-base.md` → seção "Pontos de partida (opcional — troque depois)"): 2–3 paletas-semente e 2–3 pares tipográficos seguros.
>
> Regra de ferro: esses defaults são **sugestão substituível**, NUNCA imposição. A Iris apresenta como "quer partir de uma destas e ajustar, ou montar do zero?". Se o aluno escolhe uma semente, registre no DI-003 com a nota "ponto de partida do onboarding — revisar depois". A marca continua sendo do aluno; o default só evita a paralisia da página em branco.

## O que este SOP não faz

- Não escolhe valores unilateralmente. Cada valor vem do usuário — exceto os **pontos de partida opcionais** acima, que o usuário pode adotar ou recusar explicitamente.
- Não produz entregas visuais (slides, imagens, infografias).
- Não audita entregas existentes contra o DI-003. Isso é [[SOP-015-auditar-conformidade-design-system]].

## Quando executar este SOP

- **Portão da primeira solicitação criativa.** Quando o usuário pede qualquer trabalho criativo (slide, imagem, infografia, thumbnail, PDF) e o `DI-003-<marca>` está vazio (ou vazio para a seção que o trabalho precisa), este SOP é executado primeiro.
- **Evolução de schema.** Quando o usuário quer adicionar ou alterar um token, este SOP é executado direcionado à seção afetada.
- **Configuração voluntária.** O usuário pede explicitamente para fixar o design system antes de qualquer trabalho criativo.

Se o usuário escolher explicitamente pular a configuração do DI-003 ("vamos só montar algo rápido por enquanto"), o trabalho criativo prossegue no modo "fallback sem estilo" sinalizado. A entrega carrega uma nota "DI-003 não preenchido".

## Entradas

- **O contexto da marca.** Para o que está sendo projetado: um negócio local, um SaaS, uma ONG, um infoproduto, uma marca de curso, um projeto paralelo.
- **Referências visuais existentes (opcional).** Sites, decks, paletas, moodboards que o usuário já gosta.
- **Restrições (opcional).** Logotipo existente, uma cor de produto já estabelecida, uma marca parceira.

## Procedimento passo a passo

### Passo 1 — Abrir ou criar o DI-003

Caminho: `Wiki equipe/Diretrizes/DI-003-<marca>.md`, derivado do template `guidelines/DI-003-base.md` desta expansão.

Leia-o com o usuário. Confirme quais seções ainda estão vazias versus já preenchidas. A sessão foca nas seções vazias (ou a serem alteradas).

### Passo 2 — Seção: Identidade

Perguntas:

1. **Nome da marca.** "Qual é o nome canônico? Capitalização, espaçamento e pontuação fixados a partir de agora?"
2. **Descritores de voz/tom.** "Escolha de três a cinco adjetivos que descrevam como esta marca soa quando fala. Direta? Calorosa? Brincalhona? Técnica? Contida? Busque combinações que não sejam genéricas — 'profissional' e 'inovador' não servem. 'Calmo mas direto' serve."
3. **Público.** "Uma frase sobre para quem você está falando. Não um dado demográfico — uma *pessoa*."

Escreva as respostas literalmente no DI-003 §Identidade, substituindo os marcadores.

### Passo 3 — Seção: Paleta de cores

Perguntas:

1. **Primária.** "Sua cor assinatura. Aquela que um observador deve associar a esta marca de relance. Valor hex? Se não tiver, nomeie duas ou três opções e escolha."
2. **Secundária.** "A cor de suporte. Usada para fundos, superfícies, CTAs secundários. Geralmente um neutro que complementa a primária."
3. **Acento.** "A cor de pontuação. Usada com parcimônia — o momento de destaque de qualquer composição."
4. **Neutros.** "A tela, o texto, as bordas. Uma rampa de cinza quente ou frio. De cinco a sete passos do claro ao escuro."
5. **Status (opcional).** "Você precisa de cores para sucesso, aviso, erro, info? Se suas entregas são majoritariamente editoriais, provavelmente não. Se forem orientadas a produto (UI, dashboards), sim."

Para cada cor: valor hex + comentário de intenção em uma linha. Escreva no DI-003 §Paleta de cores.

Se o usuário estiver travado, ofereça as **paletas-semente** do template (`guidelines/DI-003-base.md`) como ponto de partida substituível — nunca uma paleta aberta de possibilidades.

### Passo 4 — Seção: Tipografia

Perguntas:

1. **Fonte de título.** "Face de display para títulos e cabeçalhos. Serif (caráter editorial), sans pesada (impacto moderno) ou script de display (ornamento)? Alguma família específica em mente?"
2. **Fonte de corpo.** "Face de trabalho para o corpo do texto. Quase sempre uma sans limpa (Inter, Geist, Source Sans, system-ui) pela legibilidade. Escolha uma e fixe."
3. **Fonte mono (opcional).** "Código, numéricos, dados tabulares. Pule se a marca nunca exibe código ou dados tabulares."

Para cada fonte: nome da família, pesos usados, descrição de papel em uma linha. Escreva no DI-003 §Tipografia. Se o usuário estiver travado, ofereça os **pares tipográficos** do template como ponto de partida substituível.

### Passo 5 — Seção: Escala de espaçamento

Perguntas:

1. **Unidade base.** "4px ou 8px. 4px dá controle mais fino; 8px é mais opinativo e mais difícil de desviar."
2. **Tokens.** "Seis tokens — `xs`, `sm`, `md`, `lg`, `xl`, `2xl` — mapeados para múltiplos da unidade base. Escala padrão: 4, 8, 16, 24, 32, 48 (base 4px) ou 8, 16, 24, 32, 48, 64 (base 8px)."

Escreva no DI-003 §Escala de espaçamento.

### Passo 6 — Seção: Estilo de imagens

Perguntas:

1. **Estilo fotográfico.** "Editorial, espontâneo, estúdio, lifestyle ou sem fotografia. Se sim, linke uma imagem de exemplo que você ama."
2. **Estilo de ilustração.** "Linha, pintado, flat, 3D, misto ou nenhum. Linke um exemplo."
3. **Estilo de ícones.** "Linha, preenchido, dois tons, desenhado à mão ou nenhum. A maioria das marcas escolhe uma família de ícones (Lucide, Phosphor, Heroicons, Tabler) e fixa."

Escreva no DI-003 §Estilo de imagens. Esta seção orienta diretamente a construção de prompts de Pixel.

### Passo 7 — Seção: Amostras de voz

Peça ao usuário que escreva três frases curtas de exemplo na voz pretendida da marca. Legendas, títulos ou one-liners. Concretos, não abstratos.

Se o usuário estiver travado, ofereça este prompt: "Escreva a primeira frase de um e-mail para seu cliente ideal. Agora escreva um label de botão. Agora escreva um tagline de produto em uma linha."

Escreva as três literalmente no DI-003 §Amostras de voz.

### Passo 8 — Confirmar e fixar

Releia as seções preenchidas para o usuário. Confirme:

- Cada valor tem um comentário de intenção.
- Nenhuma seção foi preenchida com "padrões razoáveis" que o usuário não escolheu de fato (exceto pontos de partida que o usuário **explicitamente** adotou, marcados como "revisar depois").
- Seções que o usuário escolheu explicitamente pular estão claramente marcadas como vazias.

Salve o arquivo.

### Passo 9 — Anunciar impacto downstream

Informe ao usuário (e a Larry):

- Charta e Pixel agora leem o DI-003 em cada tarefa.
- Qualquer entrega em andamento que rodou em modo fallback está sinalizada para re-renderização contra o novo DI-003.
- Entregas antigas são re-renderizadas na próxima vez que forem tocadas, não reconstruídas em massa agora.
- Se uma solicitação criativa chegar e uma seção ainda estiver vazia, o agente sinaliza de volta e Iris estende o DI-003 em uma sessão de acompanhamento.

### Passo 10 — Registro de log de sessão

Escreva o log de sessão (`Wiki equipe/logs-de-sessao/AAAA/MM/...`) com tipo `end-of-session`. Capture:

- Quais seções foram preenchidas
- As escolhas específicas do usuário e o raciocínio
- Se algum **ponto de partida** foi adotado (marcado como "revisar depois")
- Seções explicitamente deixadas vazias por ora
- Quaisquer entregas em andamento que precisam de re-renderização

## Erros comuns a evitar

- Pré-preencher o DI-003 com "padrões razoáveis" silenciosos que o usuário nunca escolheu. (Pontos de partida são oferecidos e aceitos explicitamente — nunca aplicados em silêncio.)
- Deixar uma seção parcialmente preenchida sem sinalizar. Um DI-003 parcial é mais perigoso do que um vazio.
- Pular o comentário de intenção. Quando os valores evoluem, a intenção é a âncora.
- Deixar o usuário escolher adjetivos genéricos para voz/tom. Exija especificidade.
- Editar o DI-003 sem um registro de log de sessão.
- Deixar Charta ou Pixel trabalhar às cegas porque "faremos o DI-003 depois".

## Referências

- [[DI-003-<marca>]] — o artefato que este SOP popula (template-fonte: `guidelines/DI-003-base.md`)
- [[SOP-015-auditar-conformidade-design-system]] — habilidade de auditoria complementar
- [[DI-001-convencoes-de-nomeacao]]
</content>
</invoke>
