# 01 — Pensamento / Tomada de decisão: Efeito de enquadramento em escolhas arriscadas

**Versão da especificação:** v2 (01/12/2026)

- **Slug:** `pensamento_enquadramento`
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Pensamento.docx` (fundamentação + ficha técnica + ficha de hipóteses + quadro de combinações)
- **Situação:** **PRONTA_PARA_GERAR.** Decisões do professor de 01/12/2026: sugestões P1–P5 aceitas; P4 = manter o desenho intra-sujeito do grupo. **Tarefa de referência** (`tarefas/_referencia`): as demais tarefas copiam a estrutura desta.

Legenda: **[DECIDIDO]** = definido pelo grupo ou pelo professor; **[SUGERIDO]** = proposta padrão aguardando aceite (nenhuma restante nesta versão); **[PENDENTE]** = falta informação (nenhuma restante nesta versão).

## 1. Resumo

Paradigma de Tversky & Kahneman (1981), versão "ganho/perda de dinheiro", derivada do "problema da doença asiática". Em cada rodada o participante recebe R$ 50 fictícios e escolhe entre uma **opção segura** e uma **aposta** de mesmo valor esperado. Na aposta há uma chance (p) de ficar com os R$ 50 e a chance restante de perder tudo. A opção segura vale exatamente o que a aposta vale em média, mas aparece enquadrada como ganho ("FIQUE com R$ X") ou como perda ("PERCA R$ 50−X"), descrições que levam ao mesmo resultado (ex.: "Fique com R$ 20" e "Perca R$ 30" deixam o participante com o mesmo valor). Desenho intra-sujeito: cada participante passa pelos dois enquadramentos. Compara-se a frequência de escolha da aposta entre eles; as rodadas-controle verificam a atenção. **[DECIDIDO]**

Fundamentação do grupo (resumo): a teoria do prospecto (Kahneman e Tversky) sustenta que avaliamos resultados a partir de um ponto de referência e somos mais sensíveis às perdas do que aos ganhos. Por isso, diante de ganhos há aversão ao risco e, diante de perdas, busca de risco, mesmo quando os resultados são idênticos (Goldstein, 2022, p. 390; Sternberg, 2010, p. 441-442; Eysenck; Keane, 2017, p. 566-567). No problema da doença asiática, 72% preferiram o programa certo descrito como "200 pessoas serão salvas", mas só 22% o escolheram quando descrito como "400 pessoas morrerão" (Tversky; Kahneman, 1981 apud Goldstein, 2022, p. 390). O efeito desaparece quando todas as opções são descritas por completo ou quando os participantes listam vantagens e desvantagens e justificam a escolha (Eysenck; Keane, 2017, p. 568). O grupo escolheu este paradigma entre os três clássicos que descreveu (julgamento probabilístico, teste de hipóteses de Wason e enquadramento) porque usa estímulos simples (textos e figuras) e permite várias rodadas em poucos minutos.

## 2. Desenho [DECIDIDO]

- Fator 1 — `enquadramento`: ganho / perda (intra).
- Fator 2 — `prob_aposta` (p = chance de ficar com os R$ 50 na aposta): 20, 40, 60, 80% (intra). O valor seguro é X = p × R$ 50 (R$ 10, 20, 30 ou 40).
- Contrabalanceamento — `posicao_segura`: esquerda / direita. Cada combinação de enquadramento × probabilidade aparece uma vez com a opção segura à esquerda e outra à direita, para que a preferência por um lado da tela não interfira.
- Rodadas-controle (checagem de atenção): a opção segura é claramente melhor ou pior que a aposta.
- Desenho mantido como o grupo propôs, com os dois enquadramentos misturados no mesmo participante (decisão do professor sobre P4). A limitação (alguns participantes podem perceber a equivalência entre "Fique com R$ 20" e "Perca R$ 30" e isso pode enfraquecer o efeito) deve ser discutida no pôster. **[DECIDIDO]**

## 3. Ensaios

Total: 22 rodadas, das quais 20 são registradas para análise. Duração estimada pelo grupo: 3 a 4 minutos (1 a 2 min de instruções e treino + 20 rodadas de cerca de 5 s).

| Bloco | Conteúdo | N |
|---|---|---|
| treino | 1 ganho + 1 perda, com p = 50% (aposta 50% / 50% contra "Fique com R$ 25" e contra "Perca R$ 25"); posição da opção segura sorteada por participante; **sem feedback** de certo/errado (não há resposta correta) **[DECIDIDO]** | 2 |
| principal | 2 enquadramentos × 4 probabilidades × 2 posições **[DECIDIDO]** | 16 |
| principal | controles (tabela abaixo) **[DECIDIDO]**, 2 por enquadramento; posição da opção segura sorteada por participante **[DECIDIDO]** | 4 |

Os 20 ensaios do bloco principal em ordem aleatória única por participante **[DECIDIDO]**. Os 2 ensaios de treino não são analisados (são enviados com `tipo_ensaio = treino`, conforme a base técnica).

Quadro das rodadas experimentais (quantia inicial R$ 50) **[DECIDIDO]**:

| p | Aposta (igual nos dois enquadramentos) | Segura — ganho | Segura — perda |
|---|---|---|---|
| 20% | 20% de ficar com tudo / 80% de perder tudo | Fique com R$ 10 | Perca R$ 40 |
| 40% | 40% de ficar com tudo / 60% de perder tudo | Fique com R$ 20 | Perca R$ 30 |
| 60% | 60% de ficar com tudo / 40% de perder tudo | Fique com R$ 30 | Perca R$ 20 |
| 80% | 80% de ficar com tudo / 20% de perder tudo | Fique com R$ 40 | Perca R$ 10 |

Em cada linha, a opção segura vale o mesmo que a aposta em média (ex.: 40% de R$ 50 = R$ 20). Cada linha aparece duas vezes em cada enquadramento (opção segura à esquerda e à direita): 4 × 2 × 2 = 16 rodadas.

Controles **[DECIDIDO]** (opção vantajosa em negrito):

| Enquadramento | Segura | Aposta | Vantajosa |
|---|---|---|---|
| ganho | Fique com R$ 45 | 20% de ficar com tudo / 80% de perder tudo | **segura** |
| perda | Perca R$ 5 | 20% de ficar com tudo / 80% de perder tudo | **segura** |
| ganho | Fique com R$ 5 | 80% de ficar com tudo / 20% de perder tudo | **aposta** |
| perda | Perca R$ 45 | 80% de ficar com tudo / 20% de perder tudo | **aposta** |

## 4. Estímulos e sequência do ensaio [DECIDIDO]

Sequência de cada rodada:

1. Cruz de fixação "+" — 500 ms (entre rodadas).
2. Tela 1: "Você recebeu R$ 50" — 1500 ms.
3. Tela 2: duas caixas lado a lado, até a resposta (sem limite de tempo):
   - **Opção segura, enquadramento de ganho:** texto grande "FIQUE com R$ X".
   - **Opção segura, enquadramento de perda:** texto grande "PERCA R$ Y", com Y = 50 − X.
   - **Aposta (igual nos dois enquadramentos):** barra horizontal dividida em verde (p%) e vermelho (100−p%), com a legenda "p% de chance de ficar com tudo / (100−p)% de chance de perder tudo".
4. O resultado da aposta **não** é mostrado (decisões arriscadas são influenciadas pelo que aconteceu antes; Goldstein, 2022, p. 387).

O tempo de resposta é contado do aparecimento das duas caixas (tela 2) até a resposta, conforme a base técnica.

## 5. Resposta [DECIDIDO]

Escolha forçada entre duas opções: tecla **F** = caixa da esquerda, **J** = caixa da direita. Em mouse ou toque (celular/tablet), clicar/tocar na caixa escolhida. Sem limite de tempo.

## 6. Instruções ao participante e debriefing

### 6.1 Instrução inicial [DECIDIDO]

> "Nesta tarefa você fará uma série de escolhas envolvendo dinheiro. O dinheiro é fictício, mas procure escolher como faria se fosse real. Em cada rodada, você recebe uma quantia inicial e depois vê duas opções. Escolha a que preferir: tecla F para a opção da esquerda e tecla J para a da direita (no celular, toque na opção). Não há respostas certas ou erradas. Responda assim que tiver decidido. Antes de começar, você fará 2 rodadas de treino."

### 6.2 Debriefing [DECIDIDO quanto ao conteúdo]

Tela final curta, exibida depois do envio dos dados: explicar que, em cada rodada, a opção segura e a aposta tinham o mesmo valor esperado, e que "Fique com R$ 20" e "Perca R$ 30" levavam ao mesmo resultado; o objetivo era ver se a forma de descrever (ganho ou perda) muda a escolha. A redação final fica a cargo de quem gerar a tarefa, em português claro e curto, sem revelar hipóteses antes do envio. Resolve a pendência P5.

## 7. Registro (colunas extras) [DECIDIDO]

Colunas extras (depois das comuns da base técnica, `snake_case`, sem acento): `enquadramento`, `quantia_inicial`, `prob_aposta`, `valor_seguro_x`, `posicao_segura`, `escolha` (segura/aposta), `controle_vantajosa` (segura/aposta/vazio), `escolheu_vantajosa` (1/0/vazio).

Colunas comuns: `condicao` = `ganho`/`perda`; `correto` só nos controles (= `escolheu_vantajosa`); `resposta` = `F`/`J`/`toque_esq`/`toque_dir`; `tipo_ensaio` = `treino`/`experimental`/`controle`.

Medidas da ficha do grupo, por rodada: enquadramento; quantia inicial; probabilidade; posição da opção segura; opção escolhida (segura/aposta); tempo de resposta em ms (do aparecimento das opções até a resposta); forma de resposta (teclado, mouse ou toque); tipo de rodada (experimental/controle) e, nos controles, se a opção vantajosa foi escolhida. Por participante: código aleatório e tipo de dispositivo (computador/celular).

## 8. Hipóteses e análise prevista

Hipóteses do grupo, com a fundamentação que eles apresentaram:

- **H1 [DECIDIDO]:** a aposta será escolhida com mais frequência quando a opção segura estiver enquadrada como perda ("Perca R$ 30") do que quando estiver enquadrada como ganho ("Fique com R$ 20"), embora as duas descrições levem ao mesmo resultado.
  - *Fundamentação do grupo:* diante de ganhos, as pessoas tendem a evitar o risco; diante de perdas, a assumi-lo, mesmo quando os resultados são idênticos (Goldstein, 2022, p. 390; Sternberg, 2010, p. 441-442). Pela teoria do prospecto, avaliamos os resultados a partir de um ponto de referência (aqui, a quantia recebida) e somos mais sensíveis às perdas do que aos ganhos: preferimos o ganho certo, mas aceitamos o risco quando ele oferece a chance de evitar a perda (Eysenck; Keane, 2017, p. 566-567).
  - *Análise:* proporção de escolhas da aposta por participante em cada enquadramento → Wilcoxon pareado (ou teste t pareado), com tamanho de efeito; complementar: modelo logístico misto com `enquadramento × prob_aposta`.
- **H2 [DECIDIDO]:** nas rodadas-controle, em que uma das opções é claramente mais vantajosa, os participantes escolherão essa opção na grande maioria das vezes, nos dois enquadramentos.
  - *Fundamentação do grupo:* pela teoria clássica da decisão, escolhe-se a alternativa de maior valor esperado (Sternberg, 2010, p. 430-431; Goldstein, 2022, p. 385). Quando a diferença de valor é grande e evidente, espera-se que a escolha siga o valor, e não a forma da descrição. A previsão serve também para checar a atenção: quem erra muitos controles provavelmente não leu as opções.
  - *Análise:* % de acerto nos controles; também serve de critério de exclusão (ex.: errar ≥ 2 de 4).

Referências citadas pelo grupo:

- EYSENCK, Michael W.; KEANE, Mark T. *Manual de psicologia cognitiva*. Tradução: Luís Fernando Marques Dorvillé, Sandra Maria Mallmann da Rosa. 7. ed. Porto Alegre: Artmed, 2017.
- GOLDSTEIN, E. Bruce. *Psicologia cognitiva: conectando a mente, pesquisas e experiências cotidianas*. São Paulo: Cengage Learning, 2022.
- KUHN, Thomas. *A estrutura das revoluções científicas*. Trad. Beatriz Vianna Boeira e Nelson Boeira. São Paulo: Perspectiva, 2013.
- STERNBERG, Robert J. *Psicologia cognitiva*. Tradução: Anna Maria Dalle Luche, Roberto Galman. São Paulo: Cengage Learning, 2010.

Nota do grupo (rodapé 2 do docx): o experimento foi operacionalizado com ajuda de software de inteligência artificial; os campos marcados com asterisco na ficha técnica (Estímulos, Ensaios e Medidas registradas) foram reelaborados a partir dessa interação.

## 9. Pendências

| # | Tipo | Problema | Sugestão padrão | Situação |
|---|---|---|---|---|
| P1 | menor | O grupo indica um link local (arquivo local no computador do grupo): eles já montaram um HTML, mas esse link não é acessível. | Pedir o arquivo ao grupo só como referência visual. A versão oficial segue a base técnica (envio para a planilha). | **Resolvida** (decisão: aceita a sugestão). Ação restante, que não bloqueia a geração: o professor pede o HTML ao grupo. |
| P2 | menor | Valores das 2 rodadas de treino não definidos. | p = 50%: "Fique com R$ 25" vs 50/50; "Perca R$ 25" vs 50/50. Não usa valores do bloco principal. | **Resolvida:** valores adotados como na sugestão (seção 3). |
| P3 | menor | Posição esquerda/direita da opção segura nos controles não definida. | Sortear por participante. | **Resolvida:** sorteio por participante (seção 3). |
| P4 | decisão do professor | Desenho intra-sujeito com os dois enquadramentos misturados: alguns participantes vão perceber que "Fique com R$ 20" = "Perca R$ 30", e isso enfraquece o efeito (Eysenck & Keane mencionam que ele some quando as opções são descritas por completo). | Manter, como o grupo propôs, e discutir no pôster. Alternativa: blocos separados por enquadramento, com ordem contrabalanceada. | **Resolvida:** mantido o desenho do grupo; limitação a discutir no pôster (seção 2). |
| P5 | menor | Debriefing não previsto. | Tela final curta explicando que as duas descrições levavam ao mesmo resultado. | **Resolvida:** conteúdo definido na seção 6.2; redação final por quem gerar. |

Nenhuma pendência **em aberto**.

## 10. Histórico de alterações (em relação à versão original)

Versão original: `ESPECIFICACAO.md` (spec 01 do pacote de trabalho). Versão v2, de 01/12/2026:

1. **Situação:** de "candidata a tarefa de referência" para **PRONTA_PARA_GERAR**; tarefa de referência confirmada.
2. **Marcações:** todos os itens [SUGERIDO] passaram a [DECIDIDO] (aceitos pelo professor em 01/12/2026). Não restam [SUGERIDO] nem [PENDENTE].
3. **Treino (seção 3):** valores definidos (p = 50%, "Fique com R$ 25" e "Perca R$ 25").
4. **Posição da opção segura:** nos controles, sorteada por participante (P3).
5. **Pendências P1 a P5:** todas marcadas como resolvidas, cada uma com o modo (seção 9).
6. **P4:** decidido manter o desenho intra-sujeito do grupo.
7. **Debriefing:** acrescentada a seção 6.2 (conteúdo definido; redação final por quem gerar).
8. **Dois pontos definidos pelo Claude para fechar lacunas** e comunicados ao professor em 01/12/2026, sem objeção até esta versão: (a) o treino não tem feedback de certo/errado, porque não há resposta correta (a base técnica pede feedback no treino por padrão); (b) a posição da opção segura nas 2 rodadas de treino é sorteada por participante, como nos controles.
9. **Conferência com o `Pensamento.docx`:** ensaios (2 + 16 + 4 = 22), quadro de combinações, controles, instrução, teclas e hipóteses coincidem com a proposta do grupo. Incorporados por extenso nesta versão: fundamentação resumida, texto e fundamentação de H1 e H2, medidas registradas, duração estimada, referências e a nota do grupo sobre o uso de IA.
10. **Estrutura:** a sequência do ensaio permaneceu na seção 4, como no original; as seções "Instruções" e "Debriefing" ficaram juntas na seção 6; as seções "Histórico de alterações" e "Arquivos complementares" foram acrescentadas ao final.

## 11. Arquivos complementares

- `Pensamento.docx` — proposta original do grupo (fundamentação, ficha técnica, ficha de hipóteses, Quadro 1). Todo o conteúdo operacional está transcrito acima; a fundamentação teórica completa (parágrafos de 1.1 e 1.2 do docx) está só no arquivo original.
- `tarefa_enquadramento_2.html` — HTML que o grupo montou, **ainda não recebido** (ver P1). Usar apenas como referência visual.
- Nenhum áudio ou imagem nesta tarefa.


---

## Adendo 02/12/2026 — ajustes do professor (versão da tarefa `1.1`)

1. **Resposta:** só clique (computador) ou toque (celular/tablet) na opção. As teclas F e J foram retiradas, e as indicações de tecla sumiram das caixas. A coluna `resposta` passa a ser `esquerda` / `direita`; `modo_resposta` indica `mouse` ou `toque`.
2. **Instrução** (texto do professor): "Nesta tarefa você fará uma série de escolhas que envolvem dinheiro. Imagine que você está em um jogo no estilo Banco Imobiliário ou Jogo da Vida; a cada rodada você receberá uma quantia e logo em seguida aparecerão duas opções que envolvem o valor recebido. Você deve optar por uma delas o mais rápido que puder. / As rodadas não são cumulativas, portanto, a decisão tomada em uma delas não está relacionada de nenhuma forma com as demais. / Antes de começar, você fará 2 rodadas de treino."
3. **Sequência da rodada:** intervalo de 500 ms (tela vazia, no lugar da cruz de fixação) → "Você recebeu R$ 50,00." (1500 ms) → dado rolando (1000 ms, apenas ilustrativo, sem efeito no valor) → opções até a resposta. O TR continua contado do aparecimento das opções.
4. **Linguagem das opções:** verbo no infinitivo e valores com centavos: "FICAR com R$ X,00" / "PERDER R$ Y,00". A legenda da aposta já usava o infinitivo ("ficar com tudo" / "perder tudo"). O debriefing foi ajustado da mesma forma.
5. **Antecipações:** toques ou cliques durante "Você recebeu…" e o dado.

**Atualização 02/12/2026 (versão `1.2`):** o dado foi substituído por um círculo de carregamento ("loading") cinza, girando por 1000 ms entre "Você recebeu R$ 50,00." e as opções. Antecipações passam a ser toques ou cliques durante "Você recebeu…" e o carregamento.
