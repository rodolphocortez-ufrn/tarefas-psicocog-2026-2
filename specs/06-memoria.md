# 06 — Memória: Fluência verbal semântica com restrições

- **Slug:** `memoria_fluencia`
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Memória.pdf` (só fundamentação) + `Memória II.pdf` (mesma fundamentação + ficha técnica + ficha de hipóteses). **Usar o Memória II**; o primeiro está contido nele.
- **Situação:** proposta elaborada, mas **não cabe no tempo** declarado, faltam o tempo de cada rodada e as listas de categorias e palavras bloqueadas, e a validação automática de "palavra válida" precisa de regra.

Legenda: **[DECIDIDO]** / **[SUGERIDO]** / **[PENDENTE]**.

## 1. Resumo

Em cada rodada aparece uma categoria (ex.: animais) e o participante digita o maior número possível de exemplares dentro de um tempo limite, uma palavra por vez (Enter). Três "momentos" de exigência:
- **M1 — acesso livre:** qualquer exemplar.
- **M2 — sem repetição:** não pode repetir palavra já digitada na rodada.
- **M3 — bloqueio:** uma lista de palavras bloqueadas aparece por 4 s antes da rodada; não pode usá-las nem repetir.

## 2. Desenho [DECIDIDO]

`momento` (intra): M1 / M2 / M3. Categorias diferentes em cada rodada.

## 3. Ensaios

- Grupo: 3 treino (1 por momento, com feedback) + 18 principais (6 por momento), ordem aleatória e contrabalanceada; duração declarada 3–4 min.
- **[SUGERIDO]** 3 treino curtos (15 s) + 9 principais (3 por momento) de **20 s** cada, em blocos por momento (M1 → M2 → M3) **ou** intercalados (ver P4). Categorias distribuídas entre os momentos por 3 listas contrabalanceadas (quadrado latino), para que o momento não fique confundido com a dificuldade da categoria. Duração ~5 min.

## 4. Estímulos

- Fixação 500 ms → (M3: lista bloqueada por 4000 ms **[DECIDIDO]**) → categoria + cronômetro regressivo + campo de texto.
- **[PENDENTE]** 12 categorias (3 treino + 9) e, para cada categoria que possa cair no M3, uma lista de palavras bloqueadas (sugestão: 4 palavras, exemplares frequentes da categoria).
- Categorias abertas e de tamanho parecido (animais, frutas, profissões, objetos da cozinha, peças de roupa, instrumentos musicais…). Evitar categorias fechadas como "meses do ano" (ver P3).

## 5. Resposta [DECIDIDO]

Digitar uma palavra + Enter (ou botão "Enviar"); a palavra entra numa lista visível? **[PENDENTE]** — ver P5.

## 6. Instruções ao participante [DECIDIDO, ajustar ao número final de rodadas]

> "Nesta tarefa, aparecerá um tema ou categoria na tela (ex.: profissões ou animais). Você terá um tempo delimitado para digitar palavras válidas relacionadas a esse tema e pressionar Enter. ATENÇÃO às regras de cada momento: No Momento 1, qualquer palavra válida relacionada ao tema é aceita. No Momento 2, você não pode repetir nenhuma palavra que já tenha digitado naquela rodada. No Momento 3, uma lista de palavras bloqueadas aparecerá por 4 segundos no início da rodada — memorize-as, pois você não poderá digitar nenhuma delas nem repetir palavras que já tiver usado durante a rodada. Responda o mais rápido e corretamente possível dentro do tempo limite."

## 7. Registro

Aqui **cada linha é uma palavra digitada** (não uma rodada).
Colunas extras: `rodada`, `momento`, `categoria`, `lista_contrabalanceamento`, `palavras_bloqueadas`, `palavra` (como digitada), `palavra_normalizada` (minúsculas, sem acento, sem espaços extras), `ordem_na_rodada`, `tr_desde_inicio_ms`, `intervalo_desde_anterior_ms`, `repetida` (1/0), `bloqueada` (1/0), `fora_do_tempo` (1/0).
`correto` = 1 se não repetida, não bloqueada e dentro do tempo; a validade semântica ("é mesmo um animal?") é codificada depois, na análise (ver P6).

## 8. Hipóteses e análise prevista

- Grupo: TR M1 < M2 < M3 (respostas mais lentas conforme aumentam as restrições).
- Medidas: latência da 1ª palavra, intervalo médio entre palavras e **número de palavras válidas por rodada** (medida clássica de fluência, que o grupo não listou; ver P7).
- Análise: média por participante × momento → ANOVA de medidas repetidas / Friedman + post-hoc.

## 9. Pendências

| # | Tipo | Problema | Sugestão padrão |
|---|---|---|---|
| P1 | **bloqueante** | Tempo de cada rodada não definido, e 21 rodadas não cabem em 3–4 min (mesmo com 15 s cada, passam de 6 min). | 9 principais × 20 s + 3 treino × 15 s ≈ 5 min. |
| P2 | **bloqueante** | Faltam as categorias e as listas bloqueadas. | O grupo envia 12 categorias + 4 bloqueadas para cada uma. |
| P3 | orientação ao grupo | "Meses do ano" é uma categoria fechada e aprendida em ordem: vira recordação serial, com teto de 12. | Usar só categorias abertas. |
| P4 | **decisão do professor** | Momentos intercalados aleatoriamente obrigam a trocar de regra a cada rodada (o que acrescenta custo de alternância); em blocos, o momento fica confundido com a ordem (cansaço/prática). | Blocos M1 → M2 → M3, com a limitação registrada no pôster (como no Cronoscópio). |
| P5 | **decisão do grupo** | As palavras já digitadas ficam visíveis na tela? Se ficarem, o M2 deixa de exigir memória de trabalho (o argumento central da hipótese do M2). | Não mostrar; mostrar só um contador de palavras. |
| P6 | **bloqueante (regra)** | "Erro de categoria" não dá para validar automaticamente com segurança sem um dicionário por categoria. | O sistema verifica automaticamente repetição, bloqueio e tempo; validade semântica é codificada depois, por 2 pessoas do grupo. |
| P7 | orientação ao grupo | No M1, na prática ninguém repete palavras espontaneamente, então M1 e M2 tendem a ser quase idênticos. Diferença esperada pequena. | Manter (resultado nulo também se discute) ou fundir M1 e M2 num só momento. |
| P8 | menor | Normalização (plural, acento, maiúsculas) para decidir "repetida/bloqueada". | Comparar a `palavra_normalizada` (minúsculas, sem acento, sem "s" final). |
