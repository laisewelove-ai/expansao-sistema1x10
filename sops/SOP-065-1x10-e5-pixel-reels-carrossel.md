---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-E5 — Gerar Reels e Carrossel (Pixel)"
dono: pixel
acionado_por: "E5 concluído (Cop) — hooks.md com seção Reels preenchida e/ou carrosseis.md com slides definidos"
reutilizavel: true
referencias: [FT-004-sistema-1x10, SOP-062-1x10-e3-rex-hooks-titulo, SOP-063-1x10-e3-pixel-thumbnail, SOP-064-1x10-e5-cop-criar-copy]
tags: [pixel, reels, carrossel, capa, slides, sistema-1x10]
---

# SOP-065 — 1x10-E5 · Gerar Reels e Carrossel (Pixel)

> **Cópia generalizada para o curso We Agency.** O Pixel gera capas de Reels e slides de Carrossel para a marca do aluno (`<marca>`) a partir dos textos do Cop, aplicando o `DI-003-<marca>`. A mecânica de geração + composição no designer + depósito é universal; templates, slots e paleta vêm do design system da marca. `<marca>` é o slug resolvido no brief do Larry em runtime.
>
> ⚠️ **Dependência de infraestrutura (Tier 2):** os comandos abaixo (designers locais + storage) são o **molde** do stack completo. Para o aluno, o **caminho default embarcado** é mais simples e roda 100% local, custo zero:
> - **Fotos/fundos por slide** → skill `gerar-imagem` (`codex exec` via OAuth Codex/ChatGPT do aluno; ver [[SOP-017-gerar-imagem-estilizada]] Caminho A).
> - **Render dos slides do carrossel** (Parte B) → skill `render-carrossel`: transforma o `carrosseis.md` + `DI-003-<marca>` em PNGs 1080×1350 via Puppeteer local (`node render.mjs`). Sem Node/Puppeteer ou sem `codex`, o Pixel cai no caminho manual (Canva) — o ciclo não trava.

---

# PARTE A — Capas de Reels

> 🚦 **Gate (pular se Branch B / Instagram off):** Reels é formato de Instagram. Esta Parte A só roda se a marca tem Instagram com vídeo curto ativo (Branch B no `DI-004-<marca>`). Marca sem Instagram (ex.: B2B só-LinkedIn, ou marca só-YouTube) **pula a Parte A inteira** — não há capa de Reels a gerar.

## A.1 Propósito
Produzir 3 capas verticais (R1, R2, R3) em 1080×1920 (9:16) a partir da seção `## Reels` do `hooks.md`, compondo no reels designer e depositando no storage.

## A.2 Pré-requisito
O `hooks.md` deve ter a seção `## Reels` com 3 blocos, cada um com `**l1**`, `**l2**`, `**l3**` (SOP-062). Sem isso, fallback do título.

```markdown
## Reels
**Reel 1:**
**l1:** [texto]
**l2:** [TEXTO]
**l3:** [texto]
(Reel 2 e Reel 3 idem)
```

## A.3 Executar o gerador
```bash
# molde
node <script-gerador-reels> --tema <tema-id>
```
O gerador: lê tema/marca; infere template a partir do `DI-003-<marca>`; gera 3 fundos verticais em paralelo; salva fundos limpos permanentes; compõe cada capa no reels designer; salva PNGs; faz upload; atualiza `derivados[r1/r2/r3].slides`. O `.content` (roteiro do reel) é preservado intacto.

Alternativos: `--sem-fundo`, `--reel R2`, `--dry-run`.

## A.4 Estrutura
```
Entregas/Sistema1x10/<marca>/<tema>/reels/
├── fundos/fundo-r1.png … fundo-r3.png   ← limpos, permanentes
└── reels-1-capa.png … reels-3-capa.png  ← 1080×1920
```
**Idempotência:** fundo existente não é regenerado.

## A.5 Notificar o aprovador (OBRIGATÓRIO)
Notificar o fundador com o link do reels designer para revisar/ajustar antes de aprovar (gate E8). Canal configurado no onboarding.

---

# PARTE B — Slides de Carrossel

> 🚦 **Gate (rodar só nas plataformas que usam carrossel):** carrossel é suportado por Instagram e LinkedIn (e similares). Esta Parte B só roda se ao menos uma plataforma ativa da marca usa carrossel, conforme o `DI-004-<marca>`. A proporção/specs do slide seguem o componente carrossel do `DI-003-<marca>` para a plataforma de destino (ex.: 4:5 no Instagram). Se nenhuma plataforma da marca usa carrossel, **pular a Parte B**.

## B.1 Propósito
Produzir os slides de C1, C2, C3 (4:5, 1080×1350) a partir do `carrosseis.md`, gerar fotos por slide, compor no carousel designer e depositar como array de URLs.

## B.2 Pré-requisito
O `carrosseis.md` deve ter ao menos `## CARROSSEL 1` com `**Slides:**` (produzido pelo Cop em SOP-064). Sem isso, fallback de 4 slides.

**Mapeamento da capa (`cover-photo`):** `prefix`→`l1`, `script`→`l2`, `suffix`→`l3`. O `kicker` vem da linha `**Kicker:**`.

**Tipos de slide:** `(capa)` → template `cover-photo` (campos prefix/script/suffix); `(corpo VN)` → template `body-content` (campos headline/subhead).

## B.3 Executar o gerador
```bash
# molde
node <script-gerador-carrossel> --tema <tema-id>
```
O gerador: lê tema/marca; parseia os slides; gera **uma foto por slide com slot de imagem** em paralelo; salva fotos limpas; compõe cada slide no carousel designer; salva PNGs; faz upload; atualiza `derivados[c1/c2/c3].slides` como **array de URLs ordenadas**.

Alternativos: `--sem-fundo`, `--carrossel C2`, `--dry-run`.

## B.4 Estrutura
```
Entregas/Sistema1x10/<marca>/<tema>/carrosseis/
├── fundos/foto-c1-s01.png …   ← 1 foto por slide com slot
└── renders/carrossel-c1-s01.png …  ← slides compostos
```
**Idempotência:** foto existente não é regenerada.

## B.5 Notificar o aprovador (OBRIGATÓRIO)
Link do carousel designer ao fundador para revisar/ajustar antes de aprovar (E8).

---

# PARTE C — Curadoria de imagem (parametrizável por marca)

> No template-fonte (WLC), a fonte de fundos era um banco de fotos real da fundadora. **Para o aluno, isto é configurável no onboarding:** a marca declara se usa (a) banco de fotos próprio, (b) geração por modelo de imagem, ou (c) mistura. Regras de curadoria genéricas:

- **Casar a foto com o conteúdo do slide** (a imagem reforça o que o texto diz).
- **Sem repetição** dentro de um carrossel nem entre os 3 carrosseis do tema.
- **Avaliar visualmente antes de escolher** (não às cegas pelo nome do arquivo).
- **Contraste:** quando texto claro cai sobre área clara, aplicar escurecimento (`darken`) por-slide no JSON de variants — é ajuste de composição, **não** mudança no design system (quem ajusta o `DI-003-<marca>` é a Iris; o Pixel só consome).
- **Banco próprio é read-only:** copiar (nunca mover/renomear) os originais para a pasta de fundos do projeto.
- Seguir a direção de imagem do `DI-003-<marca>` na curadoria.

---

# PARTE D — E5.5: Coleta de assets do tema (solicitar ao aluno)

> 🚦 **Gate de origem do asset (decide o caminho desta Parte D):** o `DI-004-<marca>` declara, por marca, como o visual nasce — **fotografado** (a marca registra cenas reais: fotógrafo, arquiteto, gastronomia, evento) ou **gerado** (Pixel produz o visual via modelo de imagem). O eixo é único e inegociável: **toda peça visual precisa de um asset REAL antes do E7** — seja entregue pelo aluno (fotografado) ou produzido pelo Pixel (gerado). Nenhuma peça foto-dependente avança com placeholder.
>
> ⚠️ **Por que esta Parte existe.** As Partes A–C só *listam* as fotos que o tema precisa (F1..Fn). Sem uma etapa onde o asset real ENTRA na peça, carrossel/caderno/thumbnail saem com placeholder cinza. Para uma marca foto-dependente, o conteúdo É a foto — sem ela o ciclo é casca. A Parte D fecha esse buraco.

## D.1 Propósito
Garantir que cada peça visual do tema tenha um asset real ligado a ela **antes do E7**, consolidando a lista de fotos necessárias, solicitando-as ao aluno (ou gerando-as) e mapeando cada asset ao derivado que o consome.

## D.2 Caminho 1 — Marca FOTOGRAFADA (aluno entrega)

### D.2.1 Pixel consolida a lista
A partir das Partes A–C, o Pixel monta a **lista única de fotos necessárias (F1..Fn)**. Cada item traz:

| Campo | Conteúdo |
|---|---|
| `Fn` | identificador do asset (F1, F2…) |
| Descrição da cena | o que precisa aparecer na foto |
| Hora / luz | quando capturar (ex.: golden hour, luz dura, estúdio) |
| Onde é usado | mapa de consumo — qual slide/reel/caderno/thumbnail consome este asset (ex.: `F3 → carrossel C1 slide 02 + caderno seção 3`) |

### D.2.2 Larry apresenta a lista e solicita ao aluno
O **Larry** (não o Pixel) apresenta a lista ao aluno e pede as fotos: *"Estas são as N fotos que este tema precisa — descrição, hora/luz e onde cada uma entra. Me envie estes arquivos ou aponte do seu acervo."* O Pixel produz a lista; o handoff humano é do Larry.

### D.2.3 Aluno deposita os arquivos
O aluno deposita os arquivos com os nomes `F1..Fn` em:
```
Entregas/Sistema1x10/<marca>/<tema>/fotos/
├── F1.jpg
├── F2.jpg
└── …
```

### D.2.4 Ligar cada foto ao derivado (mapa foto→peça)
Cada `Fn` fica **explicitamente ligado ao derivado que o consome** (o mesmo mapa de D.2.1). Esse mapa é o que permite as Partes A–C recompor a peça com a imagem real no lugar do slot/placeholder. Uma foto pode alimentar mais de um derivado.

## D.3 Caminho 2 — Marca GERADA (Pixel produz)
Marcas que **geram** o visual (via IA/Pixel) em vez de fotografar **pulam a entrega manual** do aluno — a coleta de assets vira **geração de assets**: o Pixel produz cada `Fn` pelo gerador (Partes A.3/B.3) e o asset gerado é o asset real para fins do gate. O mapa asset→peça (D.2.4) continua valendo. O eixo não muda: o asset existe e está ligado à peça antes do E7.

## D.4 GATE — asset real antes do E7 (OBRIGATÓRIO)
**Peças foto-dependentes NÃO avançam para E7/E8 sem o asset real.** Verificação:

1. Para cada derivado visual do tema, confirmar que existe um asset real ligado (fotografado e depositado em `fotos/`, ou gerado pelo Pixel).
2. Se faltar asset, a peça **não publica casca silenciosamente** — sinalizar explicitamente no flow: **`placeholder, pendente de foto real`** no derivado afetado, e bloquear o avanço dele para E7/E8.
3. O ciclo só destrava a peça quando o asset real entra e é religado.

> **Anti-padrão crítico:** carrossel/caderno/thumbnail chegando ao E7/E8 com slot cinza sem sinalização. Placeholder pendente é estado **visível e bloqueante**, nunca um silêncio que vira publicação de casca.

---

# Revisar e depositar (designer local, 1 clique)

> A revisão manual é **opcional**: se a geração automática ficou boa, a versão já está no flow.

## Mecânica
1. Subir o servidor de designers (molde — caminho concreto vem da instalação). Abre os 3 designers (thumbnail / reels / carrossel) + o endpoint de depósito.
2. Abrir o designer com `?tema=<tema-id>` na URL — carrega as variações geradas.
3. Ajustar (foto, textos, posição, máscara) e depositar com 1 clique. O depósito captura o frame ativo, faz upload e atualiza só a posição capturada no flow.

## Regra obrigatória — fundos limpos
Ao trocar fundo, usar sempre fundos limpos (sem texto) das pastas `reels/fundos/` ou `carrosseis/fundos/`. **Nunca** usar um reel/carrossel já gerado como fundo — causa texto fantasma (ghost).

# Caminho manual (Tier 1 — sem infra de geração visual)

> Para o aluno **sem o stack do Tier 2** (geradores + designers locais + storage), o `carrosseis.md`/`hooks.md` do Cop ainda vira post — só que à mão. Curto e prático:

1. **Abra o `carrosseis.md`** (saída do Cop, SOP-064): cada slide já tem `prefix`/`script`/`suffix` (capa) ou `headline`/`subhead` (corpo).
2. **Monte os slides numa ferramenta visual à escolha** (Canva é o caminho mais direto; serve qualquer editor — Figma, Keynote, PowerPoint, Apple Pages):
   - Crie um documento **1080×1350 (4:5)** para carrossel · **1080×1920 (9:16)** para capa de Reel.
   - Aplique as cores e fontes do `DI-003-<marca>` (paleta §2, tipografia §3). Se a marca usou um ponto de partida do onboarding, use-o.
   - Um slide por bloco do `carrosseis.md`. Copie o texto exato — não reescreva (a copy já passou pelo gate).
   - Foto por slide: banco próprio da marca ou banco gratuito (Unsplash/Pexels), seguindo a direção de imagem do `DI-003-<marca>` §6. Sem repetir foto dentro do carrossel.
3. **Exporte** cada slide como PNG/JPG e salve em `Entregas/Sistema1x10/<marca>/<tema>/carrosseis/renders/` (mesma pasta do Tier 2 — mantém o flow consistente).
4. **Registre no flow** o caminho dos arquivos exportados como os slides do derivado (Tier 1 usa a própria pasta como flow).
5. Notifique o aprovador (gate E8) com o link/arquivos para revisão.

> Publicar esses arquivos à mão no app da plataforma: ver SOP-067 → "Caminho manual de publicação (Tier 1)".

## Anti-padrões
- Usar visual final como fundo (ghost).
- Rerodar o gerador inteiro só para mudar uma foto (use o depósito 1-clique).
- Editar o campo no flow/storage à mão.
- Esquecer o servidor de designers desligado (o botão de depósito falha).

## Depósito na dash (opcional · Tier 2)

Se a marca usa a dash visual (Flow, Tier 2), deposite os `slides[]` (array de URLs ordenadas) nos derivados visuais do tema já existentes no array `derivados[]` (os criados pelo Cop em E5), seguindo o [[SOP-depositar-na-dash]] (e **bumpar `WEWIKI_1X10_SEED_VERSION`**). Opcional: os PNGs em `Entregas/Sistema1x10/<marca>/<tema>/carrosseis/renders/` são o espelho — o aluno Tier 1 (só-markdown) opera sem a dash.

## Referências

- [[FT-004-sistema-1x10]]
- **Etapa E3/Rex** — como o Rex estrutura os textos l1/l2/l3 (SOP-062 no pacote, renumerado na instalação)
- **Etapa E3/Pixel** — pipeline análogo de thumbnails + mesma mecânica de depósito 1-clique (SOP-063 no pacote, renumerado na instalação)
- **Etapa E5/Cop** — onde o Cop produz o carrosseis.md (SOP-064 no pacote, renumerado na instalação)
- [[DI-003-<marca>]] — design system: templates, paleta, direção de imagem, identidade da capa
