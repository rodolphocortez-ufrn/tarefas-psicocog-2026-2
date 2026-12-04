# STATUS — registro de andamento

Status possíveis: `A_CORRIGIR` → `PRONTA_PARA_GERAR` → `GERADA` → `EM_REVISAO` → `VALIDADA` → `PUBLICADA`
Quem gera: `Claude` (aqui) ou `Codex`. Uma tarefa por vez, uma pessoa/ferramenta por tarefa.

| # | Tarefa | Status | Bloqueios (ver spec) | Gera | Revisa | Link | Observações |
|---|---|---|---|---|---|---|---|
| 0 | Núcleo: `apps-script.gs` + `_referencia` | VALIDADA | envio real confirmado em 01/12; falta teste com várias contas e celular | Claude | Rodolpho | — | Passo 0, antes de tudo |
| 01 | Pensamento — enquadramento | EM_REVISAO | nenhum (spec v2, 01/12) | Claude | Rodolpho | https://rodolphocortez-ufrn.github.io/tarefas-psicocog-2026-2/tarefas/01-pensamento/ | Vira a `_referencia` |
| 02 | Atenção — Stroop | EM_REVISAO | URL colada (01/12); falta teste real | Claude | Rodolpho | https://rodolphocortez-ufrn.github.io/tarefas-psicocog-2026-2/tarefas/02-atencao/ | |
| 04 | Inteligência — analogias (v2.1, itens do grupo) | EM_REVISAO | Itens do grupo (02/12); URL colada; falta teste real | Claude | Rodolpho | https://rodolphocortez-ufrn.github.io/tarefas-psicocog-2026-2/tarefas/04-inteligencia/ | Confirmar F3 com o grupo |
| 07 | Percepção — Navon H/O, E1 exposição × E2 tamanho/espaçamento (v2.2, reduzida à metade: 76 tentativas) | EM_REVISAO | Protocolo do grupo (02/12); URL colada; falta teste real em computador e celular | Claude | Rodolpho | https://rodolphocortez-ufrn.github.io/tarefas-psicocog-2026-2/tarefas/07-percepcao/ | Sem máscara e sem teto de tempo; medida principal = acurácia |
| 03 | Funções executivas — Go/No-Go | EM_REVISAO | URL colada (01/12); falta teste real | Claude | Rodolpho | https://rodolphocortez-ufrn.github.io/tarefas-psicocog-2026-2/tarefas/03-funcoes-executivas/ | |
| 06 | Memória — aprendizagem de listas (reformulada 02/12) | EM_REVISAO | URL colada (01/12); falta teste real | Claude | Rodolpho | https://rodolphocortez-ufrn.github.io/tarefas-psicocog-2026-2/tarefas/06-memoria/ | Lógica de texto livre: mais delicada |
| 05 | Linguagem — restauração fonêmica (v2.0, 9 frases do grupo) | EM_REVISAO | Áudios editados 02/12; falta escuta de conferência e atualizar o Apps Script da planilha | Claude | Rodolpho | https://rodolphocortez-ufrn.github.io/tarefas-psicocog-2026-2/tarefas/05-linguagem/ | Equilíbrio de listas via receptor |

A ordem da tabela é a ordem sugerida de geração (da mais pronta para a menos pronta).

---

## Roteiro para 02/12

### 1. Criar 4 planilhas (uma por tarefa)

Mesmo procedimento da planilha de Pensamento, de preferência numa janela anônima ou num perfil só com a conta da disciplina:

1. Criar a planilha: **Dados — 02 Atenção**, **Dados — 03 Funções Executivas**, **Dados — 06 Memória**, **Dados — 07 Percepção**.
2. Extensões → Apps Script → apagar o conteúdo → colar `base/apps-script.gs` → salvar.
3. Escolher a função `doGet` e clicar em **Executar** → autorizar (Avançado → Acessar → Permitir).
4. Implantar → Nova implantação → App da Web → **Executar como: Eu** · **Quem pode acessar: Qualquer pessoa** → Implantar.
5. Abrir a URL `/exec` numa janela anônima: deve aparecer `{"ok":true,...}`.
6. Mandar as 4 URLs ao Claude, dizendo qual é de qual tarefa.

### 2. Testar cada link (depois que as URLs forem coladas)

Uma rodada completa em aba privada → tela final só com o código (sem "envio não confirmado") → conferir a aba nova na planilha. Depois: aba normal com várias contas Google; celular (Atenção e Funções Executivas; Memória e Percepção bloqueiam celular de propósito).

### 3. Escolhas de implementação feitas na geração (itens [SUGERIDO] das specs, para revisar)

- **02 Atenção:** feedback do treino por 800 ms; `correto = 0` quando estoura o tempo; consentimento padrão da base (não o texto redigido na spec); encerramento só com agradecimento.
- **03 Funções Executivas:** textos das telas de cada etapa (com exemplos ilustrados); feedback do treino por 700 ms; filtro de cores com tentativa única (P7); encerramento com a frase "Esta tarefa avalia a atenção e o controle de respostas." (P8); no computador só a barra de espaço vale (clique não conta); no celular, toque em qualquer ponto.
- **06 Memória:** antes de cada rodada de treino, uma tela com a regra daquele momento; textos de feedback do treino ("Ok", "Palavra repetida", "Palavra bloqueada"); coluna `primeira_tecla_ms` medida a partir do início da rodada; blocos `principal_1` a `principal_3`.
- **07 Percepção:** textos das telas de etapa com exemplos ilustrados; feedback do treino por 800 ms; área aleatória = centro ± 25%.

### 4. O que depende dos grupos

- **04 Inteligência:** os 16 itens (tabela da seção 4.6 da spec) e os nomes dos integrantes; aceite de P5–P7.
- **05 Linguagem:** frases dos radicais 2–4 e dos 4 controles; gravações finais (protocolo da seção 4.7); ficha de hipóteses.
- **03 Funções Executivas:** avisar o grupo da reformulação da H1.
- **06 Memória:** piloto das categorias e palavras bloqueadas (P9); atualizar ficha e hipóteses (P10).
- **07 Percepção:** devolutiva das mudanças em relação à ficha v2 (P6).
- **01 Pensamento:** pedir o HTML que o grupo montou (só referência); testes com várias contas e no celular.
