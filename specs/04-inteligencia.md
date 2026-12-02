# 04 — Inteligência: Raciocínio analógico (manipulação de complexidade, inspirada na análise de componentes de Sternberg)

- **Slug:** `inteligencia_analogias`
- **Versão da especificação:** v2 (consolida a spec original + todas as decisões e sugestões deste projeto)
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Inteligência.pdf` (fundamentação teórica + ficha técnica + perguntas e previsões), `ESPECIFICACAO.md` (v1)
- **Situação:** **bloqueada** apenas por P1 (faltam os 16 itens). Demais itens estão definidos ou aguardam aceite.

Legenda: **[DECIDIDO]** = definido; **[SUGERIDO]** = proposta que aguarda aceite do professor; **[PENDENTE]** = falta informação.

## 1. Resumo

Analogias verbais `A : B :: C : ?`, com 3 alternativas. Compara itens de **baixa complexidade** (relação direta, cotidiana, de 1º nível; a correta é o associado mais forte de C) e de **alta complexidade** (relação a ser transferida para outro domínio; a correta exige aplicar a relação A→B e não é o associado dominante de C; os dois distratores são associados fortes de C). Registra TR e acurácia por condição.

**Origem teórica (grupo):** paradigma de Processamento de Informação; Teoria Componencial do Raciocínio Analógico de Sternberg. Segundo Sternberg (2010, p. 487), a análise de componentes decompõe tempos de reação e taxas de erro nos processos que compõem a tarefa. Na formação de analogias, esses processos são codificação, inferência, mapeamento e aplicação. A ficha técnica do grupo descreve a tarefa como adaptação do paradigma clássico A : B :: C : D ao formato web: o participante analisa o par A e B, descobre a regra que os conecta e a aplica a C para escolher a alternativa correta.

**Escopo da inferência [SUGERIDO]:** a tarefa **manipula a complexidade** da analogia e mede o TR **global** e a acurácia. Ela **não** separa codificação, inferência, mapeamento e aplicação (isso exigiria pré-sinalização, como nos estudos de Sternberg). A justificativa do grupo deve ser lida assim: "manipulação da complexidade da analogia sobre o TR global e a acurácia".

**Fundamentação do grupo (síntese):** os 7 paradigmas de estudo da inteligência (psicofísico/Galton; psicométrico/Binet, Stern, Terman, Wechsler; fatorial/Spearman, Thurstone, Guilford, Cattell, Vernon, Carroll; processamento de informação; biológico; contextual e cultural; inteligência artificial). O foco é o de processamento de informação. Pessoas mais inteligentes tendem a dedicar mais tempo ao planejamento global (codificação) e menos aos detalhes locais, o que reduz erros e acelera as etapas seguintes; a tarefa **não** testa essa predição (ver acima).

## 2. Desenho [DECIDIDO]

Variável independente `condicao` (intra-participante): `baixa` / `alta` complexidade.

## 3. Ensaios

- Total de 16 ensaios: **2 treino** (descartados na análise), **7 baixa** e **7 alta** **[DECIDIDO]**.
- Treino: 1 item de baixa e 1 de alta **[SUGERIDO]**, com feedback (mostra a alternativa correta) **[SUGERIDO]**, seguido da tela "O treino acabou, agora começa para valer".
- Ordem do bloco principal aleatória **[SUGERIDO]**.
- Sem feedback no bloco principal **[DECIDIDO]**.
- Blocos para a coluna `bloco`: `treino` e `principal` **[SUGERIDO]**.

## 4. Estímulos

### 4.1 Formato

- Item `A : B :: C : ?` centralizado, 40 px **[DECIDIDO]**.
- Três alternativas por item **[DECIDIDO]**.

### 4.2 Alternativas [DECIDIDO]

- Cada alternativa é um **cartão separado** (borda, cantos arredondados, espaçamento entre cartões) contendo **apenas a palavra**, **sem letras, números ou rótulos**.
- Ordem das alternativas embaralhada a cada item; a posição da correta é registrada.
- Na tela de computador, os 3 cartões ficam lado a lado; no celular, empilhados na vertical, na mesma ordem.

### 4.3 Exemplos enviados pelo grupo

- **Baixa complexidade:** GATO : MIAR :: CÃO : (Latir / Correr / Morder). Resposta correta: Latir.
- **Alta complexidade:** ADVOGADO : CLIENTE :: MÉDICO : (Paciente / Remédio / Hospital). Resposta correta: Paciente.
- **Observação [SUGERIDO]:** o exemplo de alta **não cumpre** o critério da seção 4.4, porque "paciente" é associado dominante de "médico" (o participante pode acertar sem inibir distratores). Recomenda-se substituí-lo. No exemplo de baixa, os distratores "Correr" e "Morder" também se associam a "cão"; pelo critério da 4.4, os distratores da baixa não devem ter associação forte com C.

### 4.4 Critério de complexidade [SUGERIDO — resolve P2]

- **Baixa:** a correta é o associado mais forte de C. Os distratores são da mesma categoria, mas **sem associação forte com C**.
- **Alta:** a correta exige aplicar a relação A→B ao domínio de C e **não** é o associado dominante de C. Os **dois distratores são associados fortes de C**.
- **Exemplos ilustrativos** (propostos neste projeto, **não** são do grupo; a validar):
  - Baixa: DIA : CLARO :: NOITE : (Escuro / Cantar / Pular), correta Escuro.
  - Alta: SEMENTE : ÁRVORE :: OVO : (Galinha / Casca / Omelete), correta Galinha.
  - Alta: RIO : MAR :: ESTRADA : (Cidade / Carro / Asfalto), correta Cidade.
- **Validação dos itens [SUGERIDO]:** pré-teste de associação livre com 10 a 15 pessoas ("a primeira palavra que vem à mente") para cada C, a fim de confirmar quem é o associado dominante.

### 4.5 Controle de comprimento e frequência [SUGERIDO — resolve P3]

- Média de letras de A, B, C e das alternativas dentro de ±1 letra entre as condições.
- Alternativas de um mesmo item com comprimento semelhante.
- Frequência lexical verificada em corpus (ex.: SUBTLEX-pt-BR), sem diferença grosseira entre as condições.
- Tipos de relação (ação-som, papel, origem-resultado etc.) distribuídos de forma comparável entre as condições.

### 4.6 Lista dos 16 itens [PENDENTE, bloqueante — P1]

O grupo preenche uma linha por item, com as colunas abaixo. Os dois itens de treino são `T1` (baixa) e `T2` (alta) **[SUGERIDO]**. Nenhuma linha foi enviada até agora.

| id | condicao | A | B | C | correta | distrator1 | distrator2 | treino (s/n) |
|---|---|---|---|---|---|---|---|---|
| T1 | baixa | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | s |
| T2 | alta | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | s |
| B1 a B7 | baixa | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | n |
| A1 a A7 | alta | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | [PENDENTE] | n |

### 4.7 Posição da correta [SUGERIDO]

Equilibrada nos 14 itens do bloco principal (5-5-4 entre esquerda, centro e direita); o sistema embaralha as alternativas e registra a posição.

## 5. Sequência do ensaio [SUGERIDO]

1. Cruz de fixação, 500 ms.
2. Item e 3 cartões até o clique em **"Avançar"** (sem limite de tempo; se passar de 30 s, registrar `lento_30s = 1`, sem interromper).
3. Intervalo de 500 ms.

O PDF do grupo descrevia avanço imediato após o clique; isso foi substituído pela confirmação em duas etapas (seção 6).

## 6. Resposta

**Em duas etapas [DECIDIDO]**, para evitar clique por descuido:

1. **Selecionar:** clicar (ou tocar) em um cartão. A seleção é marcada por borda, fundo e ícone "✓" (não só por cor). A seleção pode ser trocada quantas vezes se quiser antes de confirmar.
2. **Confirmar:** clicar em **"Avançar"**. O botão fica fixo abaixo dos cartões, **desabilitado até haver uma seleção**, e é desativado após o clique até o próximo item aparecer, para impedir duplo clique.

**Teclado [SUGERIDO]:** teclas **1 / 2 / 3** selecionam (da esquerda para a direita) e **Enter** confirma. Nenhuma letra é exibida nas alternativas. A tecla `event.repeat` é ignorada.
**Toque [DECIDIDO]:** cartões e botão com no mínimo 48 px de altura.

O PDF do grupo previa teclas A/B/C; elas foram retiradas junto com as letras das alternativas.

## 7. Instruções ao participante

> "Nesta tarefa, você resolverá alguns desafios de raciocínio no formato 'A está para B, assim como C está para...'. Sua tarefa é a seguinte: 1. Observe a relação entre o primeiro par de palavras. 2. Aplique essa mesma lógica para escolher a opção que completa o segundo par. Tente responder o mais rápido e corretamente que puder. Clique na alternativa escolhida e, depois, em 'Avançar'."

- Texto do grupo **[DECIDIDO]**, exceto a **última frase**, que substitui "Clique na alternativa escolhida para avançar." para refletir a confirmação em duas etapas **[SUGERIDO — requer aprovação, P5]**.
- Como as alternativas não têm mais letras, A, B e C no texto referem-se apenas aos termos da analogia.
- Duração informada ao participante: "cerca de 5 a 7 minutos" no total (inclui consentimento e dados) **[SUGERIDO]**. O grupo estimou 3 a 5 minutos só para a parte experimental.

## 8. Registro (colunas extras)

Colunas comuns conforme `BASE-TECNICA.md`, com estas definições nesta tarefa:

- `tarefa` = `inteligencia_analogias`; `versao` = `1.0` **[SUGERIDO]**.
- `bloco`: `treino` ou `principal`; `tipo_ensaio`: `treino` ou `experimental`.
- `condicao`: `baixa` ou `alta` (também nos itens de treino).
- `estimulo`: texto do item, ex.: `GATO : MIAR :: CÃO : ?`.
- `resposta`: texto da alternativa **confirmada**; `resposta_correta`: texto da alternativa correta; `correto`: 1 / 0.
- `tr_ms`: do primeiro quadro do item até a **última seleção antes do "Avançar"** (momento da decisão final) **[SUGERIDO — P6]**. É a variável de H1.
- `modo_resposta`: `teclado`, `mouse` ou `toque`, conforme a seleção.
- `sem_resposta`: sempre 0 (não há limite de tempo).
- `antecipacoes`: teclas apertadas antes do item aparecer.
- `resposta_muito_rapida`: `tr_ms` < 150 ms (só sinaliza).

**Colunas extras** (depois das comuns, em `snake_case` sem acento):

| coluna | conteúdo |
|---|---|
| `item_id` | identificador do item (T1, T2, B1 a B7, A1 a A7) |
| `termo_a`, `termo_b`, `termo_c` | os três termos da analogia |
| `alternativas` | as 3 alternativas, na ordem exibida (esquerda para direita), separadas por `\|` |
| `posicao_correta` | 1 / 2 / 3 (esquerda / centro / direita) |
| `tr_primeira_selecao_ms` | do início do item até a primeira seleção |
| `tr_confirmacao_ms` | do início do item até o clique em "Avançar" |
| `n_trocas` | número de vezes que a seleção foi mudada antes de confirmar |
| `lento_30s` | 1 / 0 (item levou mais de 30 s) |

**Medidas do grupo:** TR em milissegundos e acurácia (% de acertos e contagem de acertos e erros) por condição.

## 9. Hipóteses e análise prevista

- **H1 [DECIDIDO]:** os itens de alta complexidade terão TR maior que os de baixa.
  - Fundamentação do grupo: na baixa, a relação A–B é direta e comum (ex.: gato : miar), então inferência e mapeamento são rápidos; na alta, é preciso inferir a relação A–B e mapeá-la a outro domínio (relação entre relações), o que exige mais etapas e mais tempo (Sternberg, 2010).
  - Análise: TR médio **apenas nos acertos**, por participante × condição; Wilcoxon ou t pareado.
- **H2 [DECIDIDO]:** a porcentagem de acertos será menor na alta do que na baixa.
  - Fundamentação do grupo: na alta, as alternativas incorretas têm forte associação de 1º nível com C e o participante precisa inibi-las; na baixa, a correta é também a associação mais direta, sem esse conflito.
  - Análise: % de acertos pareado por participante.
- **Complementar [SUGERIDO]:** análise por item (média de TR e acerto de cada analogia), pois com 7 itens por condição um item ruim pesa muito. Modelo misto (TR e acerto) com participante e **item como efeitos aleatórios**, para não atribuir à condição o que é variação de item.
- **Por quê TR só nos acertos:** TR de erro mistura adivinhação e tentativa de resolver; analisar só acertos mantém "TR de resolução".
- **Por quê reportar TR e acerto juntos:** quem responde mais devagar pode acertar mais (troca velocidade-precisão); olhar um só pode enganar.
- **Efeito de teto:** é provável na baixa (acertos próximos de 7/7). O teste pareado nessas condições tem pouca variância; o modelo misto e a análise por item ajudam.
- **Exclusões e sinalizações:** treino excluído. `resposta_muito_rapida` e `lento_30s` apenas sinalizam; sensibilidade da conclusão testada com e sem esses ensaios e usando `tr_confirmacao_ms` no lugar de `tr_ms`.

## 10. Pendências

| # | Tipo | Problema | Situação | Como foi tratado ou próximo passo |
|---|---|---|---|---|
| P1 | **bloqueante** | Faltam os 16 itens (só há 2 exemplos). | **Em aberto** | O grupo preenche a tabela da seção 4.6, seguindo os critérios das seções 4.4 e 4.5. |
| P2 | orientação ao grupo | Critério de "alta complexidade" pouco operacional; no exemplo de baixa os distratores também se associam a "cão"; no de alta a correta é associado dominante. | **Resolvida na spec** | Critério operacional escrito na seção 4.4 e pré-teste de associação livre para validar. A aplicação aos itens depende de P1. |
| P3 | orientação ao grupo | Comprimento e frequência das palavras afetam o tempo de leitura e se confundem com a complexidade. | **Resolvida na spec** | Controle de ±1 letra, frequência em corpus e relações comparáveis (seção 4.5). A verificação nos itens depende de P1. |
| P4 | menor | Nomes dos integrantes não aparecem no arquivo. | **Em aberto** | Pedir ao grupo. |
| P5 | decisão do professor | Última frase da instrução alterada ("e, depois, em 'Avançar'"). | **Em aberto** | Aprovar ou ajustar o texto da seção 7. |
| P6 | decisão do professor | Definição de `tr_ms` como tempo até a última seleção antes de "Avançar". | **Em aberto** | Aprovar, ou escolher `tr_primeira_selecao_ms` ou `tr_confirmacao_ms` como TR principal. |
| P7 | decisão do professor | Duração informada ao participante e teclas 1 / 2 / 3 + Enter. | **Em aberto** | Aprovar "cerca de 5 a 7 minutos" e as teclas. |
| P8 | orientação ao grupo | Justificativa fala em "análise de componentes", mas a tarefa mede TR global. | **Resolvida na spec** | Escopo reformulado na seção 1. |

**Pronta para gerar?** Não. Passa a PRONTA_PARA_GERAR quando P1 for resolvida (itens entregues e validados), P5, P6 e P7 forem aprovadas e cada [SUGERIDO] virar [DECIDIDO] ou for substituído.

## 11. Histórico de alterações (em relação à versão original, `ESPECIFICACAO.md`)

1. **Resposta em duas etapas:** o clique seleciona e o "Avançar" confirma, no lugar do avanço imediato [DECIDIDO]. Botão "Avançar" desabilitado até haver seleção e desativado após o clique.
2. **Alternativas sem letras:** cartões separados com apenas a palavra [DECIDIDO]. Retiradas as teclas A/B/C; propostas 1 / 2 / 3 + Enter [SUGERIDO].
3. **`posicao_correta`:** passa de A/B/C para 1/2/3 (esquerda/centro/direita).
4. **Texto da instrução:** última frase alterada [SUGERIDO, P5].
5. **Registro:** novas colunas `tr_primeira_selecao_ms`, `tr_confirmacao_ms`, `n_trocas` e `lento_30s`; definição de `tr_ms` como última seleção antes de "Avançar" [SUGERIDO, P6].
6. **Critério de complexidade** (seção 4.4) e **controle de comprimento e frequência** (4.5) escritos; observação de que o exemplo de alta do grupo não cumpre o critério.
7. **Treino:** 1 baixa e 1 alta, com feedback, e tela de transição [SUGERIDO].
8. **Posição da correta:** equilibrada 5-5-4 nos 14 itens [SUGERIDO].
9. **Escopo da inferência:** reformulado para "manipulação de complexidade sobre o TR global", sem prometer decomposição em componentes (seção 1) [SUGERIDO].
10. **Análise:** acrescentados TR só nos acertos, reporte conjunto de TR e acerto, modelo misto com item aleatório, análise de sensibilidade e nota sobre efeito de teto [SUGERIDO].
11. **Duração:** informar ao participante 5 a 7 minutos no total (o grupo estimou 3 a 5 minutos só para a parte experimental) [SUGERIDO].
12. **Pendências:** P2, P3 e P8 resolvidas na spec; P1 e P4 em aberto; P5, P6 e P7 novas.
13. **Estrutura:** acrescentadas a tabela de itens (4.6), o histórico e a seção de arquivos complementares.

## 12. Arquivos complementares

- `Inteligência.pdf`, arquivo original do grupo (7 páginas). Todo o conteúdo relevante foi transcrito acima; o PDF não contém imagens, áudios ou itens adicionais além dos dois exemplos da seção 4.3.
- Nenhum outro arquivo (áudio, imagem, planilha) foi enviado até agora. A tabela de itens (P1) deverá chegar como planilha ou texto e ser copiada para a seção 4.6.


---

## Adendo 01/12/2026 — versão de PILOTO gerada

Decisão do professor: gerar a tarefa com itens propostos neste projeto (não do grupo) para pilotar. Itens P5–P7 usados com os valores [SUGERIDO] (instrução com "Avançar", `tr_ms` = última seleção, teclas 1/2/3 + Enter, duração "5 a 7 minutos"). Versão gravada: `1.0-piloto`. O grupo pode trocar os itens editando só o objeto `ITENS` no topo do bloco TAREFA.

| id | condição | A | B | C | correta | distrator 1 | distrator 2 |
|---|---|---|---|---|---|---|---|
| T1 (treino) | baixa | DIA | CLARO | NOITE | Escuro | Cantar | Pular |
| T2 (treino) | alta | RIO | MAR | ESTRADA | Cidade | Carro | Asfalto |
| B1 | baixa | GATO | MIAR | CÃO | Latir | Piar | Zurrar |
| B2 | baixa | QUENTE | FRIO | ALTO | Baixo | Largo | Fino |
| B3 | baixa | PÃO | PADARIA | CARNE | Açougue | Farmácia | Livraria |
| B4 | baixa | PÁSSARO | VOAR | PEIXE | Nadar | Correr | Pular |
| B5 | baixa | CANETA | ESCREVER | TESOURA | Cortar | Pintar | Varrer |
| B6 | baixa | OLHO | VER | OUVIDO | Ouvir | Cheirar | Provar |
| B7 | baixa | VERÃO | CALOR | INVERNO | Frio | Areia | Festa |
| A1 | alta | SEMENTE | ÁRVORE | OVO | Galinha | Casca | Omelete |
| A2 | alta | LIVRO | BIBLIOTECA | QUADRO | Museu | Pintura | Moldura |
| A3 | alta | PÁGINA | LIVRO | TIJOLO | Parede | Barro | Pedreiro |
| A4 | alta | FOLHA | ÁRVORE | PENA | Pássaro | Travesseiro | Caneta |
| A5 | alta | CHAVE | PORTA | SENHA | Computador | Número | Segredo |
| A6 | alta | GOTA | OCEANO | GRÃO | Deserto | Arroz | Feijão |
| A7 | alta | CÉREBRO | PENSAR | CORAÇÃO | Bombear | Amor | Paixão |

Cuidados para a análise do piloto: (1) nenhum item passou pelo pré-teste de associação livre; (2) em A1, "galinha" pode ser associado dominante de "ovo", o que contraria o critério da alta complexidade; (3) nos itens de baixa, os distratores são da mesma categoria da resposta (sons, lugares, ações), e não "sem relação nenhuma", para que acertar exija aplicar a relação e não só reconhecer a palavra.

## Adendo 02/12/2026 — itens do grupo e matriz com seta (v2.0)

- **Itens:** substituídos pelos do documento do grupo "Questões cognitiva associações — revisão". Treino = as 2 questões-exemplo (GATO→MIAR / CÃO→?, baixa; ADVOGADO→CLIENTE / MÉDICO→?, alta). Bloco principal: 7 fáceis (`F1`–`F7`, condição `baixa`) e 7 difíceis (`D1`–`D7`, condição `alta`). A correta é a marcada em negrito pelo grupo; os distratores são os do grupo.
- **F3 (COMER→BISCOITO / PEDALAR→?)** veio sem alternativa em negrito; assumida **Bicicleta** [A CONFIRMAR COM O GRUPO].
- **D4 (CERTIDÃO DE NASCIMENTO→BEBÊ / CERTIDÃO DE CASAMENTO→?)**: **Adulto** e **Casal** são ambas corretas [DECIDIDO pelo professor, v2.1]. `resposta_correta` grava `Adulto|Casal`; `correto` = 1 para qualquer uma das duas. Restam 2 opções corretas em 3, então este item tem chance de acerto ao acaso de 2/3 (vale considerar na análise por item).
- **Apresentação:** matriz 2×3, com A → B na linha de cima e C → ? embaixo; o "?" fica num quadro tracejado. No treino, o quadro mostra a resposta correta depois da confirmação. A coluna `estimulo` passa a ser gravada como `A → B / C → ?`.
- **Resposta só por clique ou toque:** removidos as teclas 1/2/3 e Enter, a dica de teclado e a menção a eles nas instruções. `antecipacoes` passa a contar cliques ou toques durante a fixação.
- Mantidos a ordem aleatória dos 14 itens, a posição da correta equilibrada 5-5-4 e a seleção em dois passos (escolher e depois "Avançar").
