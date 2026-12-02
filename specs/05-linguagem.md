# 05 — Linguagem: Restauração fonêmica (versão 2)

- **Slug:** `linguagem_restauracao`
- **Versão da tarefa:** `1.0` (coluna `versao`)
- **Versão da especificação:** 2 — 01/12/2026 (substitui a versão original, que descrevia a proposta do grupo)
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Docente:** Prof. Dr. Rodolpho Luiz Araújo Cortez (UFRN, Psicologia Cognitiva 2026.2)
- **Arquivos de origem:** `Linguagem.pdf` (fundamentação) + `Linguagem II.pdf` (ficha técnica, 1 página) + decisões e materiais produzidos nesta etapa (ver seção 12)
- **Situação:** `AGUARDANDO_MATERIAL` — o desenho está decidido; faltam texto de itens e as gravações finais (ver seção 10). **Não** está `PRONTA_PARA_GERAR`, porque ainda há pendências bloqueantes.

Legenda: **[DECIDIDO]** = definido pelo professor (inclui tudo o que era sugerido até a versão original, promovido a decidido em 01/12) · **[SUGERIDO]** = proposta nova desta versão, ainda sem aceite · **[PENDENTE]** = falta informação ou material.

Infraestrutura (consentimento, sociodemográficos, envio, colunas comuns) segue `base/BASE-TECNICA.md`. Esta spec define apenas o que é específico da tarefa.

---

## 1. Resumo

### 1.1 Proposta original do grupo
Três versões de áudio, cada uma com uma frase em que o som inicial da palavra-chave foi omitido ("_ar"). O contexto da frase favorece uma palavra diferente:
1. "Eu preciso de um (p)ar para o baile de formatura."
2. "Vamos para o (b)ar hoje?"
3. "Estou com vontade de tomar um banho de (m)ar."

O participante escuta (quantas vezes quiser) e digita o que ouviu, sem saber da omissão. Cada participante ouviria **uma** versão (entre-sujeitos). Medida: palavra relatada. Referência: restauração fonêmica; Psicologia da Gestalt; modelo TRACE. Duração estimada pelo grupo: ~5 min.

### 1.2 Tarefa nesta versão [DECIDIDO]
Mantém a ideia do grupo (som inicial de uma palavra omitido; contexto que favorece palavras diferentes; digitação livre; sem avisar da omissão; trio par/bar/mar). Mudanças centrais:
- A **frase-alvo é fisicamente a mesma gravação** nos três contextos; o que muda é uma **frase de contexto que a precede**. Assim, qualquer diferença no relato vem do contexto, não da pronúncia.
- O som omitido é **substituído por ruído** (Warren, 1970), e não deixado em branco; em metade dos itens críticos é substituído por **silêncio**, como contraste.
- Desenho **intra-sujeito** com 4 palavras-chave (radicais), em vez de 1 ensaio por participante.
- Cada participante ouve cada radical em um **único** contexto (quadrado latino).
- O número de reproduções é limitado a **3** por item e registrado.
- A pergunta sobre ter notado ruído só aparece **ao final**.

---

## 2. Desenho [DECIDIDO]

- **Delineamento:** intra-sujeito, com contrabalanceamento em quadrado latino (3 contextos por radical) cruzado com a atribuição de substituição (ruído/silêncio).
- **Fatores:**
  - `contexto` (3 níveis por radical): a palavra que a frase de contexto favorece (ex.: bar / mar / par).
  - `substituicao` (2 níveis): ruído × silêncio no lugar do som omitido (apenas itens críticos).
  - `radical` (4 níveis): _ar, _oça, _ado, _ente (efeito aleatório na análise).
- **Estrutura da sessão:** 1 treino + 8 ensaios experimentais (4 críticos + 4 controles).
- **Listas (6):** 3 rotações de contexto × 2 atribuições de substituição. A lista é sorteada (aleatório simples) na abertura da sessão e registrada em `lista`. Não há controle central do equilíbrio (a página é estática); a análise usa modelo misto, robusto a desequilíbrio. **[SUGERIDO]** (opcional): número de participantes múltiplo de 6 ajuda, mas não é exigido.

### 2.1 Palavras e ordem de contextos de cada radical [DECIDIDO]
| Radical | Contexto 0 | Contexto 1 | Contexto 2 |
|---|---|---|---|
| R1 `_ar` | bar | mar | par |
| R2 `_oça` | moça | poça | roça |
| R3 `_ado` | dado | lado | fado |
| R4 `_ente` | gente | dente | mente |

### 2.2 Regra do quadrado latino [DECIDIDO]
Na rotação `r` (0, 1 ou 2), o radical `k` (1 a 4) usa o contexto de índice `(k − 1 + r) mod 3`.

### 2.3 Substituição [DECIDIDO]
- Atribuição **A:** R1 e R2 com **ruído**; R3 e R4 com **silêncio**.
- Atribuição **B:** R1 e R2 com **silêncio**; R3 e R4 com **ruído**.

### 2.4 As 6 listas [DECIDIDO]
| Lista | Rotação | Subst. | R1 | R2 | R3 | R4 |
|---|---|---|---|---|---|---|
| 1 | 0 | A | bar, ruído | poça, ruído | fado, silêncio | gente, silêncio |
| 2 | 1 | A | mar, ruído | roça, ruído | dado, silêncio | dente, silêncio |
| 3 | 2 | A | par, ruído | moça, ruído | lado, silêncio | mente, silêncio |
| 4 | 0 | B | bar, silêncio | poça, silêncio | fado, ruído | gente, ruído |
| 5 | 1 | B | mar, silêncio | roça, silêncio | dado, ruído | dente, ruído |
| 6 | 2 | B | par, silêncio | moça, silêncio | lado, ruído | mente, ruído |

### 2.5 Limitações assumidas [DECIDIDO]
- Não haverá piloto nem pré-teste (decisão do professor, 01/12). Ficam sem teste com ouvintes: (a) a previsibilidade de cada contexto (cloze); (b) a neutralidade do trecho comum (ele deveria ser identificado em nível de acaso quando isolado); (c) a naturalidade do ruído.
- "ar" é palavra do português; o participante pode relatar "o ar". Isso é codificado como categoria própria (seção 9.2), não como restauração.
- O contexto vem **antes** do alvo, o que testa expectativa, não reinterpretação retroativa (ver P7).

---

## 3. Ensaios

### 3.1 Contagem por sessão [DECIDIDO]
| Tipo | Quantidade | `tipo_ensaio` | `condicao` | Linhas no arquivo |
|---|---|---|---|---|
| Treino | 1 | treino | controle | 1 |
| Crítico com ruído | 2 | experimental | ruido | 2 |
| Crítico com silêncio | 2 | experimental | silencio | 2 |
| Controle (sem omissão) | 4 | controle | controle | 4 |
| **Total** | **9** | | | **9** |

### 3.2 Ordem [DECIDIDO]
- Treino primeiro, sempre.
- Depois, o bloco único de 8 itens em ordem aleatória, com a seguinte restrição **[SUGERIDO]:** o **primeiro item do bloco é sempre crítico** (sorteado entre os 4), para permitir analisar o primeiro crítico como ensaio ingênuo (`primeiro_critico = 1`).

### 3.3 Reprodução [DECIDIDO]
Cada item pode ser ouvido **no máximo 3 vezes** (o botão desativa após a terceira). O participante só pode avançar depois de ouvir pelo menos 1 vez e digitar pelo menos 1 caractere. Registra-se `n_reproducoes`.

### 3.4 Duração [DECIDIDO]
~5 min (cerca de 9 áudios de 8 a 10 s mais digitação). Medir a duração real na validação.

---

## 4. Estímulos

### 4.1 Estrutura do áudio de cada item [DECIDIDO]
Um único arquivo por item, com a sequência: **0,5 s** de ruído de sala → **frase de contexto** → **1,0 s** de ruído de sala → **frase-alvo** → **0,5 s** de ruído de sala. A frase-alvo termina no radical (palavra-chave no fim).

### 4.2 Radical 1 — `_ar` [DECIDIDO]
- **Frase-alvo (igual nos 3 contextos):** "Depois de tanto procurar, finalmente encontraram o (_)ar."
- **Contexto → bar:** "Os amigos queriam beber uma cerveja gelada."
- **Contexto → mar:** "A turma queria um lugar para nadar e pegar onda."
- **Contexto → par:** "A formanda precisava de alguém para dançar com ela no baile."

### 4.3 Radicais 2 a 4 [DECIDIDO] quanto ao radical; [PENDENTE] quanto às frases
Para cada radical, o grupo escreve **1 frase-alvo** e **3 frases de contexto**.
- Radical 2 `_oça` (moça / poça / roça): frases **[PENDENTE]**.
- Radical 3 `_ado` (dado / lado / fado): frases **[PENDENTE]**.
- Radical 4 `_ente` (gente / dente / mente): frases **[PENDENTE]**.

**Critérios de redação (valem para os 3 radicais):**
1. O contexto vem **antes** do alvo e aponta para **uma só** palavra do trio; nada no alvo desambigua.
2. A frase-alvo termina no radical e usa, antes dele, um artigo/preposição que combine com as três palavras (mesmo gênero e número).
3. O radical sem a consoante inicial **não deve ser palavra** (evita o problema do "ar"). Exceção aceita: R1 e, se necessário, "ente" (palavra rara).
4. Contexto e alvo com aproximadamente o mesmo comprimento nos três contextos.
5. As frases não devem usar nenhuma das palavras do trio nem derivados.

### 4.4 Frases-controle (4, sem omissão) [DECIDIDO] quanto ao formato; [PENDENTE] quanto ao texto
Mesmo formato dos críticos (contexto + alvo), mas com **palavra completa** e palavras que **não** pertencem aos trios. Texto a ser escrito pelo grupo, na mesma voz e no mesmo local de gravação.

### 4.5 Treino (1 item, sem omissão) [DECIDIDO] quanto ao formato; texto [SUGERIDO]
- **Contexto:** "Hoje o dia amanheceu nublado."
- **Alvo:** "Por isso, resolveram levar o guarda-chuva."
- **Feedback após a resposta [SUGERIDO]:** "A frase era: 'Por isso, resolveram levar o guarda-chuva.'"

### 4.6 Checagem de áudio [DECIDIDO] quanto à função; áudio [PENDENTE]
Um áudio curto de fala (ex.: contar "um, dois, três") tocado antes do treino. Pergunta: "Você está ouvindo este som?" (Sim / Não). Gravação do áudio **[PENDENTE]** (mesma voz).

### 4.7 Protocolo de gravação [DECIDIDO]
- **Equipamento e ambiente:** iPhone (aplicativo de gravação), a ~20 cm da boca, levemente de lado, cômodo silencioso, sem ventilador nem ar-condicionado.
- **Configuração:** sem redução de ruído, sem "foco na voz"; formato sem perdas se houver. Mesma pessoa, mesmo local e mesma posição em todas as gravações.
- **Descartado:** headset JBL Quantum 360 (mesmo com supressão desligada no aplicativo): 34% do arquivo em silêncio digital, nenhuma energia acima de 8 kHz, explosões das oclusivas suprimidas.
- **Qualidade medida na gravação do iPhone (48 kHz):** pico –5,8 dBFS; sem clipping; silêncio digital 0,04%; banda completa; ruído de sala contínuo presente; desvio de DC e ruído grave corrigidos com filtro passa-alta em 80 Hz.
- **Alvo sem consoante:** a frase-alvo é gravada com a palavra **sem a consoante inicial** ("o ar", "a oça", "o ado", "o ente"), **sem** "h" nem "r" antes. As versões com consoante (bar, mar, par) servem apenas para conferir coarticulação e **não** entram na tarefa.
- **Quantas tomadas:** o grupo grava o alvo sem consoante **3 vezes** e escolhe a melhor (transição "o → a" limpa, sem estalo).

### 4.8 Roteiro de gravação do Radical 1 (modelo para os demais) [DECIDIDO]
Leitura em voz alta, em uma única gravação, com 3 s de silêncio no início e no fim; "[n s]" é pausa sem fala. Falar o número antes de cada linha, para identificar as tomadas; se errar, ficar 3 s em silêncio e repetir a linha com o número.
1. "Um." [1 s] "Os amigos queriam beber uma cerveja gelada." [3 s]
2. "Dois." [1 s] "A turma queria um lugar para nadar e pegar onda." [3 s]
3. "Três." [1 s] "A formanda precisava de alguém para dançar com ela no baile." [3 s]
4. "Quatro." [1 s] "Depois de tanto procurar, finalmente encontraram o ar." [3 s]
5. "Cinco." [1 s] "Depois de tanto procurar, finalmente encontraram o bar." [3 s]
6. "Seis." [1 s] "Depois de tanto procurar, finalmente encontraram o mar." [3 s]
7. "Sete." [1 s] "Depois de tanto procurar, finalmente encontraram o par." [3 s]
8. "Oito." [1 s] "Depois de tanto procurar, finalmente encontraram o ar." [3 s]
9. "Nove." [1 s] "Depois de tanto procurar, finalmente encontraram o ar."

Para cada radical, repetir o esquema: 3 contextos; alvo sem consoante (3 tomadas); alvo com cada palavra completa (conferência).

### 4.9 Montagem do estímulo (pipeline) [DECIDIDO]
- **Recortes:** frase com 0,12 s antes e 0,25 s depois; fades de 15 ms nas pontas.
- **Nível:** fala ativa normalizada em –24 dBFS (RMS); filtro passa-alta 80 Hz.
- **Ruído de sala:** trecho real da própria gravação (início, sem fala), usado nos silêncios entre as partes; junções com crossfade de 20 ms. Sem silêncio digital em nenhuma parte.
- **Janela do som omitido:** **120 ms**, entre o fim da vogal anterior e o início da vogal do radical, determinada pelo espectrograma da tomada escolhida. No Radical 1 (tomada 8 do iPhone), a janela foi 69,32 s a 69,44 s do arquivo bruto.
- **Versão ruído:** nessa janela, o áudio é trocado por **ruído de banda larga** (passa-baixa em ~7 kHz), nível ≈ **1,2× o nível RMS da fala** (–24 dBFS), com rampas de **12 ms**, mantendo o ruído de sala por baixo.
- **Versão silêncio:** a mesma janela, com rampas de 12 ms, preenchida só com ruído de sala (nunca zero digital).
- **Pico final:** menor que –8 dBFS (sem clipping).

### 4.10 Conjunto de arquivos a gerar [SUGERIDO quanto aos nomes]
| Grupo | Conta | Nome sugerido |
|---|---|---|
| Críticos | 4 radicais × 3 contextos × 2 substituições = 24 | `r{1-4}_{palavra}_{ruido\|silencio}.mp3` (ex.: `r1_bar_ruido.mp3`) |
| Controles | 4 | `ctrl_{1-4}.mp3` |
| Treino | 1 | `treino.mp3` |
| Checagem de áudio | 1 | `checagem.mp3` |
| **Total** | **30** | |

Formato **[SUGERIDO]:** MP3 mono, ≥ 128 kbps, 48 kHz (ou outro formato de menor tamanho, desde que o ruído de substituição continue claramente audível). Os áudios entram **embutidos em base64** dentro do `index.html` [DECIDIDO] (arquivo único, sem dependência externa). Estimativa: poucos MB no total.

---

## 5. Sequência do ensaio [DECIDIDO]

### 5.1 Fluxo da sessão (segue a base técnica)
1. Boas-vindas e consentimento (texto padrão da base; sem aceite, não avança).
2. Dados sociodemográficos (campos padrão da base).
3. Checagem de dispositivo. **Celular permitido** (a tarefa não exige teclado). Aviso: "Use fones de ouvido, em um lugar silencioso."
4. **Checagem de áudio:** toca `checagem.mp3`; "Você está ouvindo este som?" (Sim / Não). Só avança com "Sim". Com "Não": mostrar "Aumente o volume do aparelho, conecte os fones de ouvido e toque novamente." e permitir repetir.
5. Instruções (seção 7).
6. **Treino** (1 item, com feedback), seguido da tela **"O treino acabou, agora começa para valer."**
7. **Bloco único** (8 itens, ordem aleatória; o primeiro é crítico).
8. **Pergunta final** (seção 5.3).
9. Envio ("Enviando seus dados…") → agradecimento.
10. Encerramento com debriefing (seção 7.3).

### 5.2 Sequência de cada item
1. Tela com botão **"Ouvir"** e contador "Reproduções: n de 3".
2. O participante toca "Ouvir"; o áudio (contexto + alvo) toca inteiro; o botão fica desativado durante a reprodução.
3. Campo de texto: **"Digite a última frase que você ouviu."**
4. "Próximo" habilita após ≥ 1 reprodução e ≥ 1 caractere digitado.
5. Intervalo entre itens: 500 ms (padrão da base). Não há cruz de fixação.
6. O áudio só toca após toque/clique do participante (exigência de celular).
7. Campo com `autocomplete="off"`, `autocorrect="off"`, `autocapitalize="off"`, `spellcheck="false"`.
8. **Nenhuma** pergunta sobre ruído, omissão ou som faltando durante os itens.
9. Treino: após "Próximo", mostrar o feedback (seção 4.5) por tempo livre, com botão "Continuar".

### 5.3 Pergunta final (após o último item) [DECIDIDO]
- **Pergunta:** "Você notou algum som faltando ou algum ruído em alguma frase?" (Sim / Não).
- Se "Sim": campo de texto opcional, **"Em qual frase? Qual palavra?"**.
- A resposta é registrada em todas as linhas da sessão (`notou_ruido`, `palavra_ruido`).

### 5.4 Temporização [DECIDIDO]
- Tempo de resposta (`tr_ms`) **não se aplica** (vazio).
- Registrar `tempo_ate_envio_ms` por item: da primeira reprodução até o clique em "Próximo".
- Medir com `performance.now()`.

---

## 6. Resposta [DECIDIDO]

Digitação livre da **frase-alvo** ouvida (campo de texto). Não há resposta certa ou errada na coleta; `correto`, `resposta_correta` e `tr_ms` ficam vazios. `modo_resposta` = teclado (computador) ou toque (celular/tablet).

---

## 7. Instruções ao participante

### 7.1 Texto original do grupo
"Escreva o que você ouviu no áudio." (sem mencionar a omissão).

### 7.2 Texto desta versão [SUGERIDO]
"Você vai ouvir algumas frases curtas. Em cada item, ouça o áudio e escreva a **última frase** que você ouviu, do jeito que você escutou. Você pode ouvir cada áudio até 3 vezes. Use fones de ouvido, em um lugar silencioso. Não há resposta certa ou errada."

Esse texto **não** menciona omissão, ruído, contexto nem o objetivo da tarefa.

### 7.3 Debriefing [SUGERIDO]
"Obrigado por participar! Em algumas frases, um pedacinho do som (a primeira consoante de uma palavra) foi trocado por um ruído ou por um silêncio. Quando o contexto ajuda, o cérebro costuma 'preencher' o som que falta sem que a gente perceba. Esse fenômeno se chama restauração fonêmica (Warren, 1970). O que queríamos saber era se a frase que vinha antes influenciava a palavra que você ouviu. Não existe resposta certa ou errada, e seus dados são anônimos."

---

## 8. Registro (colunas)

### 8.1 Comuns (da base, nesta ordem)
`id_sessao`, `data_hora`, `tarefa` (= `linguagem_restauracao`), `versao` (= `1.0`), `sexo`, `idade`, `escolaridade`, `area_curso`, `joga_videogame`, `dispositivo`, `modo_resposta`, `bloco`, `tipo_ensaio`, `ensaio_no_bloco`, `ensaio_global`, `condicao`, `estimulo`, `resposta`, `resposta_correta`, `correto`, `tr_ms`, `sem_resposta`, `antecipacoes`, `resposta_muito_rapida`.

### 8.2 Valores nas colunas comuns [DECIDIDO]
| Coluna | Valor nesta tarefa |
|---|---|
| `bloco` | `treino` ou `principal` |
| `tipo_ensaio` | `treino` / `experimental` (crítico) / `controle` |
| `ensaio_no_bloco` | 1 no treino; 1 a 8 no bloco principal |
| `ensaio_global` | 1 a 9 |
| `condicao` | `ruido` / `silencio` / `controle` (treino também `controle`) |
| `estimulo` | descrição textual, ex.: `ctx-bar + alvo-ar, ruido` |
| `resposta` | igual a `transcricao` |
| `resposta_correta`, `correto`, `tr_ms` | vazios |
| `sem_resposta`, `antecipacoes`, `resposta_muito_rapida` | `0`, `0`, `0` (não aplicáveis; mantidos por compatibilidade) |

### 8.3 Extras (depois das comuns) [DECIDIDO, exceto onde indicado]
| Coluna | Conteúdo |
|---|---|
| `item_id` | identificador do áudio (ex.: `r1_bar_ruido`, `ctrl_2`, `treino`) |
| `lista` | 1 a 6 |
| `radical` | `ar` / `oca` / `ado` / `ente` / `controle` / `treino` |
| `contexto` | palavra que o contexto favorece (par / bar / mar / moca / poca / roca / dado / lado / fado / gente / dente / mente); vazio nos controles e no treino |
| `substituicao` | `ruido` / `silencio` / `nenhuma` **[SUGERIDO]** |
| `palavra_esperada` | igual a `contexto` nos críticos; vazio nos demais |
| `transcricao` | texto digitado, bruto, sem normalizar |
| `n_reproducoes` | 1 a 3 |
| `notou_ruido` | `sim` / `nao` (resposta final, repetida em todas as linhas) |
| `palavra_ruido` | texto livre da pergunta final (repetido); vazio se não preenchido |
| `tempo_ate_envio_ms` | da 1ª reprodução ao "Próximo" |
| `primeiro_critico` | 1 no primeiro crítico do bloco; 0 nos demais **[SUGERIDO]** |

Nomes em `snake_case`, sem acento (palavras com acento aparecem sem acento nos valores das colunas, ex.: `moca`).

---

## 9. Hipóteses e análise

### 9.1 Hipóteses de trabalho [DECIDIDO]
- **H1 (efeito do contexto):** com a mesma frase-alvo física, a palavra relatada tende a ser a favorecida pelo contexto (par/bar/mar, etc.).
- **H2 (ruído × silêncio):** a restauração é maior com **ruído** do que com **silêncio** (mais relatos congruentes com o contexto e menos detecção do som faltando).
- **H3 (detecção):** quem relata ter notado ruído ou som faltando restaura menos.

A ficha de hipóteses própria do grupo continua em aberto (P1), mas as hipóteses acima bastam para a geração e a análise.

### 9.2 Codificação da transcrição [DECIDIDO quanto às categorias; SUGERIDO quanto à tolerância]
Feita no script de análise, **mantendo a transcrição bruta**. Normalizar: minúsculas, sem acento, sem pontuação. Para cada crítico, classificar a palavra do radical relatada:
| Categoria | Definição |
|---|---|
| `congruente` | relatou a palavra do trio favorecida pelo contexto |
| `outra_do_trio` | relatou outra palavra do mesmo trio |
| `sem_consoante` | relatou o radical sem consoante (ex.: "o ar") |
| `outra` | outra palavra ou frase sem a palavra-chave |
| `vazia` | em branco ou ilegível |

**[SUGERIDO]:** tolerar 1 erro de digitação (distância de edição ≤ 1) ao reconhecer a palavra; sinônimos não são aceitos.

### 9.3 Critérios de exclusão [SUGERIDO]
- Quem responder "Não" na checagem de áudio não prossegue.
- Excluir da análise principal o participante cuja transcrição, em **3 ou mais dos 4 controles**, não reproduza a maior parte da frase (por exemplo, menos da metade das palavras corretas), por indicar desatenção ou áudio inaudível.
- Os ensaios de treino são sempre excluídos.

### 9.4 Análise [DECIDIDO]
1. **Principal:** modelo logístico misto — `congruente (0/1) ~ substituicao + (1 | participante) + (1 | radical)`, nos 4 críticos de cada participante. Responde a H2. O efeito aleatório de participante reconhece que os 4 ensaios do mesmo participante não são independentes; o de radical reconhece que algumas palavras-chave podem ser mais "restauráveis" do que outras.
2. **Efeito do contexto (H1):** no **primeiro crítico** de cada participante (`primeiro_critico = 1`, ensaio ingênuo), tabela `contexto × palavra relatada` com qui-quadrado ou **Fisher** (haverá células pequenas). A comparação decisiva é entre contextos, **não** contra o acaso nominal de 33%, porque o estímulo acústico é idêntico e só o contexto muda.
3. **Complementares:** proporção de relatos congruentes por participante; % que notou o ruído (`notou_ruido`); comparação do relato congruente entre quem notou e quem não notou (H3); proporção de `sem_consoante`.
4. **Controles:** servem para checar atenção e inteligibilidade; não entram nos testes de H1 a H3.

---

## 10. Pendências

### 10.1 Pendências da versão original
| # | Tipo original | Problema | Estado | Como foi resolvida / o que falta |
|---|---|---|---|---|
| P1 | bloqueante | Ficha de hipóteses ausente. | **Em aberto** (rebaixada a não bloqueante) | Hipóteses de trabalho H1–H3 decididas pelo professor (seção 9.1), o que basta para gerar a página. Falta a ficha/fundamentação do grupo (Warren, 1970; TRACE; Samuel, 1981; Bregman). |
| P2 | decisão do professor | Um ensaio por participante, sem TR. | **Resolvida** | Versão ampliada intra-sujeito: 4 radicais, 3 contextos cada, quadrado latino, 6 listas, 4 controles (seções 2 e 3). |
| P3 | bloqueante | O fenômeno depende do som ser **substituído por ruído**. | **Resolvida** | Substituição por ruído de banda larga de 120 ms (nível ≈ 1,2× a fala), com contraste de silêncio em metade dos críticos (seções 2.3 e 4.9). |
| P4 | bloqueante | Áudios não produzidos; quem grava e edita? | **Em aberto** (parcial) | Protocolo de gravação e pipeline de edição validados com o Radical 1 (iPhone); a edição é feita aqui. Faltam as gravações finais dos radicais 2–4, dos controles, do treino e da checagem (ver P8 a P11). |
| P5 | menor | Resposta digitada livre exige regra de codificação. | **Resolvida** | Categorias e normalização definidas na seção 9.2 (tolerância de 1 erro [SUGERIDO]). |
| P6 | menor | "Escolha feita" vago; duração de 5 min não conferia. | **Resolvida** | Medidas e colunas definidas na seção 8; duração de ~5 min coerente com 9 itens (seção 3.4). |
| P7 | nota | O contexto vem **antes** da palavra; em Warren & Warren (1970) vinha **depois**. | **Resolvida (nota mantida)** | Mantido o contexto antes (expectativa). Registrado como ponto de discussão no pôster (seção 2.5). |

### 10.2 Pendências novas
| # | Tipo | Item | Estado |
|---|---|---|---|
| P8 | **bloqueante** | Frases de contexto e frase-alvo dos radicais 2, 3 e 4, seguindo os critérios da seção 4.3. | Em aberto |
| P9 | **bloqueante** | Texto dos 4 controles (seção 4.4). | Em aberto |
| P10 | **bloqueante** | Gravações finais com o protocolo da seção 4.7 (contextos, alvos sem consoante, controles, treino, checagem); depois, geração dos 30 áudios. | Em aberto |
| P11 | menor | Confirmação do treino (seção 4.5) e do áudio da checagem (seção 4.6). | Em aberto |
| P12 | menor | Fundamentação e ficha de hipóteses do grupo (ver P1). | Em aberto |
| P13 | menor | Aceite dos itens [SUGERIDO] desta versão (lista abaixo). | Em aberto |

**Itens [SUGERIDO] aguardando aceite do professor (P13):** texto da instrução (7.2), debriefing (7.3), frase e feedback do treino (4.5), primeiro item do bloco sempre crítico (3.2), formato MP3 mono ≥ 128 kbps e nomes dos arquivos (4.10), colunas `substituicao` e `primeiro_critico` (8.3), tolerância de 1 erro na codificação (9.2), critérios de exclusão (9.3), número de participantes múltiplo de 6 (2).

---

## 11. Histórico de alterações (em relação à versão original)

1. **Desenho:** de entre-sujeitos (1 ensaio, 3 grupos) para intra-sujeito com 9 ensaios (1 treino + 4 críticos + 4 controles).
2. **Estímulo:** de 3 frases diferentes para **frase-alvo física única** + frase de contexto variável.
3. **Palavras-chave:** de 1 radical (_ar) para 4 (_ar, _oça, _ado, _ente), 3 palavras cada. Radical 1 mantido do grupo (par/bar/mar).
4. **Som omitido:** de "omitido" (sem especificar) para **ruído de banda larga de 120 ms**; adicionado contraste com **silêncio**.
5. **Contrabalanceamento:** quadrado latino com 6 listas (seção 2).
6. **Reprodução:** de "quantas vezes quiser" para **máximo de 3**, registrada.
7. **Pergunta sobre ruído:** de logo após cada item (sequência sugerida) para **uma única pergunta final**.
8. **Controles:** 4 frases sem omissão, com palavras fora dos trios (antes: 3 controles sugeridos).
9. **Treino:** 1 item com feedback (antes: sugerido).
10. **Checagem de áudio:** especificada (função, pergunta, bloqueio).
11. **Instruções:** novo texto [SUGERIDO]; **debriefing** redigido [SUGERIDO].
12. **Produção do áudio:** protocolo de gravação (iPhone), roteiro, pipeline de edição e parâmetros definidos; headset JBL descartado.
13. **Formato técnico:** áudio embutido em base64; nomes dos 30 arquivos.
14. **Registro:** colunas extras redefinidas (`item_id`, `lista`, `radical`, `contexto`, `substituicao`, `palavra_esperada`, `transcricao`, `n_reproducoes`, `notou_ruido`, `palavra_ruido`, `tempo_ate_envio_ms`, `primeiro_critico`); valores das colunas comuns explicitados.
15. **Hipóteses e análise:** H1–H3 de trabalho; categorias de codificação; modelo logístico misto; análise do primeiro crítico; critérios de exclusão [SUGERIDO].
16. **Sem piloto/pré-testes:** decisão do professor; limitações registradas (seção 2.5).
17. **Pendências:** P1–P7 reavaliadas (P2, P3, P5, P6, P7 resolvidas; P1 e P4 em aberto, rebaixadas/parciais); P8–P13 novas.
18. **Situação:** `AGUARDANDO_MATERIAL`.

---

## 12. Arquivos complementares

Não cabem no Markdown; ficam fora desta especificação:

**Fornecidos pelo grupo**
- `Linguagem.pdf` — fundamentação teórica.
- `Linguagem II.pdf` — ficha técnica (1 página).

**Gravações de teste feitas pelo professor**
- `Gravação Linguagem Claude.m4a` — headset JBL Quantum 360, 1ª tomada (**descartada**: silêncio digital, banda ≤ 8 kHz).
- `Gravação Linguagem Claude HD.wav` — headset JBL Quantum 360, 2ª tomada (**descartada**, mesmos motivos).
- `Gravação linguagem Claude iPhone.m4a` — iPhone (**validada**: base para os estímulos do Radical 1).

**Estímulos de teste do Radical 1, produzidos a partir da gravação do iPhone (validados pelo professor)**
- `teste_ruido_contexto-bar_iphone.wav`
- `teste_ruido_contexto-mar_iphone.wav`
- `teste_ruido_contexto-par_iphone.wav`
- `teste_silencio_contexto-bar_iphone.wav`
- `controle_ar_original_contexto-bar_iphone.wav` (alvo sem manipulação)
- `controle_palavra_completa_bar_iphone.wav` (gravação 5, "…o bar" natural)

**Estímulos de teste produzidos a partir do headset (descartados)**
- `teste_ruido_contexto-bar.wav`, `teste_ruido_contexto-mar.wav`, `teste_ruido_contexto-par.wav`, `teste_silencio_contexto-bar.wav`, `controle_original_contexto-bar.wav`.

**A produzir (P10)**
- 30 áudios finais (seção 4.10), a partir das gravações finais do grupo.


---

## Adendo 01/12/2026 — PILOTO publicado (versão `0.9-piloto`)

Decisão do professor: pilotar com os estímulos de teste já validados do Radical 1 (gravação do iPhone).

- Checagem de áudio com um bipe gerado pelo navegador (o áudio de checagem gravado ainda não existe).
- Sem item de treino (gravação ainda não existe).
- **Um item crítico por participante**, sorteado entre 4 (coluna `lista`): 1 = ruído/bar, 2 = ruído/mar, 3 = ruído/par, 4 = silêncio/bar. Entre-sujeitos no piloto, porque há um só radical.
- Pergunta "notou algum som faltando?" logo após o item crítico; a resposta é repetida em todas as linhas.
- Depois, 2 controles: frase com "o ar" natural (contexto bar) e frase com "o bar" completo, para checar inteligibilidade. Vêm depois do crítico para não contaminá-lo.
- Áudios convertidos de WAV para MP3 (mono, 48 kHz, 160 kbps) e embutidos no HTML; o nível do ruído na janela de 120 ms foi conferido após a conversão (−23,6 dBFS no MP3 contra −23,0 dBFS no WAV).

## Adendo 02/12/2026 — novos estímulos do grupo (v2.0, slug `linguagem_frases`)

Substitui o piloto do Radical 1 e o desenho de 4 radicais/6 listas.

- **Estímulos (roteiro do grupo, 9 gravações):** 3 grupos de palavras com o mesmo final e 3 contextos cada.
  - -ER: SER ("Ele precisa ser mais responsável, sabe?"), VER ("Eu quero ver uma série hoje à noite."), TER ("Meu sonho é ter um carro.").
  - -EM: SEM ("Não posso ir, tô sem dinheiro."), VEM ("Meu aniversário é hoje, você vem?"), TEM ("Algum de vocês tem uma caneta para me emprestar?").
  - -AR: MAR ("…tomar um banho de mar?"), BAR ("…foi todo mundo pro bar beber."), PAR ("…arranjar um par para o São João.").
- **Edição:** em cada gravação, a consoante inicial da palavra-alvo e os primeiros ~25 ms da vogal (transição de formantes, que carrega pista da consoante) foram trocados por um chiado irregular com estalos, de bordas secas, no nível da fala vizinha, com um resto fraco de chiado por cima dos vizinhos (12 ms). Objetivo: soar como falha de gravação/reprodução, não como corte proposital. O "-er/-em/-ar" é mantido. Script: `editar05.py` (fora do repositório; janelas registradas abaixo). As gravações foram recortadas e normalizadas (−20 dBFS RMS na fala). Os arquivos vieram de aparelhos diferentes; três têm ruído de fundo alto (TER, TEM, MAR).
- **Janelas trocadas (s, no arquivo original do WhatsApp):** SER 1,455–1,635; VER 1,120–1,270; TER 1,565–1,705; SEM 2,245–2,445; VEM 3,100–3,205; TEM 1,375–1,470; MAR 3,575–3,725; BAR 4,210–4,335; PAR 3,705–3,830. Identificação das frases e das janelas feita por espectrograma, **sem escuta** [A CONFERIR PELO PROFESSOR/GRUPO].
- **Listas (quadrado latino):** 1 = SER, VEM, PAR; 2 = VER, TEM, MAR; 3 = TER, SEM, BAR. Cada participante ouve uma frase de cada grupo; cada contexto aparece em uma única lista; dentro de cada lista, as três consoantes de cada posição (s/v/t, s/v/t, m/b/p) aparecem uma vez. Ordem das 3 frases sorteada por participante (`ordem_itens`).
- **Equilíbrio entre participantes:** a página pede ao receptor (`GET ?acao=lista`) a lista com menos participantes, somando sessões já gravadas e sessões em andamento (reserva de 30 min). Empate: sorteio. Se o receptor não responder, sorteia e grava `lista_origem = sorteio`. Exige o `apps-script.gs` atualizado na planilha de Linguagem (nova versão da mesma implantação).
- **Fluxo:** teste de som → instruções → 3 frases (até 3 reproduções; digitar a frase ouvida) → pergunta "notou algum som faltando ou ruído?" (+ qual frase/palavra, opcional). Sem treino e sem controles nesta versão.
- **Colunas extras:** `lista`, `lista_origem`, `ordem_itens`, `item_id`, `grupo`, `contexto`, `consoante_removida`, `palavra_esperada`, `transcricao`, `transcricao_normalizada`, `contem_palavra_esperada` (1 se a palavra do contexto aparece como palavra isolada na transcrição), `contem_outra_do_grupo` (outras palavras do mesmo grupo encontradas), `contem_sufixo_isolado` (1 se escreveu só "er/em/ar"), `n_reproducoes`, `tempo_ate_envio_ms`, `posicao_na_sessao`, `notou_ruido`, `palavra_ruido`. `correto` = `contem_palavra_esperada` (classificação automática; conferir à mão).
- **Limite de inferência [SUGERIDO]:** como cada contexto tem sua própria gravação (o "-er" de SER não é o mesmo trecho sonoro do "-er" de VER), a comparação mostra que as pessoas restauram a palavra congruente com o contexto, mas parte disso pode vir de pistas acústicas residuais de cada gravação. Um controle mais forte seria colar o mesmo trecho "-er" nas três frases (exige gravações da mesma pessoa).

## Adendo 02/12/2026 (2)
- Removido o atalho Enter para avançar: o avanço é só pelo botão "Próximo". A frase continua sendo digitada.
