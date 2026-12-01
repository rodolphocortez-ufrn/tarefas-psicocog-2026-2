# STATUS — registro de andamento

Status possíveis: `A_CORRIGIR` → `PRONTA_PARA_GERAR` → `GERADA` → `EM_REVISAO` → `VALIDADA` → `PUBLICADA`
Quem gera: `Claude` (aqui) ou `Codex`. Uma tarefa por vez, uma pessoa/ferramenta por tarefa.

| # | Tarefa | Status | Bloqueios (ver spec) | Gera | Revisa | Link | Observações |
|---|---|---|---|---|---|---|---|
| 0 | Núcleo: `apps-script.gs` + `_referencia` | VALIDADA | envio real confirmado em 01/12; falta teste com várias contas e celular | Claude | Rodolpho | — | Passo 0, antes de tudo |
| 01 | Pensamento — enquadramento | EM_REVISAO | nenhum (spec v2, 01/12) | Claude | Rodolpho | https://rodolphocortez-ufrn.github.io/tarefas-psicocog-2026-2/tarefas/01-pensamento/ | Vira a `_referencia` |
| 02 | Atenção — Stroop | PRONTA_PARA_GERAR | nenhum bloqueante (spec v2) | Codex | Claude | — | |
| 04 | Inteligência — analogias | A_CORRIGIR | P1: faltam os 16 itens; P5–P7 aguardam aceite | Codex | Claude | — | Gera assim que chegarem os itens |
| 07 | Percepção — Navon | PRONTA_PARA_GERAR | nenhum bloqueante (spec v2) | Codex | Claude | — | |
| 03 | Funções executivas — Go/No-Go | PRONTA_PARA_GERAR | nenhum bloqueante (spec v2) | Codex | Claude | — | |
| 06 | Memória — fluência | PRONTA_PARA_GERAR | nenhum bloqueante (spec v2) | Claude | Rodolpho | — | Lógica de texto livre: mais delicada |
| 05 | Linguagem — restauração fonêmica | AGUARDANDO_MATERIAL | P8–P10: frases dos radicais 2–4, controles e gravações | Claude | Rodolpho | — | Depende dos áudios; edição de áudio aqui |

A ordem da tabela é a ordem sugerida de geração (da mais pronta para a menos pronta).
