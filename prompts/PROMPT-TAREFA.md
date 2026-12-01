# Prompts (os mesmos servem aqui e no Codex)

Troque `NN-<tema>` pelo arquivo da spec. Os prompts não dependem de conversa anterior: tudo o que é preciso está nos arquivos.

---

## A. Gerar uma tarefa

```
Leia AGENTS.md, base/BASE-TECNICA.md e specs/NN-<tema>.md.
Use tarefas/_referencia/index.html como modelo de estrutura (consentimento, sociodemográficos,
fluxo de telas, registro e envio): copie o que for comum e troque apenas a parte específica da tarefa.

Implemente tarefas/NN-<tema>/index.html seguindo a spec. Use exatamente os valores [DECIDIDO].
Se encontrar algo ambíguo ou [PENDENTE], NÃO decida sozinho: pare e liste as dúvidas.

Ao final:
1. Liste as colunas que cada linha enviada terá, na ordem.
2. Copie o bloco de checklist/VALIDACAO.md para esta tarefa e marque o que você conseguiu verificar.
3. Mude o status da tarefa em STATUS.md para GERADA.
Não altere nenhum outro arquivo.
```

## B. Revisar uma tarefa gerada pelo outro ambiente

```
Leia AGENTS.md, base/BASE-TECNICA.md, specs/NN-<tema>.md e tarefas/NN-<tema>/index.html.
Compare a implementação com a spec, item por item (ensaios, condições, contrabalanceamento,
temporização, teclas, textos, colunas registradas). Liste divergências e bugs, do mais grave ao
menos grave. Não reescreva o arquivo; proponha correções pontuais.
```

## C. Aplicar correções do professor numa spec

```
Leia specs/NN-<tema>.md. Aplique as decisões abaixo: troque [SUGERIDO] por [DECIDIDO] onde aceito,
substitua valores onde houver mudança, e marque as pendências resolvidas como "resolvida" na tabela.
Se não restar pendência bloqueante, mude o status em STATUS.md para PRONTA_PARA_GERAR.

Decisões:
- P1: ...
- P2: ...
```

## D. Passo 0 (só uma vez, aqui)

```
Leia AGENTS.md e base/BASE-TECNICA.md. Escreva base/apps-script.gs (recebe {tarefa, linhas}, grava
na aba com o nome da tarefa, cria cabeçalho na primeira vez) e implemente a tarefa de referência
a partir de specs/01-pensamento.md em tarefas/_referencia/index.html e tarefas/01-pensamento/index.html.
```
