---
name: conectar-metricool
description: >-
  Liga a publicação (E9/Pub, SOP-067) e a análise (E10/Ana, SOP-068) automáticas
  do Sistema 1×10 ao Metricool, para UMA marca. Use quando o aluno quiser que o
  Pub agende cross-plataforma e a Ana puxe métricas sozinha, em vez de operar à
  mão. Passo OPCIONAL — oferecido no onboarding (SOP-conduzir-onboarding) ou logo
  antes do primeiro E9. Coleta e valida as três credenciais por marca
  (METRICOOL_API_TOKEN, USER_ID, BLOG_ID), grava o token de forma segura em .env
  fora do versionamento, anota no DI-004-<marca> §06 apenas que está conectado, e
  faz um handshake de leitura de teste. Se o aluno NÃO conectar, E9/E10 caem no
  fallback manual digno (agendador nativo + leitura manual) e o ciclo 1×10 não
  trava. NUNCA cola o token em markdown versionado.
---

# Skill — Conectar Metricool (provisionamento do 1×10)

> **Dono:** Mack (Automações). **Severidade do gap que fecha:** degrada / opcional — tem fallback nativo. **Escopo:** uma marca por execução; credenciais nunca se misturam entre marcas.

O E9 (Pub publica, [[SOP-067-1x10-e9-pub-publicar-metricool]]) e o E10 (Ana analisa, [[SOP-068-1x10-e10-ana-analise-resultados]]) **assumem** que o MCP Metricool está conectado com as credenciais da marca. O pack não embarcava o passo que estabelece esse fio — então, sem esta skill, a automação só roda se o aluno provisionar por conta própria. Esta skill fecha o gap: coleta as credenciais, grava o segredo com segurança, conecta/valida o MCP e confirma no ar. **É opcional.** Sem ela, E9/E10 rodam em modo manual (ver §5).

---

## 0. Quando rodar (e quando NÃO)

**Rode quando:**
- O aluno disse no onboarding que quer publicação/análise automáticas, **ou**
- Está chegando o primeiro E9 e a marca declarou Metricool como agendador no `DI-004-<marca>` §06.

**NÃO rode (caia no fallback §5) quando:**
- O aluno não tem (ou não quer abrir) conta Metricool agora.
- A marca usa outro agendador (Buffer, agendador nativo) — aí E9 segue o caminho daquela ferramenta; esta skill é só para Metricool.
- O aluno não quer lidar com credenciais nesta fase. **Tudo bem — o ciclo 1×10 funciona manual.**

> Pré-requisito: a marca já tem `DI-004-<marca>` criado (onboarding) com as plataformas ativas declaradas no §06. Sem isso, conecte primeiro, mas a anotação de §06 espera o arquivo existir.

---

## 1. Onde o aluno acha cada credencial no Metricool

São **três** valores, **por marca/perfil** (cada marca = um conjunto independente):

| Variável | O que é | Onde achar no Metricool |
|---|---|---|
| `METRICOOL_API_TOKEN` | Segredo de autenticação da conta (vai no header `X-Mc-Auth`). **É o segredo.** | Logado no Metricool → avatar/conta → **Configurações da conta → API / Access Token** (planos com API liberada). Copiar a string longa. **Não compartilhar, não printar.** |
| `METRICOOL_USER_ID` | ID numérico da conta de usuário | Mesma tela de API, normalmente ao lado do token; ou na URL do painel após login. Não é segredo, mas trate junto. |
| `METRICOOL_BLOG_ID` | ID do **perfil/marca** (o "blog" no jargão do Metricool) — é o que muda por marca | Selecione a marca no seletor de perfil do topo → o `blogId` aparece na URL do dashboard daquela marca (`.../blogId=NNNNN`). **Um BLOG_ID por marca conectada.** |

> ⚠️ Se o aluno tem mais de uma marca no mesmo Metricool, o `TOKEN` e o `USER_ID` costumam ser os mesmos da conta, mas o `BLOG_ID` **muda por marca**. Confirme o BLOG_ID com a marca selecionada no topo antes de copiar. BLOG_ID errado = publica/lê na marca errada.
>
> Se a tela de API não aparece, o plano do aluno pode não ter API liberada → **fallback §5** (não trava o ciclo).

---

## 2. Gravar de forma segura (token nunca vai para o markdown)

**Regra de ouro (pensa como o Vex revisaria):** o `METRICOOL_API_TOKEN` é segredo. **Nunca** é colado em `DI-004`, em SOP, em log de sessão, em handoff, nem em qualquer arquivo versionado. O token mora **só** no `.env` local, fora do git.

### 2.1 Criar o `.env` local (fora do versionamento)

Grave as credenciais da marca num `.env` por marca, num diretório **não versionado** (fora desta pasta PKA, ou em caminho coberto por `.gitignore`). Sugestão de caminho local da máquina do aluno (não dentro do repo):

```
~/.wewiki-secrets/<marca>/.env
```

Conteúdo (exemplo — valores reais ficam SÓ aqui):

```dotenv
# Metricool — marca: <marca>  | NÃO versionar | NÃO compartilhar
METRICOOL_API_TOKEN=••••••••••••••••••••   # cole o token real aqui, só aqui
METRICOOL_USER_ID=000000
METRICOOL_BLOG_ID=000000
```

Permissão restrita:

```bash
chmod 600 ~/.wewiki-secrets/<marca>/.env
```

### 2.2 Garantir que NUNCA entra no git

Se por algum motivo o `.env` ficar dentro do repo (não recomendado), o caminho **tem** de estar no `.gitignore`. Confirme antes de qualquer commit:

```bash
# checagem de segurança: nada de .env ou token rastreado
git -C "<raiz-da-pka>" status --porcelain | grep -i '\.env' && echo "PARE: .env apareceu no git" || echo "OK: nenhum .env rastreado"
grep -RniE 'METRICOOL_API_TOKEN=[^•]' "<raiz-da-pka>" --include='*.md' && echo "PARE: token em markdown" || echo "OK: nenhum token em markdown"
```

> Se qualquer checagem disser **PARE**, não comite. Remova o arquivo do índice (`git rm --cached`) e/ou apague o token do markdown antes de seguir.

### 2.3 Anotar no DI-004 (só o estado, nunca o segredo)

No `DI-004-<marca>` §06 (Operacional), registre **apenas que está conectado** — sem valores:

```markdown
- Ferramenta de agendamento: Metricool (conectado via MCP — Mack, AAAA-MM-DD)
- Credenciais Metricool: armazenadas em .env local fora do versionamento (TOKEN mascarado). BLOG_ID por marca registrado no cofre, não aqui.
```

Nada de TOKEN, nada de USER_ID, nada de BLOG_ID em texto versionado. O DI-004 é a "placa" que diz *está ligado* — o fio de verdade está no `.env`.

---

## 3. Conectar e validar o MCP Metricool (handshake)

O MCP é consumido pelas ferramentas `mcp__metricool__*` (mesmas que o Pub usa no E9 e a Ana no E10). O servidor MCP lê as credenciais do ambiente — então o passo é **exportar o `.env` da marca** para a sessão que vai rodar o MCP e fazer **uma chamada de leitura simples** para confirmar o handshake.

### 3.1 Carregar o ambiente da marca

```bash
set -a; source ~/.wewiki-secrets/<marca>/.env; set +a
# o servidor MCP metricool herda TOKEN/USER_ID/BLOG_ID deste ambiente
```

### 3.2 Handshake — chamada de leitura de teste (não escreve nada)

Use uma leitura **read-only**, nunca um agendamento de teste, para validar. Duas opções:

**Opção A — via MCP (preferida, mesma trilha do E10):**
- Rode `mcp__metricool__get_metrics` (lista métricas disponíveis — leitura pura, não toca em posts), **ou**
- `mcp__metricool__get_analytics` com a marca (`blog_id = $METRICOOL_BLOG_ID`) e uma janela curta.
- **Sucesso =** retorna dados/estrutura sem erro de auth. **Falha de auth** aparece como 401 / "unauthorized" → TOKEN errado ou plano sem API.

**Opção B — handshake HTTP cru (diagnóstico independente do MCP):**

```bash
curl -s -o /dev/null -w "%{http_code}\n" \
  "https://app.metricool.com/api/v2/scheduler/posts?userId=$METRICOOL_USER_ID&blogId=$METRICOOL_BLOG_ID&integrationSource=MCP" \
  -H "X-Mc-Auth: $METRICOOL_API_TOKEN" -H "accept: application/json"
# 200 = fio no ar.  401/403 = token/permissão.  404 = BLOG_ID/USER_ID errado.
```

> Esta é uma leitura (GET) — **não cria, não agenda, não deleta nada**. Bate o guard-rail de imutabilidade do E9 com folga: validação de conexão jamais escreve.

### 3.3 Critério de "está no ar"

Conexão OK quando: (1) a chamada de leitura volta 2xx sem erro de auth; (2) o `BLOG_ID` retorna dados da **marca certa** (confirme o nome do perfil); (3) `.env` com `chmod 600` e fora do git. Só então marque conectado no DI-004 §06.

---

## 4. Passagem (handoff) depois de conectar

Conexão estabelecida → o Mack **não** publica nem analisa (isso é Pub/Ana). O Mack só entrega o fio:

- **Pub (E9 / SOP-067):** "Metricool conectado para `<marca>` — credenciais no `.env` da marca; pode publicar via `mcp__metricool__post_schedule_post` lembrando que a data vai em `info.publicationDate` e `autoPublish: true` é default."
- **Ana (E10 / SOP-068):** "Metricool conectado para `<marca>` — pode coletar via `get_instagram_posts` / `get_linkedin_posts` / etc. conforme plataformas ativas do §06; lembre do fuso `Europe/Madrid` nos dados."

---

## 5. FALLBACK — se o aluno NÃO conectar (o ciclo NÃO trava)

Conectar Metricool é **conveniência, não dependência**. Sem ele, o Sistema 1×10 roda inteiro em modo manual, com dignidade:

| Etapa | Com Metricool (automático) | Fallback manual (sem Metricool) |
|---|---|---|
| **E9 — Publicar (Pub)** | `post_schedule_post` agenda cross-plataforma com auto-publish | **Agendador nativo da plataforma** (Meta Business Suite p/ IG-FB, agendador do LinkedIn) ou publicação à mão no app, após o GO de E8. Identificador por tema (link/UTM/keyword) garante atribuição. Ver SOP-067 §"Caminho manual de publicação (Tier 1)". |
| **E10 — Analisar (Ana)** | `get_*_posts` / `get_analytics` puxam métricas sozinhos | **Leitura manual das métricas** no app/insights de cada plataforma, nas janelas 24h/72h/7d, ancorada no KPI do §06. Regra mantida: número que não está numa fonte é "não rastreado" — a Ana nunca estima. |

**Princípio:** Metricool acelera; não habilita. O pipeline E0→E10 fecha o loop sem ele. Quando a marca evoluir, rode esta skill e migre para o caminho automatizado sem mexer no resto do pipeline (Tier 1 → Tier 2).

---

## 6. Segurança (checklist do Vex)

- [ ] Token mora **só** no `.env` local; `chmod 600`.
- [ ] `.env` **fora** do versionamento (ou no `.gitignore`); checagens da §2.2 passaram ("OK").
- [ ] DI-004 §06 registra **apenas** "conectado" — zero TOKEN/USER_ID/BLOG_ID em markdown.
- [ ] Token **mascarado** em todo eco, log e handoff (`••••`). Nunca em log de sessão.
- [ ] Validação foi **read-only** — nada criado/agendado/deletado durante o handshake.
- [ ] Credenciais **não misturadas** entre marcas (BLOG_ID por marca conferido).
- [ ] Se a tela de API não existe (plano sem API) → fallback §5, sem destravar nada à força.

---

## 7. Cross-references

- [[SOP-067-1x10-e9-pub-publicar-metricool]] — E9 / Pub: consome este fio para agendar (e tem o caminho manual de fallback de publicação).
- [[SOP-068-1x10-e10-ana-analise-resultados]] — E10 / Ana: consome este fio para coletar métricas (e roda leitura manual no fallback).
- [[SOP-conduzir-onboarding]] — oferece este passo como **opcional**; se o aluno recusar, o onboarding segue e E9/E10 caem no modo manual.
- [[DI-004-<marca>]] §06 (Operacional) — onde se anota *que está conectado* (nunca o segredo) e de onde vêm plataformas ativas/KPI/fuso.
- [[FT-004-sistema-1x10]] — pipeline E0→E10 que esta skill provisiona parcialmente.
