# Análise de dados: ponto de partida (Unidade II, Psicologia Cognitiva UFRN 2026.2)

Documento de passagem entre a sessão que **construiu as 7 tarefas** e a sessão de **análise em R**. Escrito em 03/12/2026, com a coleta em andamento.

## 1. Onde está cada coisa

| Fonte | O que contém | Observação |
|---|---|---|
| Repositório `rodolphocortez-ufrn/tarefas-psicocog-2026-2` | Código das tarefas, `specs/`, `base/BASE-TECNICA.md`, `STATUS.md` | Fonte de verdade do delineamento |
| `specs/NN-*.md` | Delineamento, hipóteses do grupo, colunas, decisões | **Os adendos no fim de cada spec substituem o corpo do texto** quando conflitam. Em Memória, Linguagem, Inteligência e Percepção, o desenho atual está só nos adendos. |
| 7 planilhas Google (uma por tarefa) | Dados brutos, numa aba com o nome do `slug` | Exportar a aba para análise |
| `tarefas/NN-*/index.html` | Código exato que gerou os dados | Bloco `TAREFA` = regras de pontuação e de ordem |

## 2. Formato dos dados

- **Formato longo**: uma linha por tentativa ou resposta. Cada participante tem várias linhas, ligadas pelo `id_sessao`.
- **Colunas comuns** a todas as tarefas:
  - identificação e demografia: `id_sessao`, `data_hora` (início da sessão, UTC), `tarefa`, `versao`, `sexo`, `idade`, `escolaridade`, `area_curso`;
  - aparelho: `dispositivo` (computador/celular/tablet), `sistema`, `navegador`, `largura_tela`, `altura_tela`, `toque`, `modo_resposta`;
  - tentativa: `bloco`, `tipo_ensaio`, `ensaio_no_bloco`, `ensaio_global`, `condicao`, `estimulo`;
  - resposta: `resposta`, `resposta_correta`, `correto`, `tr_ms`, `sem_resposta`, `antecipacoes`, `resposta_muito_rapida` (TR < 150 ms).
- Depois delas vêm as **colunas extras** de cada tarefa (seção 4).
- A ordem das linhas na planilha é a ordem de **chegada**, não a de `data_hora`.
- **Exportação [ATENÇÃO]:** a planilha está em pt-BR. No CSV, números decimais saem com vírgula e entre aspas ("1133,3").
  - Preferir **Arquivo → Fazer download → .xlsx** e ler com `readxl::read_excel()`, que mantém os números como números.
  - Alternativa: `googlesheets4::read_sheet()`, lendo direto da planilha.
  - Se usar CSV: `readr::read_csv(locale = locale(decimal_mark = ","))`, com `versao` lida como texto.

## 3. Limpeza comum (fazer antes de qualquer análise)

1. **Treino fora:** excluir `tipo_ensaio == "treino"`.
2. **Versão certa:** manter só a versão em uso, da tabela abaixo. Em Inteligência, Memória e Percepção, o mesmo `slug` recebeu versões anteriores com **outro desenho**. Em Linguagem, o piloto antigo gravava em outra aba.
3. **Testes do professor e da equipe:** combinar uma data de corte, ou listar os `id_sessao` de teste a excluir.
4. **Duplicatas:** a mesma `id_sessao` gravada duas vezes. Houve um caso em FE (`SYMV95`, cópia idêntica), antes da correção do receptor em 03/12. Regra: `distinct()` por linha completa, ou manter só a primeira ocorrência de cada `id_sessao` × `ensaio_global`.
5. **Participações incompletas não existem:** os dados só são enviados no fim. Exceção: em FE, quem é reprovado no filtro de cores gera **1 linha** com `filtro_cor == "reprovado"`, que deve ser excluída.
6. **Critérios de exclusão a definir com os grupos**, de preferência antes de olhar os resultados:
   - em Pensamento, errar 2 ou mais dos 4 controles;
   - acurácia perto do acaso em tarefas fáceis;
   - TR fora de 150 ms a 2,5 DP;
   - antecipações em excesso.

## 4. As 7 tarefas

| # | Tarefa (`slug`) | Versão em uso | Desenho | Medida principal e hipótese | Cuidados |
|---|---|---|---|---|---|
| 01 | Pensamento (`pensamento_enquadramento`) | 1.2 | Intra; 2 de treino + 16 experimentais (enquadramento "ficar" × "perder" × `prob_aposta`) + 4 controles | Proporção de escolha da **aposta** por enquadramento (H1, efeito de enquadramento) → Wilcoxon ou t pareado; complementar: logístico misto `enquadramento × prob_aposta`. H2: acerto nos controles (`escolheu_vantajosa`). | `posicao_segura` foi contrabalançada (esquerda/direita). `correto` só existe nos controles. |
| 02 | Atenção (`atencao_stroop`) | 1.2 | Intra; etapa 1 Stroop (congruente/incongruente/neutra); etapa 2 busca visual de 45 s (grade fixa 10×15, 45 alvos) | Etapa 1: TR (só acertos) e acurácia por condição → ANOVA de medidas repetidas ou Friedman; efeito Stroop = incongruente − congruente. Etapa 2: linha `tipo_ensaio == "resumo"` (acertos, erros, omissões, TR inicial). | As linhas de busca (um clique cada) e a linha de resumo ficam na mesma aba que o Stroop; separar por `bloco`/`tipo_ensaio`. |
| 03 | Funções Executivas (`fe_gonogo`) | 1.2 | Intra; 4 etapas Go/No-Go (36, 36, 35 e 36 tentativas) | Por participante × etapa: omissão, comissão, **d′** com correção log-linear (+0,5) e TR dos Go corretos. H1: comissão em função de `n_go_precedentes`. H2: borda × centro (etapa 2). H3: carga (etapa 3). H4: troca de regra (etapa 4: `regra_ensaio`, `erro_regra_trocada`); comparar as 5 primeiras com as 5 últimas tentativas. | Limite de resposta: 1200 ms (etapas 1–2) e 3000 ms (3–4). A spec cita 60/48/35/35 tentativas no corpo, mas vale o adendo v1.2 (36/36/35/36). |
| 04 | Inteligência (`inteligencia_analogias`) | 2.1 | Intra; 2 de treino + 7 fáceis (`baixa`) + 7 difíceis (`alta`), ordem aleatória | Acerto e TR (só acertos) baixa × alta → Wilcoxon ou t pareado; misto com item aleatório; **análise por item**. | Em D4, `resposta_correta = "Adulto|Casal"` (duas respostas corretas, chance de 2/3). F3 = "Bicicleta" foi assumida (sem negrito no original). Provável efeito de teto na condição fácil. |
| 05 | Linguagem (`linguagem_frases`) | 2.0 | **Entre grupos** (quadrado latino com 3 listas); 3 frases por pessoa, uma de cada grupo (-ER/-EM/-AR) | Proporção que escreve a **palavra do contexto** (`contem_palavra_esperada`) por contexto, dentro de cada grupo → qui-quadrado ou Fisher; logístico misto. `notou_ruido` como descritiva. | **Conferir a transcrição à mão** (a marcação automática é por palavra exata). Cada contexto tem sua própria gravação, o que é um limite de interpretação. `lista_origem == "sorteio"` indica falha no equilíbrio. |
| 06 | Memória (`memoria_aprendizagem`) | 2.1 | Intra; 15 palavras × 5 apresentações, 15 imagens × 5, recordação tardia de palavras e depois de imagens | Curva de aprendizagem (acertos por apresentação), palavras × imagens, retenção tardia → medidas repetidas ou modelo misto; intrusões e repetições. | **Usar só a v2.1** (a lista de palavras mudou de 2.0 para 2.1). Corpo da spec antigo (Momentos 1–3): vale só o adendo. Linhas: uma por resposta + uma de `resumo` por recordação. A pontuação aceita aproximação e sinônimo (conferir a coluna de tipo de acerto). Intervalos de retenção diferentes entre palavras e imagens. |
| 07 | Percepção (`percepcao_navon2`) | 2.1 | Intra; Navon H/O: 8 de treino + E1 (7 durações decrescentes × 16) + E2 (tamanho × espaçamento, 4 condições × 8) | **Acurácia** (principal): E1 duração × nível (global/local) × congruência; E2 tamanho × espaçamento × nível. Logístico misto. TR só complementar. | **Excluir v2.0** (mesmo slug, outro procedimento). Sem máscara (persistência icônica facilita os tempos curtos). Em E2, o espaçamento traz junto o número de elementos (`n_locais`). Conferir `exposicao_efetiva_ms` e `quadros_perdidos`. |

## 5. Tamanho de amostra (orientação dada aos grupos)

- Meta de **30 a 35 participantes por tarefa** depois da limpeza. Efeitos intrassujeito médios (d ≈ 0,5) pedem cerca de 34 pessoas para 80% de poder.
- Linguagem: **30 ou 45** (10 ou 15 por contexto). O efeito esperado é grande.
- Correlações e comparações entre aparelhos (celular × computador) são **exploratórias**.

## 6. Preferências do professor para a sessão de análise

- Usar **R**, com scripts reproduzíveis por tarefa.
  - Estrutura sugerida: `analise/R/00_pacotes.R`, `01_importar_limpar_<tarefa>.R`, `02_descritivas_<tarefa>.R`, `03_inferencial_<tarefa>.R`.
  - Pacotes: tidyverse, readxl ou googlesheets4, lme4/glmmTMB, emmeans, effectsize, rstatix.
- **Atuar como tutor:** explicar o porquê de cada escolha estatística e metodológica (teste, pressupostos, tamanho de efeito, modelo misto contra média por participante), e não só entregar o resultado.
- Os grupos apresentam os resultados em **pôster**. As saídas devem ser tabelas e gráficos simples, com tamanho de efeito.

## 7. Como abrir a nova sessão

Anexe ao projeto, ou envie na primeira mensagem, este arquivo e os dados exportados (.xlsx) das tarefas que serão analisadas. Peça para clonar o repositório e ler `specs/NN-*.md`, com atenção aos adendos, antes de escrever código. Sugestão de primeira mensagem:

> "Vamos analisar os dados das tarefas da Unidade II em R. Leia `analise/LEIA-ME-ANALISE.md` e a spec da tarefa X no repositório `rodolphocortez-ufrn/tarefas-psicocog-2026-2`. Comece pela importação e limpeza, explicando cada decisão."
