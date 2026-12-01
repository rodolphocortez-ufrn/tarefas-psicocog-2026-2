# Tarefas digitais — Unidade II (Psicologia Cognitiva, UFRN 2026.2)

Pacote de trabalho para transformar as propostas dos 7 grupos em links de coleta. Os arquivos são a fonte de verdade: tanto o Claude (aqui no projeto) quanto o Codex leem os mesmos arquivos, e nenhum depende do histórico de conversa.

## O que tem aqui

| Arquivo | Para quê |
|---|---|
| `AGENTS.md` | Regras para quem gera código (o Codex lê este arquivo automaticamente na raiz do repositório). |
| `base/BASE-TECNICA.md` | Padrão comum: fluxo de telas, temporização, colunas, envio para a planilha, publicação. |
| `specs/01…07-*.md` | Uma especificação por grupo: proposta normalizada + pendências, cada uma com uma sugestão padrão. |
| `STATUS.md` | Quem gera o quê, em que estado está, link final. |
| `prompts/PROMPT-TAREFA.md` | Prompts prontos (gerar, revisar, aplicar correções, passo 0). |
| `checklist/VALIDACAO.md` | Conferência de cada link antes de divulgar. |

## Arquivos recebidos → spec

| Grupo | Arquivos | Observação |
|---|---|---|
| Pensamento | Pensamento.docx | completo |
| Atenção | Atenção.pdf | completo |
| Funções Executivas | Funções Executivas.pdf | completo, com ilustrações |
| Inteligência | Inteligência.pdf | sem nomes dos integrantes; sem a lista de itens |
| Linguagem | Linguagem.pdf + Linguagem II.pdf | fundamentação + ficha; **sem ficha de hipóteses** |
| Memória | Memória.pdf + Memória II.pdf | o II contém o I inteiro + fichas; usar o II |
| Percepção | Percepção.pdf + Percepção II.pdf | o II traz a ficha nova (3 etapas), que substitui a do I; hipóteses estão no I |

## Fluxo de trabalho (amanhã)

**Passo 1 — Correções (você).** Para cada spec, leia a tabela de pendências e decida: aceitar a sugestão, trocar o valor ou devolver ao grupo. Dá para ditar as decisões em lote ("Atenção: aceito P1–P4; FE: P1 aceito, P2 limite 2500 ms") e eu (ou o Codex, com o prompt C) atualizo as specs e o STATUS.

**Passo 2 — Núcleo (aqui, uma vez).** Escrevo o `apps-script.gs` e a tarefa de referência (Pensamento, a mais pronta). Você publica o Apps Script, cola a URL, testa um envio e valida pelo checklist. Esse é o único passo que precisa ser feito antes de dividir o trabalho; tudo o que vem depois copia essa estrutura.

**Passo 3 — Geração em paralelo.** Repositório no GitHub com este pacote. No Codex, uma tarefa por sessão (prompt A), cada uma em sua branch/PR: Atenção, Inteligência, Percepção, Funções Executivas. Aqui ficam as duas com lógica mais delicada (Memória, por causa do texto livre, e Linguagem, por causa dos áudios), além das revisões cruzadas (prompt B).

**Passo 4 — Validação e publicação.** Checklist por tarefa → merge → GitHub Pages → link no STATUS.

## Decisões gerais

| Tema | Decisão | Situação |
|---|---|---|
| Hospedagem | GitHub (repositório público + GitHub Pages); Claude e Codex trabalham no mesmo repositório | DECIDIDO (27/11) |
| Armazenamento | Uma base de dados separada por tarefa | DECIDIDO (27/11) |
| Plataforma de dados | Google Sheets + Apps Script (uma planilha por tarefa); DataPipe + OSF como plano B se falhar o teste com várias contas | DECIDIDO (27/11) |
| Sociodemográficos | Os mesmos do Cronoscópio | DECIDIDO (27/11) |
| Celular | — | PENDENTE — professor vai estudar |

Como o repositório será público, as specs publicadas no GitHub não levam nomes de alunos (só o tema do grupo). A versão com nomes fica no projeto do Claude.
