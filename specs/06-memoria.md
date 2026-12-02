# 06 — Memória: Fluência verbal semântica com restrições (v2)

- **Slug:** `memoria_fluencia`
- **Versão da spec:** 2.0 (01/12/2026) — revisão aprovada pelo professor sobre a versão original
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Memória.pdf` (só fundamentação teórica) + `Memória II.pdf` (mesma fundamentação + ficha técnica + ficha de hipóteses). Foi conferido que o primeiro está integralmente contido no segundo; **usar o Memória II**. Todo o conteúdo relevante de ambos está reproduzido abaixo.
- **Situação:** proposta do grupo revisada e aprovada pelo professor. Todos os pontos que bloqueavam a geração foram resolvidos (ver seção 9). Restam apenas pendências do grupo que **não bloqueiam a geração**: piloto de validação das categorias/palavras bloqueadas (P9) e reescrita das hipóteses e da duração na ficha (P10), além do aceite dos detalhes de implementação marcados [SUGERIDO] (P11).

Legenda: **[DECIDIDO]** = definido pelo professor/grupo; **[SUGERIDO]** = proposta ainda aguardando aceite; **[PENDENTE]** = falta definir.

## 1. Resumo

[DECIDIDO] Tarefa de **fluência verbal semântica com restrição temporal e monitoramento de interferência** (paradigma de origem segundo a ficha do grupo: recuperação semântica, memória de trabalho e inibição de itens previamente utilizados; Anderson, Bjork & Bjork, 1994; Feldman, 2015; Sternberg & Sternberg, 2016).

Em cada rodada aparece uma categoria (ex.: animais) e o participante digita o maior número possível de exemplares dentro de um tempo limite, uma palavra por vez (Enter). A tarefa avalia a recuperação de itens na memória semântica sob controle temporal e diferentes níveis de carga na memória de trabalho e controle inibitório. Há três "momentos" de exigência:

- **M1 — Acesso livre:** digitar exemplares relacionados ao tema dentro do tempo limite, sem restrições de palavras.
- **M2 — Restrição de repetição na rodada:** digitar exemplares válidos sem repetir palavras que já utilizou na própria rodada.
- **M3 — Bloqueio dinâmico com exibição prévia:** antes de responder, palavras previamente bloqueadas aparecem por 4 segundos na tela; em seguida, o participante deve digitar exemplares do tema sem usar essas palavras bloqueadas e sem repetir palavras já utilizadas durante a rodada.

Duração estimada: **≈ 5,5 min de tarefa; ≈ 8 min de sessão** (com consentimento, sociodemográficos e instruções gerais). A duração "aproximadamente 3 a 4 minutos" da ficha original não é viável e foi corrigida (ver P1).

## 2. Desenho

- [DECIDIDO] Fator intra-participante `momento`: M1 / M2 / M3. Categorias diferentes em cada rodada, sem repetição de categoria na sessão.
- [ALTERADO 01/12/2026: liberado no celular, por decisão do professor; a tarefa será reformulada] ~~Somente computador.~~ Em celular/tablet, exibir o aviso padrão da base e bloquear a tarefa (digitação em celular é lenta, tem autocorreção e confundiria TR com dispositivo). `modo_resposta` = `teclado`. O campo de texto deve ter `autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"`.
- [DECIDIDO] **Execução em blocos por momento** (um bloco = as 3 rodadas de um momento). A **ordem dos 3 blocos é sorteada por participante** entre 3 ordens (quadrado latino): `M1-M2-M3`, `M2-M3-M1`, `M3-M1-M2`. Isso resolve a confusão entre momento e ordem/cansaço sem o custo de trocar de regra a cada rodada.
- [DECIDIDO] **Contrabalanceamento de categorias:** 3 listas de 3 categorias (A, B, C), distribuídas aos momentos por 3 linhas de quadrado latino (seção 4.3), de modo que, ao longo da amostra, cada categoria apareça em cada momento. O sorteio da linha é **independente** do sorteio da ordem dos blocos (9 combinações possíveis por participante).
- [DECIDIDO] Sorteio simples e uniforme por participante, feito no navegador no início da sessão (a página estática não coordena participantes; o equilíbrio é aproximado e confere-se na análise).

## 3. Ensaios

Neste desenho, **ensaio = rodada** (uma categoria, um cronômetro, várias palavras).

| Etapa | Rodadas | Tempo por rodada | Observações |
|---|---|---|---|
| Treino | 3 (1 por momento, sempre na ordem M1, M2, M3) | 15 s | com feedback (ver 5); categorias exclusivas do treino |
| Principal | 9 (3 por momento) | 20 s | em 3 blocos de 3 rodadas, ordem dos blocos sorteada |

- [DECIDIDO] **Total: 3 rodadas de treino + 9 rodadas principais = 12 rodadas.** (A proposta original do grupo era 3 + 18 e 3–4 min; não cabia no tempo.)
- [DECIDIDO] Dentro de cada bloco, a ordem das 3 categorias é aleatória.
- [DECIDIDO] Estimativa de duração:
  - Treino: 3 × (0,5 s fixação + 15 s + 0,5 s intervalo) + 4 s (lista bloqueada do treino M3) ≈ 52 s.
  - Principal: 9 × 21 s + 3 × 4 s (lista bloqueada em M3) ≈ 201 s.
  - Telas de instrução ≈ 75 s.
  - **Total ≈ 328 s ≈ 5,5 min** de tarefa, mais ≈ 2–3 min de consentimento e sociodemográficos.
- [DECIDIDO] Texto da original do grupo (para registro): "Bloco de Treino: 3 ensaios (1 de cada momento) com feedback visual imediato para familiarização com a interface e com as regras de não-repetição. Bloco Principal: 18 ensaios apresentados em ordem aleatória e contrabalanceada (6 ensaios do Momento 1, 6 do Momento 2 e 6 do Momento 3), sem repetição de temas/categorias entre os ensaios." A parte de "sem repetição de temas/categorias entre os ensaios" foi mantida; o número de ensaios e a aleatorização total foram substituídos pelo desenho acima.

## 4. Estímulos

### 4.1 Sequência de uma rodada

[DECIDIDO]

1. **Fixação:** cruz "+" central por **500 ms**.
2. **Somente em M3:** **lista de palavras bloqueadas** no centro da tela por **4000 ms**, e depois ela desaparece. Em M1 e M2 esta etapa não existe.
3. **Categoria + cronômetro + campo de texto:** aparece o nome da categoria (sem restrição de letra inicial), um **cronômetro visual regressivo** (20 s no principal, 15 s no treino) e o campo de texto com foco automático. O clock da rodada, `tr_desde_inicio_ms` e o cronômetro começam **no primeiro quadro em que a categoria aparece** (`requestAnimationFrame`); os 4 s da lista bloqueada **não** entram na contagem.
4. **Fim do tempo:** ao zerar o cronômetro, o campo é desabilitado. Se havia texto digitado e não enviado, ele é gravado como palavra com `fora_do_tempo = 1`.
5. **Intervalo entre rodadas:** 500 ms (tela em branco) até a fixação seguinte.

Entre blocos: tela de instrução com a regra do momento (seção 6). Entre o treino e o principal: tela "O treino acabou, agora começa para valer" (padrão da base).

[SUGERIDO] Layout: categoria em fonte de 48 px (padrão da base) no topo; cronômetro regressivo numérico ou barra abaixo da categoria; campo de texto centralizado; contador "palavras: N" discreto; lista bloqueada em fonte de 48 px, uma palavra por linha ou separadas por espaço. Teclas digitadas durante a fixação e a lista bloqueada são ignoradas pelo campo e contadas em `antecipacoes`.

### 4.2 Categorias e palavras bloqueadas

[DECIDIDO] Só categorias **abertas** e de tamanho parecido; **"meses do ano" fica fora** (categoria fechada, aprendida em ordem, com teto de 12; vira recordação serial). No M3, a lista bloqueada tem **4 palavras**, escolhidas como exemplares frequentes da categoria. Como o quadrado latino faz toda categoria cair em M3 para algum participante, **todas** as categorias (principais e a de treino M3) têm lista bloqueada.

**Treino** (nunca reaparecem no principal; a instrução usa estes como exemplos):

| Momento | Categoria | Palavras bloqueadas (só no M3) |
|---|---|---|
| M1 | bebidas | — |
| M2 | materiais escolares | — |
| M3 | brinquedos | boneca, bola, carrinho, pipa |

**Principal** (9 categorias, em 3 listas de contrabalanceamento):

| Lista | Categoria | Palavras bloqueadas (4) | Variantes que também contam como bloqueadas |
|---|---|---|---|
| A | animais | cachorro, gato, cavalo, leão | — |
| A | frutas | banana, maçã, laranja, uva | — |
| A | profissões | médico, professor, advogado, engenheiro | médica, professora, advogada, engenheira |
| B | objetos de cozinha | panela, faca, colher, garfo | — |
| B | peças de roupa | camisa, calça, short, vestido | — |
| B | instrumentos musicais | violão, piano, bateria, flauta | — |
| C | esportes | futebol, vôlei, basquete, natação | — |
| C | meios de transporte | carro, ônibus, avião, bicicleta | — |
| C | ferramentas | martelo, serra, alicate, furadeira | — |

- [DECIDIDO] Estas são as listas iniciais, adotadas para a geração. O grupo pode **substituí-las após o piloto sem nova aprovação**, desde que mantenha 4 palavras bloqueadas por categoria e categorias abertas (P9).
- [DECIDIDO] **Critério para as bloqueadas:** os 4 exemplares mais produzidos numa amostra-piloto (5 a 10 pessoas por categoria), com força semelhante entre categorias (para o efeito de M3 não variar por categoria).
- [DECIDIDO] **Implementação:** categorias, bloqueadas e variantes ficam num único objeto `CATEGORIAS` no topo do arquivo, fácil de trocar.
- [DECIDIDO] Categorias de exemplo citadas na ficha original ("meses do ano, profissões ou animais") não devem ser usadas como exemplos na instrução, porque são ou categorias do principal ou categoria fechada.

### 4.3 Atribuição aos momentos

[DECIDIDO] Cada participante sorteia uma das 3 linhas (`lista_contrabalanceamento` = 1, 2 ou 3):

| Linha | M1 | M2 | M3 |
|---|---|---|---|
| 1 | Lista A | Lista B | Lista C |
| 2 | Lista B | Lista C | Lista A |
| 3 | Lista C | Lista A | Lista B |

Sorteia, de forma independente, uma das 3 ordens de blocos (`ordem_blocos`): `M1-M2-M3`, `M2-M3-M1` ou `M3-M1-M2`.

## 5. Resposta

- [DECIDIDO] Digitar **uma palavra** no campo de texto livre e pressionar **Enter** (ou clicar no botão "Enviar") para cada palavra emitida dentro da rodada. Enter com campo vazio é ignorado. Ignorar `event.repeat`.
- [DECIDIDO] **(P5)** A palavra enviada some do campo; as palavras já digitadas **não** ficam visíveis na tela (para não eliminar a exigência de memória de trabalho, que sustenta a hipótese de M2). Aparece apenas um **contador de palavras** ("palavras: N").
- [DECIDIDO] **No bloco principal o sistema não avisa** se a palavra é repetida ou bloqueada: aceita e registra. O erro de repetição/bloqueio, portanto, depende da monitoração do participante.
- [DECIDIDO] **Feedback só no treino:** apresentação de feedback visual imediato após cada palavra, para familiarização com a interface e com as regras de não repetição.
- [SUGERIDO] Textos do feedback do treino: "Palavra repetida", "Palavra bloqueada" (M3) e, quando correta, uma confirmação curta (ex.: "Ok"). Sem indicar se a palavra pertence ou não à categoria.
- [DECIDIDO] **TR** = intervalo, em ms, entre a apresentação do estímulo (categoria) e o envio da 1ª resposta, e entre respostas sucessivas na rodada. O fim do intervalo é o **Enter** (ou clique em "Enviar"), arredondado a 1 casa (padrão da base).
- [SUGERIDO] Registrar também o instante da **1ª tecla** de cada palavra (coluna `primeira_tecla_ms`), para separar o tempo de recuperação do tempo de digitação.

## 6. Instruções ao participante

[DECIDIDO] Texto da ficha do grupo, com **um único ajuste**: o exemplo "(ex.: meses do ano, profissões ou animais)" foi trocado por "(ex.: bebidas ou brinquedos)", pois as categorias do exemplo não devem coincidir com as do principal e "meses do ano" é categoria fechada. O sentido do texto não foi alterado.

> **Instrução geral (antes do treino):**
> "Nesta tarefa, aparecerá um tema ou categoria na tela (ex.: bebidas ou brinquedos). Você terá um tempo delimitado para digitar palavras válidas relacionadas a esse tema e pressionar Enter. ATENÇÃO às regras de cada momento:
> • No Momento 1, qualquer palavra válida relacionada ao tema é aceita.
> • No Momento 2, você não pode repetir nenhuma palavra que já tenha digitado naquela rodada.
> • No Momento 3, uma lista de palavras bloqueadas aparecerá por 4 segundos no início da rodada — memorize-as, pois você não poderá digitar nenhuma delas nem repetir palavras que já tiver usado durante a rodada.
> Responda o mais rápido e corretamente possível dentro do tempo limite."

[DECIDIDO] **Tela de instrução antes de cada bloco** (treino e principal): repete apenas a regra do momento do bloco que começa, com as frases do texto acima:

- **M1:** "No Momento 1, qualquer palavra válida relacionada ao tema é aceita."
- **M2:** "No Momento 2, você não pode repetir nenhuma palavra que já tenha digitado naquela rodada."
- **M3:** "No Momento 3, uma lista de palavras bloqueadas aparecerá por 4 segundos no início da rodada — memorize-as, pois você não poderá digitar nenhuma delas nem repetir palavras que já tiver usado durante a rodada."

Em todas as telas de bloco, repetir a frase final: "Responda o mais rápido e corretamente possível dentro do tempo limite." Em cada bloco do principal informar que são 3 rodadas de 20 s; no treino, 3 rodadas de 15 s (uma de cada momento).

[DECIDIDO] **Encerramento:** agradecimento, sem resumo de desempenho e sem debriefing (a spec original não os pede; não há manipulação oculta). [SUGERIDO] Se o professor quiser, pode-se acrescentar uma frase informando que a tarefa estuda a recuperação de palavras na memória sob diferentes regras.

## 7. Registro

[DECIDIDO] Aqui **cada linha é uma palavra digitada**, não uma rodada. Colunas comuns (base) + colunas extras abaixo. Treino também é enviado (`tipo_ensaio = treino`), e a análise o exclui.

**Colunas extras (depois das comuns, `snake_case`, sem acento):** `rodada`, `momento`, `categoria`, `lista_contrabalanceamento`, `ordem_blocos`, `palavras_bloqueadas`, `palavra`, `palavra_normalizada`, `ordem_na_rodada`, `tr_desde_inicio_ms`, `intervalo_desde_anterior_ms`, `repetida`, `bloqueada`, `fora_do_tempo`. [SUGERIDO] Adicionar `primeira_tecla_ms`.

**Preenchimento:**

| Coluna | Conteúdo |
|---|---|
| `rodada` | nº da rodada na sessão (1 a 12, treino incluso); coincide com `ensaio_global` (mantida porque a spec original a lista) |
| `momento` | M1 / M2 / M3 (igual a `condicao`) |
| `categoria` | nome da categoria da rodada (igual a `estimulo`) |
| `lista_contrabalanceamento` | 1, 2 ou 3 (linha do quadrado latino); no treino, vazio |
| `ordem_blocos` | `M1-M2-M3`, `M2-M3-M1` ou `M3-M1-M2` (da sessão) |
| `palavras_bloqueadas` | as 4 palavras separadas por `;` em rodadas M3; vazio nas demais |
| `palavra` | como digitada |
| `palavra_normalizada` | minúsculas, sem acento, sem espaços extras (**não** remove "s") |
| `ordem_na_rodada` | 1, 2, … dentro da rodada |
| `tr_desde_inicio_ms` | do aparecimento da categoria até o Enter (acumulado) |
| `intervalo_desde_anterior_ms` | do Enter anterior até este Enter; vazio na 1ª palavra |
| `tr_ms` (comum) | igual ao intervalo desde o evento anterior (para a 1ª palavra, igual a `tr_desde_inicio_ms`) |
| `repetida` | 1 se a palavra (normalizada) já foi digitada antes na mesma rodada; registrada em **todos** os momentos |
| `bloqueada` | 1 se a palavra está na lista bloqueada (inclui as variantes de gênero); só tem sentido em M3, 0 nos demais |
| `fora_do_tempo` | 1 se foi digitada e não enviada ao zerar o cronômetro |
| `condicao` (comum) | momento |
| `bloco` (comum) | [SUGERIDO] `treino`, `principal_1`, `principal_2`, `principal_3` (posição do bloco na sessão) |
| `resposta` (comum) | igual a `palavra` |
| `resposta_correta` | vazio |

**Regras:**

- [DECIDIDO] **Rodada sem nenhuma palavra:** gravar **uma linha** com `sem_resposta = 1`, `palavra` vazia e `tr_ms` vazio, para que a rodada não desapareça dos dados.
- [DECIDIDO] **`correto`:** M1 = 1 se dentro do tempo; M2 = 1 se dentro do tempo e **não** repetida; M3 = 1 se dentro do tempo, **não** repetida e **não** bloqueada. A **validade semântica** ("é mesmo um animal?") não é checada pelo sistema; é codificada depois, na análise, por 2 pessoas do grupo (P6).
- [DECIDIDO] **Normalização e comparação (P8):** `repetida` e `bloqueada` comparam a `palavra_normalizada` **e** a versão sem "s"/"es" final (nos dois lados, para não falhar em *lápis*, *ônibus*, *óculos*), mais as **variantes de gênero** da tabela 4.2. Erros de digitação (distância de edição 1) são apenas sinalizados na análise, nunca excluídos nem usados para alterar `correto`.
- [DECIDIDO] **Medidas por rodada** (calculadas na análise, não gravadas): nº de palavras únicas, válidas e não bloqueadas; latência da 1ª palavra; intervalo médio entre palavras.
- [DECIDIDO] `antecipacoes` = teclas apertadas durante a fixação ou a lista bloqueada, registradas na 1ª linha da rodada (demais linhas = 0). `resposta_muito_rapida` = `tr_ms` < 150 (só sinaliza).
- [DECIDIDO] Aba da planilha: `memoria_fluencia`.

## 8. Hipóteses e análise

### 8.1 Fundamentação teórica enviada pelo grupo (Memória.pdf, repetida no Memória II)

> A memória é entendida como um processo cognitivo ativo e construtivo, composto por três etapas básicas: codificação, armazenamento e recuperação. As informações armazenadas são constantemente reeditadas e reinterpretadas com base em novos elementos sensoriais, semânticos e afetivos (Enciclopédia Psi, s.d.). Na codificação, as informações sensoriais são transformadas em códigos que o cérebro pode guardar; no armazenamento, essa representação é mantida e organizada ao longo do tempo, como um livro classificado e colocado em uma estante; na evocação, o material armazenado retorna à consciência. A lembrança é a capacidade de recuperar informações da memória de longo prazo, o reconhecimento é a de identificá-las como já aprendidas, e o esquecimento ocorre quando não é possível acessá-las.
>
> Segundo o modelo de Atkinson e Shiffrin, a informação passa por três armazenamentos: memória sensorial, de curto prazo e de longo prazo. A sensorial guarda, por um instante, uma réplica quase exata do estímulo, como na memória icônica (visual) e na ecoica (auditiva) (Feldman, 2015, p. 206). A informação atendida segue para a memória de curto prazo, que a retém por 15 a 25 segundos e comporta cerca de sete agrupamentos (Feldman, 2015, p. 206-208). Pelo ensaio, em especial o elaborativo, ela pode ser transferida para a memória de longo prazo, de armazenamento relativamente permanente (Feldman, 2015, p. 209). Muitos teóricos entendem a memória de curto prazo como memória de trabalho, que também permite utilizar a informação e reúne a alça fonológica (verbal e sonora), o esboço visuoespacial (imagens e espaço) e o executivo central, que coordena esses processos (Feldman, 2015, p. 210).
>
> A memória de longo prazo divide-se em declarativa e não declarativa. A declarativa envolve a recordação consciente de fatos e eventos e inclui a memória semântica, que guarda fatos, conceitos, regras e linguagem, e a episódica, que armazena experiências pessoais situadas em tempo e local específicos. Na semântica, os conceitos se organizam em três níveis hierárquicos: categorias superordenadas (p. ex., peças de mobília), de nível básico (cadeira) e subordinadas (poltrona) (Rosch et al., 1976, como citado em Eysenck & Keane, 2017, p. 276). A não declarativa, ou processual, guarda habilidades e hábitos e se revela em mudanças de comportamento, sem recuperação consciente (Feldman, 2015, p. 211-212).
>
> Para avaliar esses sistemas, a psicologia cognitiva desenvolveu paradigmas experimentais e testes padronizados. As tarefas de recordação incluem a recordação livre, em que se reproduz uma lista sem dicas e em qualquer ordem; a serial, na mesma ordem de apresentação; e a com pistas, em que uma dica auxilia a recuperação. Já a memória de reconhecimento pode envolver recordação ou familiaridade, distintas pela quantidade de detalhes recuperados: na recordação, lembramos o contexto do contato (p. ex., onde conhecemos uma pessoa e o que conversamos); na familiaridade, sentimos que já vimos algo, mas não lembramos onde ou quando.

**Referências do grupo (fundamentação):**

- Enciclopédia Psi. (s.d.). Processos da memória. https://enciclopediapsi.com.br/processos-damemoria
- Eysenck, M. W., & Keane, M. T. (2017). *Manual de psicologia cognitiva* (7. ed.; L. F. M. Dorvillé & S. M. M. da Rosa, Trads.). Artmed.
- Feldman, R. S. (2015). *Introdução à psicologia* (10. ed.; D. Bueno, Trad.). AMGH.

### 8.2 Hipóteses e fundamentação enviadas pelo grupo (Ficha de hipóteses, texto original)

**Momento 1.** *Hipótese:* "é apresentado um tema e o jogador precisa digitar palavras relacionadas a ele dentro do tempo delimitado. Como nenhuma limitação é apresentada, espera-se que a resposta seja rápida." *Fundamentação:* "A tarefa é de recordação com pistas (cued recall): o tema funciona como pista de recuperação para o conhecimento armazenado na memória semântica, que guarda fatos e conceitos organizados em hierarquias de categorias (Rosch et al., 1976, citado no texto da disciplina). Segundo Anderson, Bjork e Bjork (1994), a pista ativa em paralelo todos os exemplares associados a ela, e os mais fortes, isto é, de maior frequência taxonômica, são recuperados primeiro e com mais facilidade. Como não há restrição, não há competição a resolver nem informação extra a monitorar, o que sustenta a hipótese de resposta rápida."

**Momento 2.** *Hipótese:* "adiciona-se a condição de que as palavras já utilizadas não podem ser repetidas, ainda dentro de um tempo limite. Os limites são construídos durante a própria rodada, de modo que o acesso é livre. O participante terá mais dificuldade do que no primeiro momento, por causa das limitações, mas será mais rápido do que no terceiro." *Fundamentação:* "O jogador precisa manter na memória de trabalho as palavras que já digitou (Feldman, 2015), o que envolve o executivo central e a alça fonológica. Além disso, o artigo de Anderson et al. (1994) reúne estudos de interferência de saída: a probabilidade de recordar um item diminui conforme ele ocupa uma posição mais tardia na sequência, e gerar exemplares de uma categoria torna-se mais lento e sujeito a mais falhas (Roediger & Schmidt, 1980; Blaxton & Neely, 1983; Brown, 1981). As palavras já ditas foram recuperadas e fortalecidas, de modo que continuam competindo e precisam ser descartadas. Por isso, espera-se desempenho mais lento do que no momento 1."

**Momento 3.** *Hipótese:* "palavras bloqueadas são determinadas previamente (aparecendo por 4 segundos no começo da rodada) e, junto com elas, as palavras já utilizadas durante a rodada não poderão ser usadas novamente. Nesse bloqueio dinâmico, o participante demorará mais a responder, pois, além de manter em mente as palavras bloqueadas originais, terá de lembrar das palavras já utilizadas. Assim, demorará mais do que nos outros momentos." *Fundamentação:* "Neste momento a carga cognitiva é maior. A memória de trabalho comporta cerca de sete agrupamentos de informação e retém o conteúdo por poucos segundos sem ensaio (Feldman, 2015), e o jogador precisa manter duas listas: as palavras bloqueadas e as já utilizadas. Anderson et al. (1994) descrevem dois efeitos relevantes. O primeiro é a supressão: durante a recuperação, os competidores são inibidos, e os mais fortes, que costumam ser as primeiras respostas a surgir, são os mais afetados. Se as palavras bloqueadas forem exemplares fortes do tema, o jogador terá de suprimir justamente as respostas mais acessíveis. O segundo é a inibição por pistas parciais (part-set cuing): apresentar alguns exemplares de uma categoria prejudica a recordação dos demais (Rundus, 1973; Roediger, 1974, citados no artigo), efeito que se assemelha ao das palavras exibidas por 4 segundos no início da rodada. Por fim, decidir se uma palavra candidata já foi bloqueada ou usada envolve reconhecimento, que pode se apoiar apenas na familiaridade, sem recuperação de detalhes sobre a origem da informação. Esses fatores sustentam a hipótese de maior tempo de resposta neste momento."

**Referência do grupo (hipóteses):**

- Anderson, M. C.; Bjork, R. A.; Bjork, E. L. Remembering can cause forgetting: retrieval dynamics in long-term memory. *Journal of Experimental Psychology: Learning, Memory, and Cognition*, v. 20, n. 5, p. 1063-1087, 1994.
- Feldman, R. S. *Introdução à psicologia*. 10. ed. Tradução de Daniel Bueno. Porto Alegre: AMGH, 2015.

(A ficha técnica também cita Sternberg & Sternberg, 2016, sem referência completa; o grupo deve completá-la — ver P10.)

### 8.3 Hipóteses revisadas [DECIDIDO]

A hipótese original do grupo (TR: M1 < M2 < M3) passa a ser secundária (H4). As medidas principais são as menos sensíveis ao declínio natural da produção ao longo da rodada.

- **H1 (principal):** número de palavras únicas, válidas e não bloqueadas por rodada: M1 ≥ M2 > M3.
- **H2:** latência da 1ª palavra: M1 < M3 (M2 intermediária ou próxima de M1).
- **H3:** intrusões de palavras bloqueadas ocorrem apenas em M3; repetições mais frequentes em M2 e M3 do que em M1.
- **H4 (secundária, hipótese original do grupo):** intervalo médio entre palavras: M1 < M2 < M3, **controlando `ordem_na_rodada`** (a produção desacelera naturalmente ao longo da rodada).
- **M1 vs. M2** é tratada como comparação **exploratória** (P7): como em M1 ninguém repete espontaneamente, a diferença esperada é pequena; um resultado nulo também é discutido no pôster.
- Limitação a registrar: em M3 há dois fatores confundidos, carga de memória de trabalho (4 palavras mantidas) e remoção dos exemplares mais fortes da categoria.

### 8.4 Análise prevista

- [DECIDIDO] **Análise principal:** modelos mistos com participante e categoria como efeitos aleatórios. Contagem (Poisson ou binomial negativa) para H1; linear com log do TR para H2 e H4; logística mista para H3. Justificativa: as palavras estão aninhadas em rodadas, que estão aninhadas em participantes; ignorar isso infla a significância.
- [DECIDIDO] **Análise secundária (plano do grupo):** média por participante × momento → ANOVA de medidas repetidas (ou Friedman) + post-hoc.
- [DECIDIDO] Exclusão: treino fora; a ordem dos blocos e a lista entram como covariáveis/checagens de equilíbrio.
- [SUGERIDO] Fundamentação adicional ao grupo: a tarefa é de **produção de exemplares da memória semântica com controle executivo**, e não "recordação com pistas" de itens estudados (não há fase de estudo). Referências a conferir antes de citar: Troyer, Moscovitch & Winocur (1997), *Neuropsychology*, 11, 138–146 (*clustering* e *switching*); Rosen & Engle (1997), *Journal of Experimental Psychology: General*, 126, 211–227 (memória de trabalho e recuperação); Bousfield & Sedgewick (1944), *Journal of General Psychology* (declínio da produção ao longo do tempo).

## 9. Pendências

Todas as pendências originais (P1–P8) estão resolvidas. P9–P11 são novas e **não bloqueiam a geração**.

| # | Tipo (original) | Problema | Situação | Como foi resolvida / o que falta |
|---|---|---|---|---|
| P1 | bloqueante | Tempo de cada rodada não definido; 21 rodadas não cabem em 3–4 min. | **Resolvida** | 9 principais × 20 s + 3 treino × 15 s, total ≈ 5,5 min de tarefa e ≈ 8 min de sessão. Duração da ficha corrigida de "3 a 4 min" para ≈ 8 min (o grupo atualiza a ficha: P10). |
| P2 | bloqueante | Faltam as categorias e as listas bloqueadas. | **Resolvida** | 12 categorias (3 treino + 9 principais) e 10 listas de 4 bloqueadas (9 principais + 1 de treino), em 4.2. São valores iniciais; validação por piloto fica em P9. |
| P3 | orientação ao grupo | "Meses do ano" é categoria fechada. | **Resolvida** | Só categorias abertas; "meses do ano" retirado da instrução e das categorias. |
| P4 | decisão do professor | Momentos intercalados aumentam o custo de alternância; blocos confundem momento com ordem. | **Resolvida** | Blocos por momento, com **ordem dos blocos sorteada** entre 3 ordens (quadrado latino), em vez de ordem fixa M1→M2→M3. |
| P5 | decisão do grupo | Palavras já digitadas ficam visíveis? | **Resolvida** (decidida pelo professor; informar o grupo) | Não ficam visíveis; só contador de palavras. Sem aviso de repetição/bloqueio no principal; feedback só no treino. |
| P6 | bloqueante (regra) | "Erro de categoria" não é validável automaticamente. | **Resolvida** | O sistema verifica repetição, bloqueio e tempo; a validade semântica é codificada depois, por 2 pessoas do grupo. |
| P7 | orientação ao grupo | M1 e M2 tendem a ser quase idênticos. | **Resolvida** | M1 e M2 mantidos separados; comparação tratada como exploratória; resultado nulo é discutido no pôster. |
| P8 | menor | Normalização para decidir "repetida/bloqueada". | **Resolvida** | Normalizada (minúsculas, sem acento, sem espaços extras) e versão sem "s"/"es" final; variantes de gênero listadas; erros de digitação só sinalizados (seção 7). |
| P9 | grupo (novo) | Validar categorias e bloqueadas em piloto. | **Em aberto** | Piloto de 5–10 pessoas por categoria; manter 4 bloqueadas por categoria; trocar apenas o objeto `CATEGORIAS`. Antes de publicar para a turma. |
| P10 | grupo (novo) | Reescrever hipóteses (H1–H4) e corrigir duração e referência faltante (Sternberg & Sternberg, 2016) na ficha/pôster. | **Em aberto** | Atualizar a ficha técnica e a ficha de hipóteses conforme as seções 3 e 8.3. |
| P11 | professor (novo) | Aceite dos detalhes [SUGERIDO]: layout, textos de feedback do treino, coluna `primeira_tecla_ms`, rótulos de `bloco`, frase opcional de encerramento, referências adicionais. | **Em aberto** | Detalhes de implementação; o gerador usa os valores sugeridos se não houver objeção. |

## 10. Histórico de alterações

Em relação à versão original (`ESPECIFICACAO.md`), esta versão 2.0 muda:

1. **Resumo e Situação:** reescritos com o status atual; incluído o texto completo do grupo para os três momentos.
2. **Desenho:** acrescentados *somente computador*, *blocos por momento com ordem dos blocos sorteada (quadrado latino)* e *contrabalanceamento de categorias por 3 listas*, com sorteios independentes.
3. **Ensaios:** de 3 treino + 18 principais (3–4 min declarados) para **3 treino (15 s) + 9 principais (20 s)**, ≈ 5,5 min; estimativa de duração detalhada.
4. **Estímulos:** nova subseção da sequência da rodada (fixação 500 ms → lista bloqueada 4 s em M3 → categoria + cronômetro + campo); **12 categorias e 10 listas de 4 palavras bloqueadas** incluídas por extenso, com variantes de gênero em *profissões*; regra de que "meses do ano" fica fora; exemplos da instrução trocados para categorias de treino.
5. **Resposta:** decidido que as palavras já digitadas não ficam visíveis (contador apenas), que não há aviso no principal, que o feedback existe só no treino e que o TR termina no Enter; sugeridas a coluna `primeira_tecla_ms` e os textos de feedback.
6. **Instruções:** texto do grupo mantido, com ajuste do exemplo; incluídas as telas de instrução de cada bloco e a frase final repetida.
7. **Registro:** novas regras — linha para rodada sem palavra (`sem_resposta = 1`); `repetida` registrada em todos os momentos e `correto` penaliza repetição só em M2/M3 e bloqueio só em M3; `fora_do_tempo` definido; normalização com versão sem "s" e variantes; nova coluna `ordem_blocos`; medidas por rodada definidas; definição de `tr_ms`, `rodada` e `antecipacoes`.
8. **Hipóteses e análise:** incluídos por extenso a fundamentação e as hipóteses originais do grupo; nova família H1–H4 (número de palavras válidas como medida principal; TR por intervalo como secundária, com covariável `ordem_na_rodada`); análise principal por modelos mistos, plano do grupo como secundária; limitação de M3 registrada; referências adicionais sugeridas.
9. **Pendências:** P1–P8 resolvidas e documentadas; adicionadas P9 (piloto), P10 (ficha do grupo) e P11 (aceite dos detalhes [SUGERIDO]).
10. **Status:** de "não cabe no tempo / faltam listas / validação semântica sem regra" para **PRONTA_PARA_GERAR**, com pendências do grupo que não bloqueiam.

## 11. Arquivos complementares

Nenhum áudio ou imagem de conteúdo experimental foi enviado. Os arquivos de origem são:

- `Memória.pdf` (2 páginas; fundamentação teórica; integralmente contido no Memória II; imagem apenas no cabeçalho institucional da UFRN).
- `Memória II.pdf` (7 páginas; fundamentação + ficha técnica da tarefa + ficha de hipóteses; imagem apenas no cabeçalho institucional da UFRN).


---

## Adendo 02/12/2026 — REFORMULAÇÃO pelo professor (versão da tarefa `2.0`)

A tarefa de fluência verbal foi substituída por uma tarefa de **aprendizagem de listas com recordação tardia** (palavras e imagens). O slug mudou para `memoria_aprendizagem` (os dados vão para uma aba com esse nome na mesma planilha). Funciona em computador e celular.

### Estrutura
| Etapa | O que acontece |
|---|---|
| 1 — Lista de palavras | 5 vezes: lista inteira (15 palavras) por 30 s → recordação livre |
| 2 — Imagens | 5 vezes: as 15 imagens por 30 s → recordação livre (escrevendo o nome) |
| 3 — Recordação tardia das palavras | 1 recordação, sem nova apresentação |
| 4 — Recordação tardia das imagens | 1 recordação, sem nova apresentação |

A etapa 2 funciona como intervalo (e interferência) entre a aprendizagem das palavras e a recordação tardia.

### Instruções
- Etapa 1 (texto do professor): "Você fará uma atividade que se repetirá algumas vezes. Primeiro verá uma lista de palavras e terá um tempo de 30 segundos para ler e tentar memorizar. Logo após, você deverá escrever as palavras que conseguir lembrar dessa lista. Não precisa escrever na ordem que foi apresentada. Essa atividade acontecerá algumas vezes e você deverá sempre escrever todas as palavras que conseguir lembrar."
- Etapa 2 [SUGERIDO, adaptação do texto da etapa 1]: "Agora você fará a mesma atividade, mas com imagens. Primeiro verá um conjunto de imagens e terá um tempo de 30 segundos para observar e tentar memorizar. Logo após, você deverá escrever o nome das imagens que conseguir lembrar. Não precisa escrever na ordem que foi apresentada. Essa atividade acontecerá algumas vezes e você deverá sempre escrever todas as imagens que conseguir lembrar."
- Etapa 3 (texto do professor): "Agora você deverá escrever todas as palavras que conseguir lembrar daquela lista de palavras que repetimos algumas vezes."
- Etapa 4 [SUGERIDO, mesmo modelo]: "Agora você deverá escrever todas as imagens que conseguir lembrar daquele conjunto de imagens que repetimos algumas vezes."

### Apresentação
- Lista e imagens sempre na mesma ordem, em todas as apresentações e para todos os participantes. Barra de tempo discreta durante os 30 s; "Apresentação n de 5".
- **Palavras** (concretas e comuns, sem relação com as imagens) [SUGERIDO]: PANELA, CAVALO, JANELA, LIVRO, SAPATO, GARRAFA, TAMBOR, ESCOLA, CAMISA, PRAIA, MOEDA, ESPELHO, BANCO, VIOLÃO, CEBOLA.
- **Imagens** (ícones pretos desenhados na própria página, no estilo dos ícones do PowerPoint) [SUGERIDO]: estrela, coração, casa, chave, guarda-chuva, lâmpada, relógio, peixe, árvore, sol, lua, nuvem, xícara, sino, barco.

### Recordação
- Um campo por vez ("Palavra n de 15"), botão **Próxima** (ou Enter), sem limite de tempo; no 15º campo o botão vira **Concluir**. Botão **Lembro apenas dessas palavras/imagens** encerra antes. As respostas já dadas não ficam visíveis.
- Correção automática (a digitação original é sempre gravada para conferência): minúsculas, sem acento, sem "s" final; aceita sinônimos nas imagens (ex.: sombrinha → guarda-chuva; caneca → xícara; veleiro/navio → barco; luz → lâmpada) e 1 erro de digitação em palavras de 5+ letras (`tipo_correspondencia` = exata / sinonimo / aproximada).

### Registro
- Uma linha por resposta (`tipo_ensaio = experimental`) e uma linha de resumo por recordação (`tipo_ensaio = resumo`).
- Colunas extras: `etapa`, `material` (palavras/imagens), `tipo_recordacao` (imediata/tardia), `tentativa` (1–5), `ordem_resposta`, `palavra`, `palavra_normalizada`, `item_correspondente`, `tipo_correspondencia`, `repetida`, `intrusao`, `tr_desde_inicio_ms`, `intervalo_desde_anterior_ms`, `primeira_tecla_ms`; no resumo: `acertos_unicos`, `intrusoes`, `repeticoes`, `n_respostas`, `tempo_recordacao_ms`, `encerramento` (`15_campos` / `botao_lembro_apenas`).
- `correto` = 1 quando a resposta corresponde a um item ainda não relatado naquela recordação.

### Análise sugerida
Curva de aprendizagem (acertos nas tentativas 1–5) para palavras e para imagens (ANOVA de medidas repetidas ou Friedman, com material × tentativa); efeito de superioridade da imagem (palavras vs imagens); esquecimento (tentativa 5 vs recordação tardia); intrusões e repetições.

### Duração
Cerca de 15 a 20 minutos (10 exposições de 30 s + 12 recordações). Vale cronometrar no piloto.

As seções anteriores desta especificação (fluência verbal) ficam apenas como histórico.

## Adendo 02/12/2026 (2) — listas dos alunos (v2.1)

- **Palavras** (lista indicada pelo grupo): BOLA, MACHADO, BONECA, CARRO, ÁRVORE, AVIÃO, TÊNIS, PULSEIRA, PORTA, PESSOA, ÓCULOS, SOFÁ, PRAIA, AREIA, MAR.
- **Imagens** (ícones pretos desenhados na página): casa, bolo, cachorro, flor, navio, cadeira, estante, perfume, chuveiro, vestido, garfo, lençol, banana, maçã, uva.
- Nomes alternativos aceitos na correção automática: cachorro (cão, cadela, cachorrinho), navio (barco, embarcação, cruzeiro, transatlântico), estante (prateleira, estante de livros, livros, biblioteca), perfume (frasco, frasco/vidro de perfume, colônia), chuveiro (ducha, banho), lençol (lençóis), flor (margarida), uva (uvas, cacho, cacho de uva/uvas), bolo (bolo de aniversário), casa (casinha, lar). Respostas como "toalha", "cortina" ou "cama" para o lençol ficam como intrusão, mas a digitação original fica gravada para conferência manual.
- Removidos os indicadores "Apresentação n de 5" (tela das listas) e "Palavra/Imagem n de 15" (recordação). O 15º campo continua encerrando a recordação ("Concluir").

## Adendo 02/12/2026 (3)
- Removido o atalho Enter para avançar entre os campos de recordação: o avanço é só pelo botão "Próxima"/"Concluir". As palavras continuam sendo digitadas.
- Ícone do vestido redesenhado (alças, corpete com decote, cinto com fivela, saia rodada com barra ondulada e pregas). Aceito também "vestidinho".
