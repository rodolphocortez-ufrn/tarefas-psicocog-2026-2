# 03 — Funções Executivas: Go/No-Go em quatro etapas (versão 2)

- **Slug:** `fe_gonogo`
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Funções Executivas.pdf` (fundamentação + tabela da tarefa + ilustrações das 4 etapas + hipóteses)
- **Versão:** 2 (revisão do professor, 30/11 e 01/12/2026). Substitui a versão original.
- **Situação:** todos os itens bloqueantes foram resolvidos. Restam duas pendências menores, **não bloqueantes**, com padrão definido (P7 e P8, seção 9). Status proposto: **PRONTA_PARA_GERAR**.

Legenda: **[DECIDIDO]** definido pelo professor (ou pelo grupo, quando indicado) / **[SUGERIDO]** proposta que ainda aguarda aceite explícito / **[PENDENTE]** o que falta.

---

## 1. Resumo

Responder (barra de espaço / toque) aos estímulos "Go" e segurar a resposta nos "No-Go". Quatro etapas em ordem fixa, com regras cada vez mais exigentes. Antes da tarefa, há um filtro de percepção de cores (seção 3.3). **[DECIDIDO]**

**Texto do grupo (Resumo):** "O experimento busca avaliar a capacidade de concentrar, manter a atenção e emitir respostas o mais rápido possível em condição de automatização (go) enquanto inibe a resposta diante um estímulo inesperado (no-go)."

**Paradigma:** Go/No-Go, para avaliar o controle inibitório da resposta motora (proposta do grupo). **[DECIDIDO pelo grupo]**

**Construtos associados a cada etapa [DECIDIDO]:**
- Etapas 1–2: controle inibitório (resposta prepotente e conflito).
- Etapa 3: atenção seletiva por cor e contagem sob carga de memória operacional.
- Etapa 4: a mesma carga, mais flexibilidade (reversão de regra e inibição da regra anterior).
- Não afirmar "atualização" no sentido de n-back (Miyake et al., 2000) para as etapas 3–4; usar "demanda de atualização da memória operacional" (ver P9).

**Fundamentação do grupo (resumo):** funções executivas (componentes frio e quente); atualização, alternância e inibição como habilidades fundamentais (Miyake e Friedman); modelos de Luria (três unidades funcionais), Norman e Shallice (Sistema Atencional Superior, 1980) e Stuss e Benson (Modelo Tripartido, 1986); cronometria mental de Donders como base do estudo do tempo de reação.

---

## 2. Etapas

Ordem fixa 1 → 2 → 3 → 4 **[DECIDIDO]** (as regras se apoiam umas nas outras).

| Etapa | Estímulo | Go | No-Go |
|---|---|---|---|
| 1 | círculo verde ou vermelho | círculo verde | círculo vermelho |
| 2 | círculo com borda; centro e borda verdes ou vermelhos | **borda** verde (qualquer centro) | **borda** vermelha (qualquer centro) |
| 3 | número-alvo preto (0–6) + fileira de 6 algarismos (0–6) verdes ou vermelhos | alvo = quantidade de algarismos **verdes** | alvo ≠ quantidade de algarismos verdes |
| 4 | idem | alvo = quantidade de algarismos **vermelhos** | alvo ≠ quantidade de algarismos vermelhos |

**Texto original do grupo, por etapa [DECIDIDO pelo grupo]:**

1. "Na primeira etapa, aparecerá na tela um círculo que pode ser verde ou vermelho. Quando o círculo for verde, a barra de espaço deve ser pressionada; quando o círculo for vermelho, nenhuma tecla deve ser pressionada."
2. "Na segunda etapa, aparecerá na tela um círculo que pode ser verde ou vermelho, porém, esse círculo terá uma borda, que também pode ser verde ou vermelha. Quando a borda for verde (independente da cor do círculo), a barra de espaço deve ser pressionada; quando a borda for vermelha (independente da cor do círculo), nenhuma tecla deve ser pressionada."
3. "Na terceira etapa, aparecerão na tela um algarismo preto destacado (que varia de 0 - 6) e um conjunto de seis algarismos (que variam de 0 - 6 e entre verde e vermelho). Quando o algarismo preto corresponder à quantidade de números verdes do conjunto, a barra de espaço deve ser pressionada; quando não corresponder, nenhuma tecla deve ser pressionada."
4. "Na quarta etapa, aparecerão na tela um algarismo preto destacado (que varia de 0 - 6) e um conjunto de seis algarismos (que variam de 0 - 6 e entre verde e vermelho). Quando o algarismo preto corresponder à quantidade de números vermelhos do conjunto, a barra de espaço deve ser pressionada; quando não corresponder, nenhuma tecla deve ser pressionada."

**Esclarecimentos de implementação [DECIDIDO]:**
- Nas etapas 3–4, a contagem é de **quantos algarismos** têm a cor indicada, não a soma dos valores deles. As instruções devem dizer isso.
- Cada algarismo da fileira é verde ou vermelho, portanto `qtd_vermelhos = 6 − qtd_verdes`.
- Os algarismos da fileira (0–6) são aleatórios, como nas ilustrações do grupo; mencionar como possível fonte de interferência ("Stroop numérico") no pôster.

**Ilustrações do grupo (descrição por extenso):**
- Ensaio 1: dois círculos de cor uniforme, um verde e um vermelho.
- Ensaio 2: quatro círculos: verde sem borda distinta (centro e borda verdes), vermelho com borda verde, verde com borda vermelha, vermelho sem borda distinta (centro e borda vermelhos).
- Ensaio 3: dois exemplos. Alvo **4** com fileira **2 6 0 5 3 2** (verdes: 2, 6, 5, 3; vermelhos: 0, 2): 4 verdes, logo Go. Alvo **3** com fileira **4 1 0 0 3 2** (verdes: 4, 1, 0, 3; vermelhos: 0, 2): 4 verdes, logo No-Go.
- Ensaio 4: dois exemplos. Alvo **2** com fileira **1 1 4 1 4 1** (vermelho apenas o quarto algarismo): 1 vermelho, logo No-Go. Alvo **5** com fileira **6 6 0 0 3 1** toda vermelha: 6 vermelhos, logo No-Go.
- As cores lidas das imagens do PDF devem ser conferidas no arquivo original ao gerar as telas de instrução.

---

## 3. Ensaios e temporização

### 3.1 Quantidades e tempos **[DECIDIDO]**

| Etapa | N | Go / No-Go | Exibição | Intervalo | Treino |
|---|---|---|---|---|---|
| 1 | 60 | 45 / 15 (75% Go) | 400 ms | 1000–1500 ms aleatório | 6, com feedback |
| 2 | 48 | 36 / 12 (75% Go) | 400 ms | 1000–1500 ms aleatório | 6, com feedback |
| 3 | 35 | 21 / 14 (60% Go) | até responder ou 3000 ms | 1000–1500 ms aleatório | 4, com feedback |
| 4 | 35 | 21 / 14 (60% Go) | até responder ou 3000 ms | 1000–1500 ms aleatório | 4, com feedback |

**Texto original do grupo (Estímulos):** "Os estímulos serão visualmente simples, no centro na tela será exibido por 400 ms (o estímulo go ou no-go) com um intervalo inter-estímulo aleatório de 1000 à 1500 ms." O professor manteve os 400 ms e o intervalo de 1000–1500 ms para as etapas 1–2 e alterou a exibição das etapas 3–4 (ver P2).

**Treino:** com feedback curto de acerto/erro após cada ensaio de treino, seguido da tela "O treino acabou, agora começa para valer" (base). Em cada etapa, o treino vem depois da tela de instrução da etapa.

**Intervalo:** contado do fim do estímulo ao início do próximo. Durante o intervalo fica visível uma **cruz de fixação "+" cinza** no centro (nas etapas 3–4, no centro do conjunto alvo + fileira). Não há fixação extra de 500 ms. **[DECIDIDO]**

**Janela de resposta nas etapas 1–2:** do início do estímulo até o início do próximo (exibição + intervalo). Teclas antes do estímulo contam como `antecipacoes`. **[DECIDIDO]**

**Etapas 3–4:** o estímulo some ao responder; num No-Go correto o estímulo fica os 3000 ms completos. `sem_resposta = 1` quando não há resposta na janela (num No-Go isso é acerto, `correto = 1`; num Go é omissão). **[DECIDIDO]**

### 3.2 Composição e sequência dos ensaios **[DECIDIDO]**

**Etapa 1.** Sequência pseudoaleatória, sem dois No-Go seguidos, com comprimentos de sequência de Go antes de cada No-Go variando de 1 a 7 (cada comprimento aparece ao menos uma vez; média ≈ 3). Isso é necessário para testar H1.

**Etapa 2.** Mesma regra de sequência da etapa 1. Composição:
- Go: 18 com borda verde e centro verde (congruente) + 18 com borda verde e centro vermelho (incongruente).
- No-Go: 6 com borda vermelha e centro vermelho (congruente) + 6 com borda vermelha e centro verde (incongruente).

**Etapas 3–4.** 5 ensaios por valor de `numero_alvo` (0–6): 3 Go e 2 No-Go por valor. Cada fileira tem 6 algarismos (0–6, aleatórios), cada um verde ou vermelho. A ordem dos ensaios é pseudoaleatória.
- **Etapa 3, No-Go:** o alvo difere da contagem de verdes em ±1 ou ±2, equilibrados o máximo possível (7 + 7) e dentro de 0–6.
- **Etapa 4, No-Go:** 7 ensaios de **perseveração** (alvo = `qtd_verdes`, com `qtd_verdes ≠ 3`, para que as regras da etapa 3 e da etapa 4 discordem) e 7 ensaios "outros" (alvo diferente de `qtd_verdes` e de `qtd_vermelhos`, com distância ±1 ou ±2 da contagem de vermelhos equilibrada). Nos ensaios de perseveração, a distância do alvo à contagem de vermelhos é determinada pela contagem (2, 4 ou 6) e é registrada em `distancia_alvo`.

### 3.3 Filtro de percepção de cores **[DECIDIDO]**

Tela entre a checagem de dispositivo e as instruções.
- Texto neutro **[SUGERIDO]**: "Esta tarefa usa as cores verde e vermelho. Vamos conferir se você as distingue bem."
- Exibe 4 quadrados, um por vez (2 verdes e 2 vermelhos, em ordem aleatória), com os **mesmos hex da tarefa**. Após cada um, o participante clica em "Verde" ou "Vermelho".
- **Critério:** acertar as 4. Quem errar qualquer uma é interrompido e vai à tela de agradecimento. Texto **[SUGERIDO]**: "Obrigado! Esta tarefa depende da distinção entre verde e vermelho, por isso não poderá continuar."
- Cada participante barrado envia **uma única linha** (colunas comuns + `filtro_cor = reprovado`, `bloco = filtro_cor`, sem ensaios). Os aprovados têm `filtro_cor = aprovado` em todas as linhas. A quantidade de filtragens sai dessa coluna.
- Tentativa única (ver P7).

### 3.4 Sequência de um ensaio **[DECIDIDO]**

Etapas 1–2:
1. Cruz de fixação "+" visível durante o intervalo (1000–1500 ms, sorteado por ensaio).
2. O estímulo aparece no centro por 400 ms; a cruz some. O TR é medido do primeiro quadro em que o estímulo aparece (`requestAnimationFrame`) até o evento de resposta (`keydown`/`pointerdown`), com `performance.now()`, em ms, arredondado a 1 casa.
3. Volta à cruz (próximo intervalo). Respostas durante o estímulo ou no intervalo seguinte contam para o ensaio atual (janela de resposta); teclas antes do estímulo contam como `antecipacoes`. Ignorar `event.repeat`.

Etapas 3–4:
1. Cruz de fixação durante o intervalo (1000–1500 ms).
2. O alvo (preto) e a fileira de 6 algarismos aparecem juntos e ficam até a resposta ou 3000 ms.
3. Sem resposta em 3000 ms: `sem_resposta = 1`, `tr_ms` vazio. Volta ao intervalo.

`resposta_muito_rapida = 1` se TR < 150 ms (só sinaliza, não exclui).

### 3.5 Duração **[SUGERIDO]**

- **Texto do grupo:** "O teste em si deve ter duração média de três a quatro minutos."
- **Estimativa revista:** blocos experimentais ≈ 8 min (as etapas 3–4 pesam porque cada No-Go correto dura 3 s); sessão completa, com filtro, instruções e treino, ≈ 11–12 min. O consentimento deve informar "cerca de 12 minutos". Confirmar cronometrando uma sessão completa na validação.
- Alternativas se o tempo em sala for restrito: reduzir o limite de 3000 ms ou as etapas 3–4 para 28 ensaios (4 por valor de alvo).

---

## 4. Estímulos **[DECIDIDO]**

- Círculos: Ø 160 px; borda 18 px; verde `#22A55B`, vermelho `#E04848`. As ilustrações do grupo têm tons mais claros (pastéis); usar os hex saturados da spec, conforme a base.
- Etapas 3–4: número-alvo preto, 72 px, acima; fileira de 6 algarismos, 40 px, abaixo (como na ilustração).
- Fixação: "+" cinza no centro durante o intervalo.
- Os quadrados do filtro de cores usam exatamente os mesmos hex.
- Na validação, conferir a legibilidade dos algarismos de 40 px em fundo claro; se insuficiente, escurecer o verde apenas nos algarismos e registrar em `STATUS.md`.
- Layout responsivo; botões de resposta com no mínimo 48 px de altura em telas de toque (no filtro de cores, os botões "Verde" e "Vermelho").

---

## 5. Resposta **[DECIDIDO]**

Barra de espaço no computador; em celular, toque em qualquer ponto da tela.

**Texto do grupo:** "O participante responde apertando a barra de espaço no computador. Caso a atividade seja adaptada para celulares, o participante deve clicar na tela."

**Medidas registradas, texto do grupo:** "O teste deverá medir o tempo (em segundos) no qual o teste é concluído, o tempo médio (em milissegundos) de resposta a cada estímulo e a precisão (ou acurácia), que seria o número de acertos de acordo com aquilo que foi orientado para o teste."

**Como ficam as medidas [DECIDIDO]:** tempo por etapa e total calculados dos ensaios, separados do tempo de instrução; TR por ensaio (a média sai na análise); precisão como taxa de omissão, taxa de comissão e d′ (seção 8).

---

## 6. Instruções ao participante

**Texto genérico do grupo [DECIDIDO pelo grupo]:** "O participante deve pressionar a barra de espaço ou clicar na tela o mais rápido possível de acordo com as instruções específicas de cada etapa do teste (go). NÃO pressionar a barra de espaço quando a situação não corresponder às instruções (no-go)."

**Forma para o participante:** "Pressione a barra de espaço ou toque na tela o mais rápido possível quando [regra Go]. NÃO pressione quando [regra No-Go]."

Uma tela de instrução antes de cada etapa, com a regra e a ilustração da própria etapa **[DECIDIDO]**. Redação por etapa **[SUGERIDO]**:

- **Etapa 1:** Go = círculo verde; No-Go = círculo vermelho.
- **Etapa 2:** Go = **borda** verde; No-Go = **borda** vermelha; ignore a cor do centro.
- **Etapa 3:** Go = o número preto é igual à **quantidade de algarismos verdes**; No-Go = não é igual. Conte quantos algarismos são verdes, não some os valores.
- **Etapa 4:** Go = o número preto é igual à **quantidade de algarismos vermelhos**; No-Go = não é igual. A regra mudou: agora conte os vermelhos.

**Consentimento e dados sociodemográficos:** padrão da base. Sem campos extras. O filtro de cores (seção 3.3) é a única verificação adicional.

**Encerramento:** agradecimento. Debriefing em aberto (P8).

---

## 7. Registro (colunas extras)

Colunas comuns da base, na ordem da base, seguidas das extras abaixo (todas em `snake_case`, sem acento). **[DECIDIDO]**

| coluna | conteúdo |
|---|---|
| `filtro_cor` | aprovado / reprovado (reprovado: linha única, sem ensaios) |
| `etapa` | 1–4 |
| `tipo_estimulo` | go / nogo |
| `cor_centro` | verde / vermelho (etapas 1–2) |
| `cor_borda` | verde / vermelho (etapa 2) |
| `numero_alvo` | 0–6 (etapas 3–4) |
| `sequencia_digitos` | os 6 algarismos da fileira, na ordem (etapas 3–4) |
| `cores_digitos` | cor de cada algarismo, ex.: `VVRVVR` (V = verde, R = vermelho) |
| `qtd_verdes` | contagem de algarismos verdes (etapas 3–4) |
| `qtd_vermelhos` | contagem de algarismos vermelhos (etapas 3–4) |
| `distancia_alvo` | \|alvo − contagem da regra da etapa\| (etapas 3–4) |
| `tipo_nogo` | perseveracao / outro (só etapa 4) |
| `n_go_precedentes` | Go seguidos antes deste ensaio (etapas 1–2) |
| `erro_comissao` | 1 = respondeu num No-Go |
| `erro_omissao` | 1 = não respondeu num Go |
| `erro_perseveracao` | 1 = respondeu num No-Go de perseveração (etapa 4) |

**Uso das colunas comuns [DECIDIDO]:**
- `condicao`: etapa 1 = `go` / `nogo`; etapa 2 = `congruente` / `incongruente` (cor do centro igual ou diferente da borda); etapas 3–4 = `go` / `nogo`.
- `estimulo`: descrição textual (ex.: "circulo verde"; "centro vermelho, borda verde"; "alvo 4, fileira 260532").
- `resposta`: `espaco`, `toque` ou `nenhuma`. `resposta_correta`: `responder` ou `nao_responder`. `correto`: 1 se respondeu num Go ou não respondeu num No-Go.
- `bloco`: `filtro_cor`, `etapa_1`… `etapa_4`. `tipo_ensaio`: treino / experimental. Os ensaios de treino também são enviados.

Por sessão (calcular na análise, não precisa de coluna): duração total de cada etapa e do teste, separada do tempo de instrução.

---

## 8. Hipóteses do grupo e análise prevista

| H | Texto do grupo | Fundamentação do grupo | Como fica testável |
|---|---|---|---|
| H1 | "No ensaio 1, quanto maior for a sequência do estímulo "Go", ou seja, a quantidade de aparições do círculo verde, maior serão as chances de quando aparecer o estímulo 'No-Go' o participante irá ter um aumento no seu tempo de reação médio." | "No paradigma Go/No-Go, a apresentação frequente do estímulo Go estabelece um padrão de resposta automático e prepotente (hábito de responder). A apresentação do estímulo No-Go exige a supressão dessa tendência automática. O paradigma avalia, portanto, a inibição de resposta prepotente." | Num No-Go correto não há TR. **Duas leituras [DECIDIDO]:** (a) probabilidade de erro de comissão em função de `n_go_precedentes` (regressão logística / modelo misto); (b) TR dos Go em função de `n_go_precedentes` (prepotência: Go cada vez mais rápidos). **Avisar o grupo** da reformulação. |
| H2 | "No ensaio 2, o participante demonstrará maior tempo de reação e maior incidência de impulsividade (pressionar a tecla Go) quando o círculo central for verde e a borda for vermelha." | "O círculo central verde atua como um estímulo visual distrator fortemente associado ao comportamento automático de "Go" (desenvolvido no ensaio 1). A inibição dessa tendência exige a atuação eficiente do controle inibitório para suprimir a informação central irrelevante e focar unicamente no critério da borda." | Comissão: No-Go incongruente (centro verde) vs congruente (centro vermelho). TR: Go incongruente (centro vermelho) vs congruente (centro verde). |
| H3 | "No ensaio 3, com o aumento da demanda atencional, os tempos médios de resposta serão significativamente maiores e haverá mais erros à medida que o número destacado exigir varredura visual de vários elementos." | "Haverá uma sobrecarga na memória operacional devido à atualização, pois a tarefa exige a atuação simultânea da memória operacional para contar e atualizar os algarismos de cor verde, enquanto o participante inibe a interferência dos elementos de cor vermelha." | TR e erro em função de `numero_alvo` / `qtd_verdes` (modelo misto), com `distancia_alvo` como covariável nos erros. |
| H4 | "No ensaio 4, a alternância de cor do verde para o vermelho gerará tempos médios de resposta significativamente maiores, principalmente nas primeiras tentativas, e a taxa de erros será maior do que na 3.ª etapa." | "O comando do ensaio 4 exige flexibilidade cognitiva do participante ao demandar a inversão do foco atencional e a inibição do comportamento anteriormente desenvolvido. Isso requererá maior tempo e concentração do que na etapa anterior, afetando, consequentemente, o seu rendimento." | Etapa 3 vs 4 (pareado); efeito de `ensaio_no_bloco` (primeiros 5 vs últimos 5 ensaios); **erros de perseveração** nos primeiros ensaios da etapa 4. Limitação: ordem fixa confunde custo de troca com fadiga/prática (discutir no pôster). |

**Medidas de desempenho por participante e etapa [DECIDIDO]:** taxa de omissão, taxa de comissão e **d′** (com correção log-linear nos extremos: somar 0,5 aos acertos e erros), TR médio e desvio-padrão dos Go corretos.

**Por que d′:** com 75% de Go, quem aperta sempre acerta 75% e tem inibição nula. O d′ separa a sensibilidade (distinguir Go de No-Go) do viés (tendência a responder).

**Separar custo de troca de fadiga (H4):** comparar os primeiros 5 com os últimos 5 ensaios de cada etapa. Custo concentrado no início sugere troca de regra; custo constante ou crescente sugere fadiga.

---

## 9. Pendências

| # | Tipo | Problema | Situação |
|---|---|---|---|
| P1 | bloqueante (original) | Número de ensaios e proporção Go/No-Go não definidos. | **Resolvida.** Seção 3.1: 60 / 48 / 35 / 35 ensaios; 75% Go nas etapas 1–2, 60% nas etapas 3–4. |
| P2 | bloqueante (original) | Etapas 3–4 com exibição de 400 ms: impossível contar 6 algarismos por cor nesse tempo. | **Resolvida.** Exibição até responder, com limite de 3000 ms. |
| P3 | decisão do grupo (original) | H1 fala em TR no No-Go, que não existe quando a pessoa acerta. | **Resolvida** (a comunicar ao grupo). Reformulada como erro de comissão e TR dos Go em função de `n_go_precedentes`. |
| P4 | menor (original) | Algarismos da fileira (0–6) podem interferir na contagem. | **Resolvida.** Algarismos aleatórios mantidos, como nas ilustrações; mencionar como possível fonte de interferência. |
| P5 | menor (original) | "Tempo em segundos no qual o teste é concluído" mistura velocidade com tempo de leitura das instruções. | **Resolvida.** Duração por etapa calculada dos ensaios, separada do tempo de instrução. |
| P6 | nota para o pôster (original) | A fundamentação liga o Go/No-Go a Luria e à cronometria de Donders; a "reação c" de Donders já era um Go/No-Go. | **Resolvida como nota.** Reescrever "desenvolvido por Luria" (Donders, 1868, descreveu a reação c; Luria usou tarefas inibitórias em neuropsicologia). Acrescentar referências: Donders (1868/1969, *Acta Psychologica*, 30), Miyake et al. (2000, *Cognitive Psychology*, 41), Wessel (2018). Não afeta a implementação. |
| P7 | menor, **não bloqueante** | O participante barrado no filtro de cores pode tentar de novo? | **Em aberto [PENDENTE].** Padrão adotado: **não** (tentativa única). |
| P8 | menor, **não bloqueante** | Haverá debriefing? | **Em aberto [PENDENTE].** Padrão adotado: agradecimento + uma frase ("a tarefa avalia atenção e controle de respostas"), sem hipóteses. |
| P9 | nota para o pôster | Rótulos de construto das etapas 3–4. | **Resolvida como nota.** Etapas 1–2 = inibição; 3 = atenção seletiva + memória operacional; 4 = flexibilidade. Não afirmar "atualização" no sentido de n-back. |
| P10 | novo | Daltonismo: verde e vermelho são a única pista de decisão. | **Resolvida.** Filtro de escolha forçada com 4 quadrados (seção 3.3), registrando `filtro_cor`. |
| P11 | novo | Ordem fixa confunde custo de troca com fadiga/prática. | **Resolvida como limitação.** Ordem fixa mantida; análise dos primeiros vs últimos ensaios; discutir no pôster. |

---

## 10. Histórico de alterações (em relação à versão original)

1. **Ensaios (P1):** definidos N e proporção por etapa; os valores sugeridos na original (40 / 40 / 20 / 20) foram substituídos por **60 / 48 / 35 / 35**, com Go/No-Go 45/15, 36/12, 21/14 e 21/14.
2. **Exibição nas etapas 3–4 (P2):** de 400 ms para "até responder ou 3000 ms".
3. **Composição dos ensaios:** etapa 1 com sequências de Go de 1 a 7 e sem dois No-Go seguidos; etapa 2 com composição congruente/incongruente (18+18 Go, 6+6 No-Go); etapas 3–4 com 5 ensaios por valor de alvo (3 Go + 2 No-Go) e No-Go com distância ±1/±2 equilibrada.
4. **Etapa 4:** 7 No-Go de perseveração (alvo = `qtd_verdes`, `qtd_verdes ≠ 3`) e 7 "outros".
5. **Novo filtro de percepção de cores** (seção 3.3) com critério de 4 acertos em 4 e registro em `filtro_cor`; incluída a tela de agradecimento para barrados.
6. **Cruz de fixação** "+" cinza durante o intervalo, sem fixação extra de 500 ms.
7. **Novas colunas:** `filtro_cor`, `cores_digitos`, `distancia_alvo`, `tipo_nogo`, `erro_perseveracao`. Definido o uso de `condicao` (go/nogo; congruente/incongruente) e das demais colunas comuns.
8. **H1 reformulada** (comissão e TR dos Go em função de `n_go_precedentes`); H2–H4 refinadas com o que fica testável; análise por d′, taxas de omissão e comissão, e primeiros vs últimos ensaios.
9. **Rótulos de construto** das etapas 1–4 revistos; nota sobre a atribuição histórica a Luria/Donders e novas referências sugeridas.
10. **Duração:** estimativa revista de ~5 min (original) para ≈ 8 min de blocos e ≈ 11–12 min de sessão; consentimento informará "cerca de 12 minutos".
11. **Estímulos:** hex saturados mantidos em vez dos pastéis das ilustrações; legibilidade dos algarismos de 40 px a conferir na validação.
12. **Pendências:** P1–P6 originais marcadas como resolvidas; P7 e P8 em aberto (não bloqueantes, com padrão); P9–P11 acrescentadas.
13. **Status:** de "precisa de correção antes de gerar" para **PRONTA_PARA_GERAR**.
14. **Material do grupo** (textos de etapas, instruções, medidas, duração, hipóteses e fundamentações) reproduzido por extenso neste documento.

---

## 11. Arquivos complementares

- `Funções Executivas.pdf` (enviado como `587e54c8-Funcoes_Executivas.pdf`, 6 páginas): fundamentação, referências, tabela da tarefa, quatro ilustrações e tabela de hipóteses.
  - Ilustração demonstrativa do Ensaio 1 (página 5): dois círculos, um verde e um vermelho.
  - Ilustração demonstrativa do Ensaio 2 (página 5): quatro círculos com e sem borda de cor diferente.
  - Ilustração demonstrativa do Ensaio 3 (página 5): dois exemplos de alvo + fileira de 6 algarismos coloridos.
  - Ilustração demonstrativa do Ensaio 4 (página 6): dois exemplos de alvo + fileira de 6 algarismos coloridos.
  - As ilustrações estão embutidas no PDF; não existem como arquivos de imagem separados. Descritas por extenso na seção 2.
- `ESPECIFICACAO.md` (versão original da spec 03, enviada como `8a024149-ESPECIFICACAO.md`).
- `AGENTS.md`, `BASE-TECNICA.md` e `VALIDACAO.md` (regras de geração, base técnica e checklist de validação do projeto).


---

## Adendo 02/12/2026 — ajustes do professor (versão da tarefa `1.1`)

1. **Resposta só por clique ou toque** em qualquer ponto da tela; a barra de espaço deixou de valer. `resposta` = `clique` / `toque` / `nenhuma`.
2. **Etapas 1 e 2:** o estímulo fica na tela até o clique/toque ou até **2 s** (antes: 400 ms + janela até o próximo estímulo). Cruz cinza no intervalo de 1000–1500 ms; cliques no intervalo contam como antecipações.
3. **Etapa 2:** linha preta (3 px) entre a moldura e o núcleo, por dentro da moldura, mantendo as proporções (Ø 160 px, moldura 18 px). Regra e métricas mantidas. A instrução passou a dizer "moldura".
4. **Etapas 1 e 2 equilibradas:** 36 ensaios cada, 18 Go e 18 No-Go, ordem aleatória por participante sem mais de 3 iguais seguidos. Etapa 2: 9 de cada combinação moldura × núcleo. Treino: 6 ensaios (3 Go, 3 No-Go). `n_go_precedentes` continua gravado.
   - Observação para a análise e o pôster: com 50% de Go, a tendência automática de responder fica bem mais fraca do que com 75%. As comissões devem diminuir, e a H1 (efeito das sequências de Go) perde força, porque agora as sequências de Go são curtas (no máximo 3).
5. **Etapa 3:** sem mudança de desenho (35 ensaios, 21 Go / 14 No-Go, até 3 s), só a resposta por clique/toque.
6. **Etapa 4 — regra mista** (substitui a "contar vermelhos" em bloco):
   - Instrução: "Você deve continuar fazendo da mesma maneira que a etapa passada, ou seja, se o algarismo preto corresponder ao número de algarismos verdes, você deve clicar (tocar). Contudo, quando o algarismo preto aparecer dentro de um quadrado preto, você deve mudar a regra e verificar se o algarismo preto corresponde à quantidade de algarismos de cor vermelha." (corrigida a repetição "continuar fazendo continuar fazendo"). Três exemplos ilustrados.
   - Quadrado preto = contorno preto em volta do algarismo-alvo (o algarismo continua preto e visível).
   - 36 ensaios: 18 sem quadrado (contar verdes) e 18 com quadrado (contar vermelhos); em cada regra, 9 Go e 9 No-Go. Nos No-Go de cada regra: 5 de **regra trocada** (o alvo bate com a contagem da outra cor: `perseveracao` na regra dos vermelhos, `intrusao` na dos verdes) e 4 `outro` (±1/±2).
   - **Ordem e algarismos iguais para todos** (sorteio com semente fixa). Treino: 6 ensaios (3 de cada regra, incluindo 1 de perseveração e 1 de intrusão), com feedback.
   - Novas colunas: `regra_ensaio` (verdes/vermelhos, também na etapa 3), `quadrado` (1/0), `troca_regra` (1 quando a regra muda em relação ao ensaio anterior, para o custo de troca), `erro_regra_trocada` (respondeu num No-Go de regra trocada). `condicao` na etapa 4 = `regra_verdes` / `regra_vermelhos`; `distancia_alvo` usa a contagem da regra do ensaio.
7. Duração anunciada: cerca de 10 minutos.

**Atualização 02/12/2026 (versão `1.2`):** nas etapas 1 e 2, o estímulo some sozinho após **1,2 s** (antes 2 s) se não houver clique/toque. Instrução da etapa 1: "O círculo some quando você clicar (tocar) ou depois de pouco mais de 1 segundo."
