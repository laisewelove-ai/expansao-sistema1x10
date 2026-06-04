---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-E9 — Publicar Cross-Plataforma via Metricool API (Pub)"
dono: pub
acionado_por: "orquestrador da marca emite GO explícito (gate E8) para publicar ou agendar post em rede social"
reutilizavel: true
referencias: [FT-004-sistema-1x10, SOP-068-1x10-e10-ana-analise-resultados]
tags: [pub, e9, publicacao, metricool, agendamento, sistema-1x10]
---

# SOP-067 — 1x10-E9 · Publicar Cross-Plataforma via Metricool API (Pub)

> **Cópia generalizada para o curso We Agency.** O Pub publica/agenda as peças aprovadas (E8) da marca do aluno (`<marca>`) via Metricool API. As plataformas ativas, o fuso e as credenciais vêm do `DI-004-<marca>` e da config do onboarding. A **mecânica da API** abaixo foi **validada ponta a ponta em 2026-06-04** (IG real, via ferramenta MCP `metricool`) — as armadilhas anotadas são evidência de que o procedimento funciona; só os valores de marca de exemplo foram substituídos por `<marca>`. `<marca>` é o slug resolvido no brief do Larry em runtime.

## Propósito

Publicar ou agendar as peças aprovadas (E8) **pelo canal de publicação configurado no onboarding** (`DI-004-<marca>` §06, campo "Ferramenta de agendamento"). O canal não é único nem fixo — é o que a marca declarou:

- **Metricool** (cross-plataforma: Instagram, LinkedIn, X/Twitter, TikTok, Facebook, YouTube) — caminho validado ponta a ponta, detalhado abaixo.
- **Agendador nativo da plataforma** (ex.: o próprio agendador do LinkedIn, ou Meta Business Suite para Instagram/Facebook) — quando a marca não usa Metricool.
- **Buffer** ou outro agendador equivalente.

> **O bloco Metricool abaixo é UM caminho — o validado (2026-06-04) — não o único.** Se o `DI-004-<marca>` §06 declara outro agendador, o Pub usa esse, mantendo os mesmos guard-rails (GO explícito de E8, imutabilidade do agendado, plataformas por formato, fuso da marca). A mecânica de API muda; os princípios não.

## Quem opera

Pub. Acionado pelo orquestrador da marca após **GO explícito** (gate E8).

## Credenciais por marca

Cada marca tem credenciais independentes (keychain / cofre configurado no onboarding):
- `METRICOOL_API_TOKEN`, `METRICOOL_USER_ID`, `METRICOOL_BLOG_ID`.

Nunca misturar credenciais entre marcas.

## Inputs necessários

- GO explícito do orquestrador (E8).
- Mídia final com URL pública.
- Caption/texto final completo.
- Data/hora de publicação no fuso da marca (`DI-004-<marca>`).
- Plataformas de destino (conforme plataformas ativas da marca).

## 🚨 Guard-rail INEGOCIÁVEL — posts agendados são IMUTÁVEIS sem re-aprovação

Uma vez agendado com GO explícito, **nenhum agente modifica, deleta, reagenda ou substitui** o post sem: (1) re-confirmação explícita por escrito do orquestrador referenciando o `metricoolPostId`; (2) razão registrada em handoff; (3) log da alteração com timestamp, agente e diff.

Se um agente identifica que a versão agendada está obsoleta/errada: **não mexe** — abre handoff de bloqueio e aguarda decisão. Publicar errado é menos grave que publicar sem aprovação. Sempre escalar.

## 🔒 Auto-publish SEMPRE ativo (default não-negociável)

Toda publicação Metricool sai com auto-publish ON. Sem auto-publish, o Metricool só gera notificação para o operador publicar manualmente — quebra a automação do 1×10. Se o briefing não mencionar, o Pub **assume ON**. Só desliga com justificativa escrita do orquestrador.

## 🔒 Plataformas por formato (parametrizado pela marca)

> No template-fonte cada marca tinha um mapa fixo (ex.: "carrossel = IG apenas", "reel = IG + TikTok"). **Para o aluno, esse mapa é definido no onboarding** (`DI-004-<marca>`, plataformas ativas por formato). Regras genéricas:

- O Pub publica nas plataformas que o `DI-004-<marca>` declara para aquele formato.
- Se o handoff listar plataformas diferentes do declarado, o Pub **rejeita** e devolve pedindo justificativa do gate E8.
- TikTok (e outras redes) **não** entram automaticamente ao criar o post — adicionar conforme o mapa da marca.
- Validação pós-agendamento: conferir que cada row do calendário tem os ícones das plataformas certas.

## 🚫 Gate de Stories — publicação MANUAL, a Pub NÃO agenda

> **Alinhado ao [[FT-004-sistema-1x10]] (Branch A / exceção de publicação E9).** Stories é o ÚNICO derivado que a Pub **não** agenda no Metricool (nem em Buffer / agendador nativo).

- **Stories (se Instagram ativo) é publicação MANUAL pela pessoa da marca** — sequências interativas (enquete/quiz/caixa de perguntas) que ela sobe na hora, direto no app do Instagram. A **Pub NÃO agenda Stories no Metricool**.
- No E9, a Pub agenda **apenas carrosséis (Branch A) + reels + YouTube (Branch B, pós-gravação)**. Stories fica de fora do agendador.
- Os 3 scripts de stories produzidos em E3/E5, após o gate E8, ficam **prontos para a pessoa da marca postar à mão** — não entram no payload do Metricool.
- ⚠️ **Armadilha de pipeline:** se um artefato de Stories chegar ao handoff de agendamento, a Pub **rejeita** e devolve com a nota "Stories é manual — não vai ao agendador". Nunca montar `providers`/payload Metricool com mídia de Stories.
- Se a marca **não tem Instagram ativo**, não há Stories a considerar — pular este gate.

## ✅ Caminho Metricool — procedimento validado via ferramenta MCP `metricool` (2026-06-04)

> **Use esta seção apenas se a marca declarou Metricool como agendador no onboarding** (`DI-004-<marca>` §06). Para outro canal (agendador nativo / Buffer), pule este bloco e siga a doc da ferramenta da marca, mantendo os guard-rails.
>
> Validado ponta a ponta em IG real. Use este caminho ao operar pela ferramenta MCP `mcp__metricool__*` (o caso da automação do 1×10 e dos alunos). O bloco "Passos" descreve a chamada HTTP crua equivalente.

**Três armadilhas do MCP — decoradas na marra:**

1. **O parâmetro `date` da ferramenta `post_schedule_post` é IGNORADO.** A data REAL vai **dentro do `info`** como `publicationDate: {dateTime, timezone}`. Sem isso → erro genérico `"Failed to schedule the post"`. Foi o bug que travou 6 tentativas.
2. **`update_schedule_post` NÃO edita — DUPLICA.** Cria um post novo e deixa o original. Para mudar algo, delete e recrie (respeitando o guard-rail).
3. **O MCP não tem ferramenta de DELETE.** Cancelamento real só via chamada HTTP direta (passo de cancelar).

**Imagem precisa de URL pública.** Caminho local-first (Tier 1, sem storage próprio):
```bash
curl -F "reqtype=fileupload" -F "fileToUpload=@slide-01.jpg" https://catbox.moe/user/api.php
# retorna: https://files.catbox.moe/xxxxxx.jpg → usar no media[]
```
> Tier 2 (com storage próprio configurado no onboarding) pode usar o bucket público da marca. **catbox é o default validado para o aluno sem infra.**

**Payload mínimo que FUNCIONA (`info` de `post_schedule_post`):**
```json
{
  "text": "<caption completa>",
  "publicationDate": {"dateTime": "AAAA-MM-DDTHH:MM:SS", "timezone": "<fuso da marca, DI-004>"},
  "providers": [{"network": "instagram"}],
  "media": ["https://files.catbox.moe/xxxx.jpg"],
  "mediaAltText": [null],
  "autoPublish": true,
  "draft": false,
  "instagramData": {"type": "POST", "showReelOnFeed": true}
}
```
- `autoPublish: true` = publica sozinho (default). `false` = só lembrete — **usar apenas para teste**.
- Sucesso = resposta traz `data.id` (o `metricoolPostId`). Sem `data.id` = falha.

**Cancelar / deletar (única via confiável — o MCP não tem delete):**
```bash
TOKEN=$(<ler METRICOOL_API_TOKEN do cofre da marca>)
UID_M=$(<ler METRICOOL_USER_ID do cofre da marca>)
curl -s -X DELETE \
  "https://app.metricool.com/api/v2/scheduler/posts/<metricoolPostId>?blogId=<BLOG_ID>&userId=$UID_M&integrationSource=MCP" \
  -H "X-Mc-Auth: $TOKEN" -H "accept: application/json"
# sucesso: HTTP 200 + {"data":true}
```
> ⚠️ Deletar post agendado obedece ao guard-rail de re-aprovação. Em teste/QA é livre; em produção exige re-confirmação do orquestrador.

**Verificação pós-agendamento:** `get_scheduled_posts(...)` e confirmar o `metricoolPostId` + `publicationDate` certos, sem cópias indesejadas (armadilha 2).

---

## Passos (chamada HTTP crua — equivalente ao bloco MCP acima)

1. **Confirme GO explícito (E8).** Sem GO, Pub para e abre handoff de bloqueio.
2. **Carregue credenciais da marca correta** do cofre. Confirme TOKEN/USER_ID/BLOG_ID antes de montar o request.
3. **Confirme URL pública da mídia** (catbox Tier 1, ou storage próprio Tier 2). Teste o acesso antes de incluir.
4. **Monte o payload base** com `text`, `publicationDate` (fuso da marca), `providers`, `media`, `autoPublish: true`, `draft: false`.
5. **Adicione campos platform-specific:** Instagram (`instagramData`), LinkedIn (`linkedinData`), X/TikTok (só `providers`). Múltiplas redes = vários itens em `providers`.
6. **Dispare o POST:**
   ```
   POST https://app.metricool.com/api/v2/scheduler/posts?userToken=<TOKEN>&userId=<USER_ID>&blogId=<BLOG_ID>
   Headers: X-Mc-Auth: <TOKEN> · Content-Type: application/json
   ```
7. **Verifique sucesso:** `{ "data": { "id": "<metricoolPostId>", ... } }`. Fora de 2xx = falha; não assumir sucesso sem `data.id`.
8. **Registre o `metricoolPostId`.**
9. **Cancelar:** `DELETE .../posts/<metricoolPostId>?...` (guard-rail de re-aprovação).
10. **Handoff de confirmação:** marca, plataforma(s), janela planejada vs. real, URL da mídia, `metricoolPostId`.

## Caminho manual de publicação (Tier 1 — sem Metricool/infra)

> Para o aluno **sem agendador configurado** (nem Metricool, nem Buffer): depois do GO de E8, publica-se à mão no app de cada plataforma. Curto e prático:

1. **Confirme o GO explícito (E8)** — mesma regra do caminho automatizado. Sem GO, não publica.
2. **Pegue os arquivos finais** em `Entregas/Sistema1x10/<marca>/<tema>/` (carrosseis/renders, reels, caderno) + o caption final do Cop.
3. **Publique direto no app da plataforma:**
   - **Carrossel (Instagram/LinkedIn):** novo post → selecione os slides na ordem → cole o caption → publique ou use o agendador NATIVO do app (Meta Business Suite / agendador do LinkedIn).
   - **Reel / YouTube (Branch B, pós-gravação):** suba o vídeo editado, cole título/descrição/caption, publique ou agende no app.
   - **Stories:** sempre manual (ver gate de Stories acima) — suba as sequências no Instagram na hora.
4. **Mantenha os guard-rails:** publique só o que passou no E8; não altere a peça aprovada sem re-aprovação; um identificador por tema (link/keyword/UTM) para a Ana atribuir resultado (E10).
5. **Registre o handoff** mesmo manual: marca, plataforma(s), data/hora real de publicação, URL do post publicado (a Ana lê isso no E10). Sem `metricoolPostId` no Tier 1 — use a URL pública do post como identificador.

> Quando a marca evoluir para Tier 2 (agendador configurado), migra para o caminho automatizado acima sem mudar o resto do pipeline.

## Padrão de qualidade

Post agendado com sucesso = GO confirmado, credenciais corretas, URL pública acessível, `providers` preenchido, fuso da marca declarado, `metricoolPostId` retornado e registrado, handoff enviado.

## Anti-patterns

- Omitir `X-Mc-Auth` (401, post não criado).
- Fuso errado (ex.: offset numérico em vez do nome IANA) — agenda no horário errado sem erro visível.
- Payload sem `providers`.
- Usar o parâmetro `date` do MCP achando que agenda — é IGNORADO; a data vai em `info.publicationDate`.
- Usar `update_schedule_post` para corrigir/cancelar — DUPLICA; delete via API e recrie.
- Misturar credenciais de marcas diferentes.
- Assumir sucesso sem verificar `data.id`.

## Referências

- [[FT-004-sistema-1x10]]
- **Etapa E10/Ana** — lê os IDs/URLs publicados aqui para medir resultados (SOP-068 no pacote, renumerado na instalação)
