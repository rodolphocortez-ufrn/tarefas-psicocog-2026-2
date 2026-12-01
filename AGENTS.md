# AGENTS.md — Regras para quem gera as tarefas (Claude ou Codex)

Projeto: tarefas digitais da Unidade II de Psicologia Cognitiva (UFRN 2026.2), Prof. Rodolpho Cortez.
Cada grupo de alunos propôs uma tarefa experimental; este repositório transforma as propostas em páginas HTML com coleta de dados automática.

## Fontes de verdade, nesta ordem

1. `specs/NN-<tema>.md` — a especificação da tarefa. Só gere uma tarefa cujo status em `STATUS.md` seja **PRONTA_PARA_GERAR**.
2. `base/BASE-TECNICA.md` — o padrão comum (fluxo de telas, registro, envio, nomes de colunas). Vale para todas as tarefas.
3. `tarefas/_referencia/` — a primeira tarefa implementada e validada. Copie a estrutura dela; não reinvente.

Se a spec e a base conflitarem, a spec vence apenas no que é específico da tarefa (estímulos, condições, ensaios, colunas extras). Tudo o que é infraestrutura (consentimento, sociodemográficos, envio, nomes das colunas comuns) segue a base.

## Regras de trabalho

- **Uma tarefa por sessão/PR.** Não altere `base/`, `specs/` de outros grupos nem outras pastas de `tarefas/`.
- **Não invente decisões.** Se algo na spec estiver marcado como pendente (`[PENDENTE]`) ou ambíguo, pare e registre a dúvida em `STATUS.md` (coluna Observações), em vez de escolher sozinho.
- Use os valores marcados como **[DECIDIDO]** na spec exatamente como estão (número de ensaios, tempos, teclas, textos de instrução).
- **[SUGERIDO]** é uma proposta que ainda não foi aceita. Uma spec só passa para PRONTA_PARA_GERAR quando o professor transforma cada [SUGERIDO] em [DECIDIDO] (ou o substitui) e não resta nenhum [PENDENTE] bloqueante.
- Textos exibidos ao participante: português do Brasil, com acentuação correta, tom claro e curto.
- Arquivo único: `tarefas/NN-<tema>/index.html` (HTML + CSS + JS no mesmo arquivo, sem dependências externas, sem frameworks, sem CDN).
- Tempo medido com `performance.now()`; apresentação sincronizada com `requestAnimationFrame`.
- Ao terminar: preencha `checklist/VALIDACAO.md` para a tarefa (copie o bloco) e mude o status para **GERADA** em `STATUS.md`.

## O que NÃO fazer

- Não coletar nome, e-mail, matrícula ou qualquer dado identificável.
- Não mostrar ao participante resultados de hipóteses ou o objetivo oculto da tarefa antes do fim.
- Não usar `localStorage` para dados de pesquisa (o envio é para a planilha; o armazenamento local é só fallback de reenvio, ver base).
- Não mudar o endpoint do Apps Script nem a estrutura de colunas comuns.
