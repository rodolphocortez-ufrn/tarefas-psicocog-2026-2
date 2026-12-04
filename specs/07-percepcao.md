# 07 — Percepção: Letras hierárquicas de Navon (precedência global)

- **Slug:** `percepcao_navon`
- **Versão da especificação:** v2 (01/12/2026)
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Percepção.pdf` (fundamentação + ficha de hipóteses + ficha técnica v1) + `Percepção II.pdf` (ficha técnica v2). **A ficha v2 substitui a v1.**
- **Situação:** as decisões de desenho (estímulos, ensaios, exposição, etapas, dispositivo) foram aceitas pelo professor em 01/12/2026 e estão marcadas [DECIDIDO]. Restam poucos itens de detalhe marcados [SUGERIDO] (seção 11), que o gerador deve seguir como padrão até o professor aceitá-los ou trocá-los. Nenhum [PENDENTE] bloqueante.

Legenda: **[DECIDIDO]** definido e aceito / **[SUGERIDO]** proposta que aguarda aceite / **[PENDENTE]** falta definir.

## 1. Resumo

Letras grandes (nível global) formadas por letras pequenas (nível local). O participante indica se há H ou O no nível pedido. Três etapas (ficha v2 do grupo) **[DECIDIDO]**:

1. **Global:** identificar todas as vezes que as letras H ou O aparecem **no nível global**.
2. **Local:** identificar todas as vezes que as mesmas letras aparecem **no nível local**.
3. **Qualquer nível:** identificar todas as vezes que as letras aparecem, **seja em nível local ou global**.

Paradigma de origem (ficha do grupo): Efeito de Precedência Global (Navon, 1977): características globais (uma imagem completa) são percebidas mais rápido do que as características locais (elementos constituintes).

As etapas 1 e 2 correspondem à atenção seletiva (precedência global e interferência). A etapa 3 corresponde à atenção dividida e é onde a hipótese principal do grupo é testada.

## 2. Desenho

- `etapa` (intra): global / local / qualquer **[DECIDIDO]**.
- **Ordem das etapas [DECIDIDO]:** a ordem das etapas 1 e 2 é sorteada por sessão (global → local ou local → global, 50/50). A etapa 3 é sempre a última. Registrar em `ordem_etapas` (`GL` ou `LG`).
- `tipo_estimulo` (intra) **[DECIDIDO]**: 4 tipos, conforme onde está o alvo:

| Tipo | Global | Local | Exemplo |
|---|---|---|---|
| G+L− | alvo | não-alvo | H feito de E |
| G−L+ | não-alvo | alvo | E feito de H |
| G−L− | não-alvo | não-alvo | E feito de S |
| G+L+ | alvo | alvo | H feito de O |

- **Alvos:** H, O. **Não-alvos:** E, S **[DECIDIDO]**. Nunca a mesma letra nos dois níveis.
- **Combinações permitidas (letra global "de" letra local) [DECIDIDO]:**

| Tipo | Combinações |
|---|---|
| G+L− | H de E, H de S, O de E, O de S |
| G−L+ | E de H, E de O, S de H, S de O |
| G−L− | E de S, S de E |
| G+L+ | H de O, O de H |

  Dentro de cada etapa, cada combinação de um mesmo tipo aparece o mesmo número de vezes (ver seção 3).

### Resposta correta por etapa [DECIDIDO]

| Tipo | Etapa 1 (global) | Etapa 2 (local) | Etapa 3 (qualquer) |
|---|---|---|---|
| G+L− | B (há) | N (não há) | B |
| G−L+ | N | B | B |
| G−L− | N | N | N |
| G+L+ | B | B | (não usado) |

## 3. Ensaios

Ficha do grupo (v2): "30 vezes por etapa" (a v1 dizia 50 no total). Duração estimada pelo grupo: 5 minutos.

**[DECIDIDO]** (substitui os 30 por etapa do grupo; ~5–6 min no total):

- **Etapas 1 e 2:** 32 ensaios cada, 8 de cada um dos 4 tipos, ordem aleatória dentro da etapa. Por combinação: G+L− 2 de cada (4 combinações); G−L+ 2 de cada (4); G−L− 4 de cada (2); G+L+ 4 de cada (2).
- **Etapa 3:** 32 ensaios: 8 G+L−, 8 G−L+ e 16 G−L− (50% "sim", 50% "não"), ordem aleatória. Por combinação: G+L− 2 de cada; G−L+ 2 de cada; G−L− 8 de cada. **G+L+ não entra na etapa 3.**
- **Treino:** 4 ensaios com feedback antes de cada etapa.
- **Total:** 96 experimentais + 12 de treino = 108 ensaios.

**[SUGERIDO] Composição do treino:** etapas 1 e 2: um ensaio de cada tipo (G+L−, G−L+, G−L−, G+L+). Etapa 3: 1 G+L−, 1 G−L+ e 2 G−L−. Feedback: "Correto" / "Errado" / "Sem resposta" (base, seção 2, item 5).

## 4. Estímulos

Ficha do grupo: "Imagem de uma letra formada por outras letras aparecendo em áreas aleatórias da tela."

**[DECIDIDO]**
- Letra global desenhada numa grade 5 × 7 com letras locais (35 posições); fonte monoespaçada, letras locais de ~16 px; letra global de ~110 × 150 px.
- Posição aleatória na tela a cada ensaio, dentro de uma área central restrita, de modo que o estímulo inteiro fique sempre visível.
- **Tempo de exposição: 200 ms**, seguido de tela vazia até a resposta.

**[SUGERIDO]**
- Área central da posição aleatória: centro ± 25% da largura e ± 25% da altura da janela.
- Matrizes 5 × 7 das letras globais (X = posição preenchida com a letra local; . = vazia):

```
H           O           E           S
X...X       .XXX.       XXXXX       .XXXX
X...X       X...X       X....       X....
X...X       X...X       X....       X....
XXXXX       X...X       XXXX.       .XXX.
X...X       X...X       X....       ....X
X...X       X...X       X....       ....X
X...X       .XXX.       XXXXX       XXXX.
```

## 5. Sequência do ensaio

**[DECIDIDO]** Fixação central 500 ms → estímulo 200 ms em posição aleatória → tela vazia até a resposta (limite 2000 ms; se estourar: `sem_resposta = 1`, `tr_ms` vazio) → intervalo 500 ms. TR medido a partir do primeiro quadro em que o estímulo aparece, até o `keydown` (base, seção 3).

## 6. Resposta

**[DECIDIDO]** Tecla **B** = há H ou O (no nível pedido); tecla **N** = não há.

**[ALTERADO 01/12/2026: liberado no celular, com botões "Tem H ou O" / "Não tem" na parte de baixo da tela; a tarefa será reformulada]** ~~Dispositivo: somente computador.~~ Em celular ou tablet, mostrar aviso e bloquear (letras locais pequenas e exposição de 200 ms inviabilizam a tarefa em tela pequena). Por isso não há botões de toque nesta tarefa.

## 7. Instruções ao participante

**[DECIDIDO]** Texto do grupo (ficha técnica v2), usado como instrução geral, sem alterar o sentido:

> "O participante deve apertar, o mais rápido que puder, a tecla B quando identificar uma das letras pedidas no nível indicado em cada fase e a tecla N quando não identificar."

Adaptação para o participante (segunda pessoa): "Aperte, o mais rápido que puder, a tecla B quando identificar uma das letras pedidas no nível indicado e a tecla N quando não identificar."

**[DECIDIDO]** Tela antes de cada etapa explicando o nível, dizendo explicitamente **"H ou O"** e mostrando um exemplo ilustrado. Na etapa 3, dizer que a letra pode estar em qualquer nível. Lembrar as teclas (B = há, N = não há).

**[SUGERIDO]** Textos das telas de etapa (português do Brasil, curtos):

- **Etapa 1 — Nível global.**
  "Você vai ver uma letra grande, formada por letras pequenas. Olhe para a letra GRANDE, o formato geral. Se a letra grande for H ou O, aperte B. Se não for, aperte N. Ignore as letras pequenas. A letra aparece por um instante, em lugares diferentes da tela. Responda o mais rápido que puder, sem errar."
  Exemplos ilustrados: H feito de E → B; E feito de H → N.
- **Etapa 2 — Nível local.**
  "Agora, olhe para as letras PEQUENAS que formam a letra grande. Se as letras pequenas forem H ou O, aperte B. Se não forem, aperte N. Ignore a letra grande. A letra aparece por um instante, em lugares diferentes da tela. Responda o mais rápido que puder, sem errar."
  Exemplos ilustrados: E feito de H → B; H feito de E → N.
- **Etapa 3 — Qualquer nível.**
  "Agora vale qualquer nível. Se H ou O aparecer na letra grande, nas letras pequenas ou nas duas, aperte B. Se nenhuma delas for H ou O, aperte N. A letra aparece por um instante, em lugares diferentes da tela. Responda o mais rápido que puder, sem errar."
  Exemplos ilustrados: H feito de E → B; E feito de H → B; E feito de S → N.
- **Fim do treino:** "O treino acabou. Agora começa para valer." (base, seção 2, item 5)

## 8. Registro (colunas extras)

Colunas comuns conforme a base (seção 4). Colunas extras, depois das comuns, nesta ordem **[DECIDIDO]**:

`etapa`, `ordem_etapas`, `letra_global`, `letra_local`, `tipo_estimulo`, `alvo_presente_no_nivel_pedido`, `pos_x`, `pos_y`, `exposicao_ms`, `largura_janela`, `altura_janela`, `dpr`

- `etapa`: `global`, `local` ou `qualquer`.
- `ordem_etapas`: `GL` ou `LG` (ordem sorteada das etapas 1 e 2).
- `letra_global`, `letra_local`: H, O, E ou S.
- `tipo_estimulo`: `G+L-`, `G-L+`, `G-L-` ou `G+L+` (grafia sem acento e sem o caractere "−").
- `alvo_presente_no_nivel_pedido`: 1/0. Etapa 1: alvo no global. Etapa 2: alvo no local. Etapa 3: alvo em qualquer nível.
- `pos_x`, `pos_y`: posição do centro do estímulo, em px, em relação à janela.
- `exposicao_ms`: 200 (valor efetivamente medido, se possível).
- `largura_janela`, `altura_janela`: `window.innerWidth` e `window.innerHeight`.
- `dpr`: `window.devicePixelRatio`.

**[SUGERIDO] Preenchimento das colunas comuns:**
- `tarefa` = `percepcao_navon`; `modo_resposta` = `teclado`; `bloco` = valor de `etapa`.
- `condicao` = valor de `tipo_estimulo`.
- `estimulo` = descrição textual, por exemplo "H de E".
- `resposta` e `resposta_correta` = `B` ou `N`; `correto` = 1/0.
- `tipo_ensaio` = `treino` ou `experimental` (não há `controle`).

Medidas registradas, segundo o grupo: tempo de resposta, acertos e erros.

## 9. Hipóteses e análise prevista

**Hipótese do grupo (ficha de hipóteses), texto na íntegra:**

> "Nos ensaios em que uma das letras-alvo (H ou O) aparecer apenas no nível global, os participantes apresentarão menor tempo de resposta e maior proporção de acertos do que nos ensaios em que uma das letras aparecer apenas no nível local."

**Fundamentação da hipótese, texto na íntegra:**

> "O paradigma de Navon utiliza estímulos visuais hierárquicos, nos quais uma letra de tamanho maior é formada por letras menores e o efeito de precedência global indica que as características gerais de um estímulo tendem a ser processadas mais rapidamente do que seus elementos locais. No estudo de Navon (1977), as informações globais exerceram influência sobre o reconhecimento das características locais, enquanto as informações locais não produziram o mesmo efeito sobre o reconhecimento global, fundamentando a hipótese de que os participantes identificarão mais rapidamente e com maior precisão as letras-alvo quando elas estiverem presentes no nível global, em comparação com sua presença apenas no nível local."

**Trecho da fundamentação do grupo sobre o paradigma:**

> "Navon (1977 apud Eysenck & Keane, 2017) introduziu o paradigma das letras hierárquicas, no qual uma letra global é composta por letras locais, evidenciando o Efeito de Precedência Global — identificação mais rápida do nível global — e a Interferência Assimétrica, na qual elementos incongruentes no nível global atrasam a resposta ao local, mas o inverso pouco interfere."

Referência da hipótese: Navon, D. (1977). Forest before trees: The precedence of global features in visual perception. *Cognitive Psychology, 9*(3), 353–383. https://doi.org/10.1016/0010-0285(77)90012-3

O restante da fundamentação do grupo (percepção versus sensação, psicofísica, Gestalt, bottom-up/top-down, Helmholtz, constâncias, profundidade, Marr, protótipos e geons de Biederman, Gibson, integração dos processos) é revisão teórica sem parâmetros da tarefa. Referências: Eysenck & Keane (2017), Gazzaniga, Heatherton & Halpern (2018), Goldstein (2022), Sternberg (2010).

**Análise prevista [DECIDIDO]:**

- **Hipótese principal (etapa 3):** G+L− vs G−L+, pareado, por TR e por acertos. Usar a mediana do TR por participante, só dos ensaios corretos. Acertos como proporção por participante. Previsão: TR menor e mais acertos em G+L− do que em G−L+.
- **Complementares (etapas 1 e 2):**
  - Precedência global: TR e acertos da etapa 1 vs etapa 2 (considerar `ordem_etapas`).
  - Interferência assimétrica, calculada só com respostas "não":
    - local → global: etapa 1, TR de G−L+ menos TR de G−L−;
    - global → local: etapa 2, TR de G+L− menos TR de G−L−.
    - Previsão: custo maior na etapa 2 (a interferência do global sobre o local é maior que a inversa).
  - Consistência: G+L+ vs G−L− (etapas 1 e 2).
- Ensaios de treino são excluídos da análise. `resposta_muito_rapida` (TR < 150 ms) apenas sinaliza.

## 10. Pendências

| # | Tipo original | Problema | Situação |
|---|---|---|---|
| P1 | bloqueante | Conjunto de estímulos não definido: que letras não-alvo, quais combinações e em que proporção. | **Resolvida (01/12):** tabela dos 4 tipos, alvos H/O, não-alvos E/S, combinações permitidas (seção 2) e composição de cada etapa (seção 3). |
| P2 | decisão do professor | Tempo de exposição. Com o estímulo na tela até a resposta, o participante olha os detalhes com calma e a vantagem global tende a sumir. | **Resolvida (01/12):** 200 ms, tela vazia até a resposta, posição aleatória em área central. |
| P3 | decisão do grupo | Tipo G+L+ (alvo nos dois níveis): na etapa 3 a resposta é "sim" de qualquer forma; nas etapas 1–2 é o caso consistente. Mantém? | **Resolvida (01/12), decisão do professor:** mantido nas etapas 1 e 2; excluído da etapa 3. |
| P4 | menor | A hipótese foi escrita para a v1 (uma etapa). | **Resolvida (01/12):** hipótese principal testada na etapa 3; etapas 1 e 2 como análise complementar. Comunicação ao grupo: ver P6. |
| P5 | menor | B e N ficam lado a lado e são apertadas com a mesma mão. | **Resolvida (01/12):** aceitável; mantidos B e N. |
| P6 | menor (nova) | O grupo ainda precisa ser informado das mudanças feitas em relação à ficha v2 (etapa 3 rebalanceada, ordem das etapas 1 e 2 sorteada, somente computador, 32 ensaios por etapa). | **Em aberto (não bloqueante):** devolutiva ao grupo. |
| P7 | menor (nova) | Ajustes editoriais na fundamentação do grupo: o parágrafo sobre Gibson aparece duplicado; Navon (1977) é citado como "apud Eysenck & Keane (2017)" na fundamentação e diretamente na ficha de hipóteses. | **Em aberto (não bloqueante):** não afeta a tarefa. |

## 11. Itens [SUGERIDO] que aguardam aceite

1. Área central da posição aleatória: centro ± 25% (seção 4).
2. Matrizes 5 × 7 das letras H, O, E, S (seção 4).
3. Composição dos 4 ensaios de treino por etapa e textos de feedback (seção 3).
4. Textos das telas de instrução de cada etapa e dos exemplos ilustrados (seção 7).
5. Preenchimento das colunas comuns (`condicao`, `estimulo`, `bloco` etc.) (seção 8).

## 12. Arquivos complementares

- `Percepção.pdf` — fundamentação do processo cognitivo, ficha de hipóteses e ficha técnica v1 (substituída pela v2).
- `Percepção II.pdf` — ficha técnica v2 (vigente quanto a etapas, estímulos, ensaios e duração, com as alterações da seção 3).
- Não há áudios, imagens ou listas de itens fora deste documento.

## 13. Histórico de alterações em relação à especificação original

1. **Situação:** de "falta definir o conjunto de estímulos e o tempo de exposição" para decisões aceitas pelo professor em 01/12/2026.
2. **Ordem das etapas:** de ordem fixa 1 → 2 → 3 [SUGERIDO] para sorteio da ordem das etapas 1 e 2, com a etapa 3 sempre por último [DECIDIDO]; nova coluna `ordem_etapas`.
3. **Tipos de estímulo:** a tabela dos 4 tipos, os alvos (H, O) e os não-alvos (E, S) passaram de [SUGERIDO] a [DECIDIDO]; combinações permitidas por tipo escritas por extenso.
4. **Ensaios:** mantidos 32 por etapa e 96 + 12 no total. Etapa 3 deixou de ter 8 de cada tipo: agora 8 G+L−, 8 G−L+ e 16 G−L− (50% "sim"), sem G+L+. Respostas corretas por etapa e tipo explicitadas em tabela.
5. **Tempo de exposição:** de [PENDENTE] (sugestão 200 ms) para [DECIDIDO] em 200 ms, com tela vazia até a resposta.
6. **Posição:** posição aleatória em área central mantida; limites da área (± 25%) propostos como [SUGERIDO].
7. **Sequência do ensaio:** de [SUGERIDO] para [DECIDIDO].
8. **Resposta:** teclas B/N mantidas. Removidos os botões de toque; tarefa **somente para computador** [DECIDIDO].
9. **Instruções:** texto do grupo mantido; incluídas a exigência de dizer explicitamente "H ou O", o nível e o exemplo ilustrado por etapa; textos das telas propostos [SUGERIDO].
10. **Registro:** acrescentadas as colunas `ordem_etapas`, `largura_janela`, `altura_janela` e `dpr`; definido o preenchimento das colunas comuns [SUGERIDO].
11. **Hipóteses e análise:** hipótese principal definida na etapa 3 (G+L− vs G−L+); análises complementares detalhadas (precedência global, interferência assimétrica calculada só com respostas "não", consistência); texto da hipótese e da fundamentação do grupo incluídos na íntegra.
12. **Pendências:** P1–P5 resolvidas; acrescentadas P6 (devolutiva ao grupo) e P7 (ajustes editoriais), em aberto e não bloqueantes.
13. **Novas seções:** 11 (itens [SUGERIDO] que aguardam aceite), 12 (arquivos complementares) e 13 (este histórico). Acrescentadas as matrizes 5 × 7 das letras.

## Adendo 02/12/2026 — reformulação pelo protocolo do grupo (v2.0, slug `percepcao_navon2`)

Implementa o "Protocolo experimental digital — Processamento global e local de Navon" v1.0 do grupo, que substitui o desenho de 3 etapas (global/local/qualquer) da v1.0.

- **Estímulos:** H e O em dois níveis (configurações `HH`, `OO`, `HO`, `OH`), desenhados em SVG, sem depender de fonte. A pergunta é "Qual era a letra GRANDE/PEQUENA?" e a resposta é H ou O.
- **Tentativa:** pista (GRANDE/PEQUENA + cruz) 150 ms → estímulo → máscara (traços de H e O em grade densa) 80 ms → pergunta com janela de 900 ms → 1 quadro em branco. Durações sincronizadas a `requestAnimationFrame`. A taxa de atualização é medida no início, e cada duração vira um número de quadros (por exemplo, 5 quadros = 83,3 ms para a máscara a 60 Hz). Gravam-se a duração planejada, a programada e a efetiva, além dos quadros perdidos.
- **Volume:** treino de 8 tentativas (400 ms, com feedback Correto/Incorreto/Sem resposta).
  - E1: 7 blocos decrescentes (233,3 → 33,3 ms) × 16 tentativas. Cada combinação de configuração e nível-alvo aparece 2 vezes por bloco.
  - E2: 166,7 ms, condições A–D (tamanho × espaçamento) × 8 tentativas. Cada quarto da sequência tem 2 tentativas de cada condição.
  - Total de 152 tentativas.
  - Ordem embaralhada com semente sorteada por sessão (coluna `semente`), com no máximo 3 respostas corretas iguais seguidas.
- **Resposta (padrão das outras tarefas):** no computador, teclas H e O; no celular e no tablet, botões H e O fixos na parte de baixo, ativos só na tela de pergunta. Pressionar uma tecla ou tocar a tela antes da pergunta conta como antecipação. As telas de instrução avançam pelo botão ou, no computador, pela barra de espaço. No computador, a tela cheia é pedida ao começar o treino.
- **Teto de 240 s:** o cronômetro começa no início do treino, depois de lida a instrução inicial. As instruções das partes 1 e 2 contam dentro do teto. Nenhuma tentativa começa se o pior caso dela ultrapassar o teto. Se o tempo acabar, aparece a mensagem "Tempo da sessão encerrado" e grava-se `motivo_encerramento = limite_tempo`. Não há `instruction_timeout`: a pessoa não é empurrada para a frente sem confirmar a instrução. Na simulação, com respostas entre 250 e 650 ms, a parte ativa durou cerca de 140 s.
- **Geometria (editável em `CONFIG`):** altura global Hg = min(360 px; 62% da altura útil), constante em todas as condições.
  - E1: grade 5×7, glifo de 0,10·Hg.
  - E2: espaçamento "distante" = grade 5×7 (centros a Hg/6); "próximo" = grade 9×13 (centros a Hg/12); glifo "pequeno" = 0,0375·Hg; "grande" = 0,075·Hg.
  - Exemplo com Hg = 360 px: glifos de 13,5 px e 27 px; centros a 60 px e 30 px.
  - **Confundimento registrado:** com o contorno global fixo, aproximar os glifos exige mais elementos (H: 17 → 33; O: 16 → 36; coluna `n_locais`). Isso está registrado, não corrigido, como o próprio protocolo admite.
- **Colunas extras:** `experimento`, `ensaio_no_experimento`, `bloco_e1`, `semente`, `letra_global`, `letra_local`, `configuracao`, `congruencia`, `nivel_alvo`, `exposicao_planejada_ms`, `exposicao_quadros`, `exposicao_programada_ms`, `exposicao_efetiva_ms`, `pista_*`, `mascara_*`, `condicao_espacial` (fixa/A–D), `tamanho_local`, `espacamento`, `altura_glifo_px`, `largura_glifo_px`, `espacamento_centros_px`, `n_locais`, `largura_global_px`, `altura_global_px`, `taxa_atualizacao_hz`, `duracao_quadro_ms`, `quadros_perdidos`, `inicio_ensaio_ms`, `inicio_estimulo_ms`, `inicio_resposta_ms`, `fim_ensaio_ms`, `ensaio_completo`, `largura_janela`, `altura_janela`, `dpr`, `tela_cheia`, `motivo_encerramento`, `ensaios_previstos`, `ensaios_concluidos`, `ensaios_e1_concluidos`, `ensaios_e2_concluidos`, `duracao_sessao_ativa_ms`.
- **[A AVALIAR NO PILOTO]:** 150 ms pode ser pouco para ler GRANDE/PEQUENA (a pergunta repete o nível depois, então a pessoa não fica sem saber); 900 ms de janela pode gerar muitas omissões no celular; a 33,3 ms (2 quadros) o desempenho deve ficar perto do acaso.

## Adendo 02/12/2026 (2) — ritmo controlado pelo participante (v2.1)

Pedido do professor depois do primeiro teste ("está tudo rodando automaticamente"):

- **Sem teclado:** a resposta é só por clique ou toque, em todos os aparelhos, nos botões **H** e **O** exibidos no centro, abaixo da pergunta. As instruções avançam só pelo botão. Também saiu o pedido de tela cheia.
- **Sem máscara:** a figura some e a tela fica vazia até a pergunta.
- **Nova sequência de cada tentativa:**
  1. Tela "Na próxima figura, identifique a letra **GRANDE/PEQUENA**" com o botão **Ver figura**.
  2. Cruz de fixação, 500 ms [SUGERIDO: centraliza o olhar e separa o clique da figura].
  3. Figura pelo tempo do bloco, contado em quadros.
  4. "Qual era a letra GRANDE/PEQUENA?" com os botões H e O, **sem limite de tempo**. A tarefa só avança depois da escolha.
  5. Feedback de 800 ms só no treino; intervalo de 300 ms.
- **Removidos:**
  - o teto de 240 s e o encerramento por tempo: com o ritmo nas mãos do participante, o teto cortaria a parte 2 com frequência;
  - a janela de 900 ms e as omissões (`sem_resposta` = 0 sempre);
  - as colunas da máscara, da pista, de início e fim em ms, de motivo de encerramento e de contagem de ensaios.
- **Mantidos:** 8 de treino + E1 (7 × 16) + E2 (4 × 8) = 152 tentativas, o balanceamento e as restrições de ordem, a geometria e o registro das durações planejada, programada e efetiva da figura.
- **Duração estimada:** cerca de 7 minutos.
- `tr_ms` = do aparecimento da pergunta até o clique ou toque. Como a resposta vem depois de a figura sumir e depende do deslocamento até o botão, o TR é um indicador de segurança da resposta, e não de velocidade de percepção. **A medida principal passa a ser a acurácia.**
- **Antecipações:** cliques ou toques durante a cruz ou a figura.
- **[ATENÇÃO na interpretação]:** sem máscara, a imagem persiste brevemente na memória icônica depois de sumir da tela. A duração real de processamento fica maior que a exposição, e as exposições curtas (33–67 ms) tendem a ficar mais fáceis do que no protocolo original.

## Adendo 03/12/2026 — versão reduzida (v2.2)

Motivo: participantes relataram cansaço e respostas ao acaso no fim da tarefa ("muito longo", alternância entre GRANDE e PEQUENA). Redução proporcional, à metade:

- **Treino:** 8 → **4** (cada configuração uma vez; congruentes e incongruentes com um global e um local cada).
- **E1:** 7 blocos × 16 → 7 × **8** (cada configuração × nível uma vez por bloco). Mantidas as 7 durações e a ordem decrescente.
- **E2:** 32 → **16** (4 por condição A–D). A e D recebem o meio conjunto {HH-global, OO-local, HO-global, OH-local}; B e C, o complementar. Assim, cada configuração × nível aparece 2 vezes, uma em cada tamanho e uma em cada espaçamento. Cada quarto da sequência tem 1 tentativa de cada condição.
- **Total:** 152 → **76** tentativas; duração de cerca de 4 minutos. As restrições de ordem (no máximo 3 respostas corretas iguais seguidas) e as colunas foram mantidas.
- **Para a análise:** a aba `percepcao_navon2` passa a ter participantes da **v2.1** (152 tentativas) e da **v2.2** (76). As proporções de acerto por célula são comparáveis. Na v2.1 há 2 observações por célula do E1 e mais fadiga no fim, então vale usar `versao` como covariável ou fazer análise de sensibilidade. Uma alternativa é usar, da v2.1, só a primeira ocorrência de cada célula.
