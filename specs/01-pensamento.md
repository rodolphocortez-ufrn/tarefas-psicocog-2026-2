# 01 — Pensamento / Tomada de decisão: Efeito de enquadramento em escolhas arriscadas

- **Slug:** `pensamento_enquadramento`
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Pensamento.docx` (fundamentação + ficha técnica + ficha de hipóteses + quadro de combinações)
- **Situação:** a mais completa das propostas. Poucas pendências, todas pequenas. **Candidata a tarefa de referência.**

Legenda: **[DECIDIDO]** = definido pelo grupo ou pelo professor; **[SUGERIDO]** = proposta padrão aguardando aceite; **[PENDENTE]** = falta informação.

## 1. Resumo

Paradigma de Tversky & Kahneman (1981), versão "ganho/perda de dinheiro". Em cada rodada o participante recebe R$ 50 fictícios e escolhe entre uma **opção segura** e uma **aposta** de mesmo valor esperado. A opção segura aparece enquadrada como ganho ("FIQUE com R$ X") ou como perda ("PERCA R$ 50−X"). Desenho intra-sujeito.

## 2. Desenho [DECIDIDO]

- Fator 1 — `enquadramento`: ganho / perda (intra).
- Fator 2 — `prob_aposta` (p = chance de ficar com os R$ 50): 20, 40, 60, 80% (intra).
- Contrabalanceamento — `posicao_segura`: esquerda / direita.
- Rodadas-controle (checagem de atenção): opção segura claramente melhor ou pior.

## 3. Ensaios

| Bloco | Conteúdo | N |
|---|---|---|
| treino | 1 ganho + 1 perda, com p = 50% (Fique R$ 25 / Perca R$ 25) **[SUGERIDO]** | 2 |
| principal | 2 enquadramentos × 4 probabilidades × 2 posições **[DECIDIDO]** | 16 |
| principal | controles (tabela abaixo) **[DECIDIDO]**, posição sorteada **[SUGERIDO]** | 4 |

Os 20 ensaios do bloco principal em ordem aleatória única por participante **[DECIDIDO]**.

Quadro das rodadas experimentais (quantia inicial R$ 50):

| p | Aposta | Segura — ganho | Segura — perda |
|---|---|---|---|
| 20% | 20% ficar com tudo / 80% perder tudo | Fique com R$ 10 | Perca R$ 40 |
| 40% | 40% / 60% | Fique com R$ 20 | Perca R$ 30 |
| 60% | 60% / 40% | Fique com R$ 30 | Perca R$ 20 |
| 80% | 80% / 20% | Fique com R$ 40 | Perca R$ 10 |

Controles **[DECIDIDO]** (opção vantajosa em negrito):

| Enquadramento | Segura | Aposta | Vantajosa |
|---|---|---|---|
| ganho | Fique com R$ 45 | 20% | **segura** |
| perda | Perca R$ 5 | 20% | **segura** |
| ganho | Fique com R$ 5 | 80% | **aposta** |
| perda | Perca R$ 45 | 80% | **aposta** |

## 4. Estímulos e sequência do ensaio [DECIDIDO]

1. Cruz de fixação "+" — 500 ms.
2. Tela "Você recebeu R$ 50" — 1500 ms.
3. Duas caixas lado a lado, até a resposta (sem limite de tempo):
   - Segura: texto grande "FIQUE com R$ X" ou "PERCA R$ Y".
   - Aposta: barra horizontal verde (p%) + vermelha (100−p%), legenda "p% de chance de ficar com tudo / (100−p)% de chance de perder tudo".
4. Resultado da aposta **não** é mostrado.

## 5. Resposta [DECIDIDO]

Tecla **F** = caixa da esquerda, **J** = caixa da direita; em toque/mouse, clicar na caixa.

## 6. Instruções ao participante [DECIDIDO]

> "Nesta tarefa você fará uma série de escolhas envolvendo dinheiro. O dinheiro é fictício, mas procure escolher como faria se fosse real. Em cada rodada, você recebe uma quantia inicial e depois vê duas opções. Escolha a que preferir: tecla F para a opção da esquerda e tecla J para a da direita (no celular, toque na opção). Não há respostas certas ou erradas. Responda assim que tiver decidido. Antes de começar, você fará 2 rodadas de treino."

## 7. Registro (colunas extras)

`enquadramento`, `quantia_inicial`, `prob_aposta`, `valor_seguro_x`, `posicao_segura`, `escolha` (segura/aposta), `controle_vantajosa` (segura/aposta/vazio), `escolheu_vantajosa` (1/0/vazio).
Colunas comuns: `condicao` = `ganho`/`perda`; `correto` só nos controles (= `escolheu_vantajosa`); `resposta` = `F`/`J`/`toque_esq`/`toque_dir`.

## 8. Hipóteses e análise prevista

- **H1:** a aposta é escolhida com mais frequência no enquadramento de perda do que no de ganho. Análise: proporção de escolhas da aposta por participante em cada enquadramento → Wilcoxon pareado (ou teste t pareado), com tamanho de efeito; complementar: modelo logístico misto com `enquadramento × prob_aposta`.
- **H2:** nos controles, a opção vantajosa é escolhida na grande maioria das vezes. Análise: % de acerto nos controles; também serve de critério de exclusão (ex.: errar ≥ 2 de 4).

## 9. Pendências

| # | Tipo | Problema | Sugestão padrão |
|---|---|---|---|
| P1 | menor | O grupo indica um link local (arquivo local no computador do grupo): eles já montaram um HTML, mas esse link não é acessível. | Pedir o arquivo ao grupo só como referência visual. A versão oficial segue a base técnica (envio para a planilha). |
| P2 | menor | Valores das 2 rodadas de treino não definidos. | p = 50%: "Fique com R$ 25" vs 50/50; "Perca R$ 25" vs 50/50. Não usa valores do bloco principal. |
| P3 | menor | Posição esquerda/direita da opção segura nos controles não definida. | Sortear por participante. |
| P4 | decisão do professor | Desenho intra-sujeito com os dois enquadramentos misturados: alguns participantes vão perceber que "Fique com R$ 20" = "Perca R$ 30", e isso enfraquece o efeito (Eysenck & Keane mencionam que ele some quando as opções são descritas por completo). | Manter, como o grupo propôs, e discutir no pôster. Alternativa: blocos separados por enquadramento, com ordem contrabalanceada. |
| P5 | menor | Debriefing não previsto. | Tela final curta explicando que as duas descrições levavam ao mesmo resultado. |
