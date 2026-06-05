---
tipo: sop
id: SOP-NNN   # número atribuído quando o cliente instala a expansão curso-weagency (FT-003)
titulo: "1x10-E3 — Gerar Thumbnails YouTube (Pixel)"
dono: pixel
acionado_por: "E3 concluído (Rex) — hooks.md depositado com a seção Thumbnail (5 variações l1/l2/l3)"
reutilizavel: true
referencias: [FT-004-sistema-1x10, SOP-062-1x10-e3-rex-hooks-titulo, SOP-065-1x10-e5-pixel-reels-carrossel]
tags: [pixel, thumbnail, youtube, sistema-1x10]
---

# SOP-063 — 1x10-E3 · Gerar Thumbnails YouTube (Pixel)

> **Cópia generalizada para o curso We Agency.** O Pixel produz 5 variações de thumbnail (A–E) a partir dos textos do Rex no `hooks.md`, aplicando o design system da marca (`DI-003-<marca>`). A mecânica (gerar fundos, compor no designer, depositar) é universal; só a marca e o design system variam. `<marca>` é o slug resolvido no brief do Larry em runtime.
>
> ⚠️ **Dependência de infraestrutura (Tier 2):** os comandos abaixo (designer local + storage) são o **molde** do stack completo. O **caminho default embarcado** para gerar os fundos das thumbnails é a skill `gerar-imagem` (`codex exec` via OAuth Codex/ChatGPT do aluno, custo zero; ver [[SOP-017-gerar-imagem-estilizada]] Caminho A). Sem `codex`, o Pixel cai no caminho manual de produção de thumbnail — o ciclo não trava.

## 🚦 GATE — esta etapa só roda com YouTube ativo

**Esta etapa (E3/Pixel — thumbnail) só roda se a marca usa YouTube (Branch B ativo no `DI-004-<marca>`). Caso contrário, pular.** Thumbnail 1280×720 (16:9) é um artefato exclusivo de YouTube. Marca sem YouTube não gera thumbnail — o Pixel entra direto em E5 (SOP-065) para capas de Reels e slides de carrossel, conforme as plataformas que a marca usa. Se o Rex (SOP-062) não produziu a seção `## Thumbnail` no `hooks.md` (porque Branch B está off), este SOP não tem input e não deve ser acionado.

## Pré-requisito obrigatório

O `hooks.md` deve conter a seção `## Thumbnail` com as 5 variações (A–E), cada uma com `**l1**`, `**l2**`, `**l3**` explícitos (SOP-062). Sem ela, o gerador usa fallback do título: textos idênticos, qualidade inferior.

## Passo 1 — Verificar pré-condições

1. Confirmar `hooks.md` em `Entregas/Sistema1x10/<marca>/<tema>/hooks.md`, depositado no flow.
2. Checar que `## Thumbnail` tem 5 variações com l1/l2/l3 distintos.
3. Confirmar que o designer local da thumbnail está rodando (porta configurada no onboarding).

## Passo 2 — Executar o gerador

```bash
# molde — o script e o caminho concretos vêm da instalação do stack
node <script-gerador-thumbnail> --tema <tema-id>
```

O gerador:
1. Lê tema e marca na fonte de verdade.
2. Infere o template a partir do `DI-003-<marca>`.
3. Gera 5 fundos distintos (modelo de imagem configurado) **em paralelo**.
4. Salva os fundos permanentemente.
5. Compõe cada thumbnail no designer local.
6. Salva 5 PNGs compostos.
7. Faz upload para o storage configurado.
8. Atualiza o derivado `yt1` no flow com as URLs públicas.

**Comandos alternativos:** `--sem-fundo` (teste de layout sem gerar fundos), `--variacao A` (uma só).

## Passo 3 — Estrutura de arquivos

```
Entregas/Sistema1x10/<marca>/<tema>/
├── hooks.md              ← input (Rex, E3)
├── fundos/fundo-A.png … fundo-E.png   ← permanentes
└── thumbnail-a.png … thumbnail-e.png  ← composições 1280×720
```

**Idempotência:** se `fundos/fundo-X.png` já existe, o gerador reutiliza (não regenera). Para forçar, apague o fundo antes.

## Passo 4 — Revisar no designer local

Recarregar o designer; ele carrega as 5 variações compostas. Ajustes possíveis: trocar foto de fundo (arrastar do `fundos/`), corrigir l1/l2/l3. Depositar a versão ajustada pelo botão de depósito (1 clique) — sobrescreve só a variação capturada.

## Passo 5 — Notificar o aluno para revisão/aprovação (OBRIGATÓRIO)

Toda geração visual termina com a notificação ao aprovador (o fundador), com o link direto do designer para revisar/ajustar antes de aprovar (gate E4). O canal de notificação é o configurado no onboarding.

## Regra obrigatória — fundos limpos

Ao trocar fundo, usar **sempre** fundos limpos (sem texto) da pasta `fundos/`. **Nunca** usar uma thumbnail já gerada como fundo — causa texto fantasma (ghost).

## Checklist antes de encerrar

- [ ] `hooks.md` tinha 5 variações com l1/l2/l3 distintos
- [ ] Gerador rodou sem erro
- [ ] 5 fundos + 5 PNGs compostos no disco
- [ ] 5 variações visíveis no designer
- [ ] Upload no storage confirmado
- [ ] Derivado `yt1` atualizado no flow
- [ ] Aprovador notificado com o link do designer

## Referências

- [[FT-004-sistema-1x10]]
- **Etapa E3/Rex** — como o Rex estrutura o hooks.md com l1/l2/l3 (SOP-062 no pacote, renumerado na instalação)
- **Etapa E5/Pixel** — pipeline análogo para reels e carrossel + mesma mecânica de depósito 1-clique (SOP-065 no pacote, renumerado na instalação)
