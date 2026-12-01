# STATUS — registro de andamento

Status possíveis: `A_CORRIGIR` → `PRONTA_PARA_GERAR` → `GERADA` → `EM_REVISAO` → `VALIDADA` → `PUBLICADA`
Quem gera: `Claude` (aqui) ou `Codex`. Uma tarefa por vez, uma pessoa/ferramenta por tarefa.

| # | Tarefa | Status | Bloqueios (ver spec) | Gera | Revisa | Link | Observações |
|---|---|---|---|---|---|---|---|
| 0 | Núcleo: `apps-script.gs` + `_referencia` | VALIDADA | envio real confirmado em 01/12; falta teste com várias contas e celular | Claude | Rodolpho | — | Passo 0, antes de tudo |
| 01 | Pensamento — enquadramento | EM_REVISAO | nenhum (spec v2, 01/12) | Claude | Rodolpho | https://rodolphocortez-ufrn.github.io/tarefas-psicocog-2026-2/tarefas/01-pensamento/ | Vira a `_referencia` |
| 02 | Atenção — Stroop | A_CORRIGIR | P1 (cores × botões) | Codex | Claude | — | |
| 04 | Inteligência — analogias | A_CORRIGIR | P1 (16 itens) | Codex | Claude | — | Gera assim que chegarem os itens |
| 07 | Percepção — Navon | A_CORRIGIR | P1 (estímulos), P2 (exposição) | Codex | Claude | — | |
| 03 | Funções executivas — Go/No-Go | A_CORRIGIR | P1 (ensaios, % Go), P2 (exibição etapas 3–4), P3 (H1) | Codex | Claude | — | |
| 06 | Memória — fluência | A_CORRIGIR | P1 (tempo), P2 (categorias), P6 (validação) | Claude | Rodolpho | — | Lógica de texto livre: mais delicada |
| 05 | Linguagem — restauração fonêmica | A_CORRIGIR | P1 (hipóteses), P3 (ruído), P4 (áudios) | Claude | Rodolpho | — | Depende dos áudios; edição de áudio aqui |

A ordem da tabela é a ordem sugerida de geração (da mais pronta para a menos pronta).
