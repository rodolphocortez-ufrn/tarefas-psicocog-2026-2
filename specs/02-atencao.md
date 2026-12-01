# 02 — Atenção: Teste de Stroop (cor da fonte)

- **Slug:** `atencao_stroop`
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Atenção.pdf` (fundamentação + ficha técnica + ficha de hipóteses)
- **Situação:** paradigma claro, mas a configuração das respostas (7 cores × 4 botões) precisa ser fechada antes de gerar.

Legenda: **[DECIDIDO]** / **[SUGERIDO]** / **[PENDENTE]** (ver AGENTS.md).

## 1. Resumo

Uma palavra (nome de cor ou "XXXXX") aparece escrita numa cor; o participante indica a **cor da fonte**, ignorando o significado.

## 2. Desenho [DECIDIDO]

`condicao` (intra): congruente / incongruente / neutra.

## 3. Ensaios

- Grupo: 3 treino + 15 experimentais (5 por condição).
- **[SUGERIDO]** 6 treino (com feedback) + 36 experimentais (12 por condição), em ordem aleatória, sem repetir a mesma cor de fonte em dois ensaios seguidos. Ver P2.

## 4. Estímulos

- Grupo: 7 cores (vermelho, azul, verde, amarelo, roxo, laranja, rosa).
- **[SUGERIDO]** 4 cores: VERMELHO `#D62828`, AZUL `#1D4ED8`, VERDE `#15803D`, AMARELO `#EAB308`. Ver P1.
- Congruente: palavra = cor da fonte. Incongruente: palavra ≠ cor da fonte (com 4 cores, cada palavra aparece com as outras 3 cores de fonte → 12 combinações, cada uma 1 vez). Neutra: "XXXX" em cada cor, 3 vezes.
- Palavra centralizada, maiúsculas, 56 px, fundo cinza-claro `#F2F2F2` **[SUGERIDO]**.

## 5. Sequência do ensaio [SUGERIDO]

Fixação 500 ms → palavra até a resposta, com limite de 3000 ms → intervalo 500 ms.

## 6. Resposta

- Grupo: clicar em um de 4 quadrados coloridos abaixo da palavra.
- **[SUGERIDO]** 4 quadrados coloridos **em posição fixa** durante toda a tarefa (sem rótulo escrito), com teclas **D F J K** da esquerda para a direita em computador; clique/toque também aceito.

## 7. Instruções ao participante (base do grupo, ajustada ao [SUGERIDO])

> "Na tela aparecerá uma palavra escrita em uma determinada cor. Sua tarefa é identificar a COR DA LETRA, ignorando o significado da palavra. Abaixo da palavra há 4 quadrados coloridos, sempre na mesma posição. Escolha o quadrado da cor em que a palavra está escrita (teclas D, F, J, K ou clique/toque), o mais rápido que puder, sem errar."

## 8. Registro (colunas extras)

`palavra`, `cor_fonte`, `posicao_correta` (1–4).
Colunas comuns: `condicao` = congruente/incongruente/neutra; `resposta` = cor escolhida; `resposta_correta` = cor da fonte.

## 9. Hipóteses e análise prevista

- **H:** TR maior e mais erros na condição incongruente do que nas condições congruente e neutra. Análise: TR médio (só acertos) e acurácia por participante × condição → ANOVA de medidas repetidas ou Friedman + post-hoc; efeito Stroop = incongruente − congruente (e − neutra).

## 10. Pendências

| # | Tipo | Problema | Sugestão padrão |
|---|---|---|---|
| P1 | **bloqueante** | 7 cores e só 4 opções de resposta: não está definido quais 4 aparecem em cada ensaio. Se a palavra lida (ex.: "AZUL") não estiver entre as opções, a resposta que compete com a correta não está disponível, e boa parte da interferência some. Além disso, opções que mudam de lugar a cada ensaio acrescentam uma busca visual ao TR. | Usar 4 cores e 4 botões fixos (assim toda palavra incongruente é uma opção concorrente). Roxo/rosa/laranja também se confundem com vermelho em várias telas. |
| P2 | decisão do professor | 5 ensaios por condição dá médias individuais pouco estáveis (o mesmo problema discutido no Cronoscópio). | 12 por condição (36 no total, ~2,5 min). |
| P3 | menor | Treino sem feedback definido; fixação, intervalo e limite de tempo não definidos. | Valores da seção 5; feedback "Correto/Errado" só no treino. |
| P4 | menor | Vermelho/verde é problemático para daltonismo. | Mencionar na instrução: "se você tem dificuldade para distinguir cores, esta tarefa pode não ser adequada". Sem perguntar diagnóstico. |
| P5 | verificar | Um mesmo nome aparece na lista de integrantes de dois grupos (Atenção e Pensamento). | Confirmar com a turma. |
