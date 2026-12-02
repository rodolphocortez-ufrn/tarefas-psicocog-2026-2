# 02 — Atenção: Teste de Stroop (cor da fonte)

- **Slug:** `atencao_stroop`
- **Versão da especificação:** 2 (30/11/2026–01/12/2026). A versão 1 era a proposta normalizada do grupo, com pendências.
- **Versão da tarefa:** `1.0` (valor gravado na coluna `versao`)
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Atenção.pdf` (fundamentação + ficha técnica + ficha de hipóteses); `ESPECIFICACAO.md` (v1); decisões do professor em 30/11/2026.
- **Situação:** PRONTA_PARA_GERAR; tarefa já **GERADA** (`tarefas/02-atencao/index.html`, v1.0), aguardando validação pelo checklist.

Legenda: **[DECIDIDO]** = definido pelo professor ou já fixado na base técnica; **[SUGERIDO]** = proposta que aguarda aceite; **[PENDENTE]** = falta definir (ver AGENTS.md).

## 1. Resumo

Uma palavra (nome de cor ou "XXXX") aparece escrita numa cor; o participante indica a **cor da fonte**, ignorando o significado. O paradigma é o Teste de Stroop (Stroop, 1935), usado para investigar atenção seletiva e controle inibitório por meio da interferência entre informações conflitantes. [DECIDIDO]

Fundamentação do grupo (resumo): a atenção seleciona parte da informação disponível porque os recursos mentais são limitados; no Stroop, a leitura da palavra é relativamente automática e interfere na identificação da cor quando os dois conflitam (por exemplo, "AZUL" escrita em vermelho), exigindo inibição da resposta automática em favor da resposta controlada.

Referências citadas pelo grupo:
- Dalgalarrondo, P. (2019). *Psicopatologia e semiologia dos transtornos mentais* (3ª ed.). Artmed.
- Sternberg, R. J. (2010). *Psicologia cognitiva* (A. M. Dalle Luche & R. Galman, Trads.; 5ª ed.). Cengage Learning. (Obra original publicada em 2009).
- Artigo indicado na ficha técnica: https://editorarevistas.mackenzie.br/ptp/article/view/14766

## 2. Desenho [DECIDIDO]

- `condicao` (intra-participante): **congruente / incongruente / neutra**.
- Todos os participantes passam pelas três condições, misturadas em ordem aleatória, em um único bloco experimental precedido por um bloco de treino.

## 3. Ensaios

- Proposta original do grupo: 3 treino + 15 experimentais (5 por condição). Substituída. [DECIDIDO 30/11]
- **[DECIDIDO 30/11]** **6 ensaios de treino** (2 por condição, com feedback) + **36 ensaios experimentais** (12 por condição).
- **[DECIDIDO 30/11]** Ordem aleatória, **sem repetir a mesma cor de fonte em dois ensaios seguidos** (valendo dentro do treino e dentro do bloco experimental).
- **[DECIDIDO 30/11]** Um único bloco experimental (nome do bloco: `principal`); o treino tem o bloco `treino`.
- Duração estimada: o grupo previa 3 a 4 minutos (3 treino + 15 experimentais, incluindo leitura das instruções). Com 6 + 36 ensaios, estimativa de cerca de 3 minutos no total, incluindo as telas de instrução. **[SUGERIDO]** (confirmar medindo na validação).

## 4. Estímulos

- Proposta original do grupo: 7 cores (vermelho, azul, verde, amarelo, roxo, laranja, rosa), palavras = nomes dessas mesmas cores. Substituída. [DECIDIDO 30/11]
- **[DECIDIDO 30/11]** **4 cores**, com os valores abaixo (a mesma lista vale para a cor da fonte e para os botões de resposta):

| Cor | Palavra exibida | Valor hexadecimal | Posição do botão | Tecla (computador) |
|---|---|---|---|---|
| vermelho | VERMELHO | `#D62828` | 1 (mais à esquerda) | D |
| azul | AZUL | `#1D4ED8` | 2 | F |
| verde | VERDE | `#15803D` | 3 | J |
| amarelo | AMARELO | `#EAB308` | 4 (mais à direita) | K |

- **Condição congruente** [DECIDIDO 30/11]: palavra = cor da fonte. 4 combinações possíveis: VERMELHO em vermelho, AZUL em azul, VERDE em verde, AMARELO em amarelo. No bloco experimental, cada uma aparece **3 vezes** (4 × 3 = 12).
- **Condição incongruente** [DECIDIDO 30/11]: palavra ≠ cor da fonte. Com 4 cores, cada palavra aparece com as outras 3 cores de fonte → **12 combinações, cada uma 1 vez** no bloco experimental:
  1. VERMELHO em azul
  2. VERMELHO em verde
  3. VERMELHO em amarelo
  4. AZUL em vermelho
  5. AZUL em verde
  6. AZUL em amarelo
  7. VERDE em vermelho
  8. VERDE em azul
  9. VERDE em amarelo
  10. AMARELO em vermelho
  11. AMARELO em azul
  12. AMARELO em verde
- **Condição neutra** [DECIDIDO 30/11]: a sequência **"XXXX"** (sem significado de cor), em cada uma das 4 cores, **3 vezes cada** (4 × 3 = 12). (A ficha do grupo escreve "XXXXX"; foi padronizada em 4 caracteres.)
- **Treino** [DECIDIDO 30/11]: 2 ensaios por condição, sorteados entre as combinações acima, sem repetir a cor de fonte em ensaios seguidos.
- Apresentação: palavra centralizada, maiúsculas, **56 px**, fundo cinza-claro `#F2F2F2`. [DECIDIDO 30/11] (Em telas muito estreitas, até 380 px de largura, a fonte reduz para 48 px — ajuste de layout. **[SUGERIDO]**)

## 5. Sequência do ensaio [DECIDIDO 30/11]

1. Intervalo entre ensaios: **500 ms** (tela em branco, botões visíveis).
2. Cruz de fixação "+": **500 ms**.
3. Palavra exibida até a resposta, com **limite de 3000 ms**.
4. Se estourar o limite: `sem_resposta = 1`, `tr_ms` vazio.
5. **Feedback somente no treino**: "Correto", "Errado" ou "Muito lento" (se estourou o limite), exibido por **800 ms** **[SUGERIDO]** (a duração do feedback não estava definida; as mensagens e a regra "só no treino" são [DECIDIDO 30/11]). Não há feedback no bloco experimental.
6. Medida do tempo: `performance.now()`; apresentação sincronizada com `requestAnimationFrame`; TR contado do primeiro quadro em que a palavra aparece até o evento de resposta, em ms, arredondado a 1 casa. Teclas com `event.repeat` ignoradas. Teclas/toques antes da palavra contam como `antecipacoes` (inclui o intervalo e a fixação que precedem o ensaio). `resposta_muito_rapida` = TR < 150 ms (só sinaliza). [DECIDIDO — base técnica]

## 6. Resposta [DECIDIDO 30/11]

- **4 quadrados coloridos em posição fixa** durante toda a tarefa (do treino ao fim), abaixo da palavra, **sem rótulo escrito de cor**, na ordem vermelho, azul, verde, amarelo (esquerda → direita).
- Computador: teclas **D F J K** correspondem aos quadrados da esquerda para a direita; clique do mouse também é aceito. Uma letra pequena (D, F, J, K) aparece sob cada quadrado em computador.
- Celular/tablet: toque nos quadrados; letras das teclas não são exibidas.
- Botões de resposta com no mínimo 48 px (76 px na versão atual; 64 px em telas muito estreitas). Layout em pé.
- `modo_resposta` gravado por ensaio: `teclado`, `mouse` ou `toque`.

## 7. Instruções ao participante (textos completos)

**Tela 1 — Boas-vindas e consentimento** [DECIDIDO — texto padrão da base; redação desta tarefa **[SUGERIDO]**]

> **Atenção: tarefa de cores e palavras**
> Esta é uma atividade da disciplina de Psicologia Cognitiva (UFRN). Ela tem finalidade **exclusivamente educacional**.
> Sua participação é **anônima**: não pedimos nome, e-mail, matrícula nem qualquer dado que identifique você. Guardamos apenas algumas informações gerais (como idade e escolaridade) e o seu desempenho na tarefa.
> Você pode **desistir a qualquer momento**, bastando fechar esta página. Não existe resposta certa ou errada sobre você: o que interessa é como as pessoas, em geral, respondem à tarefa.
> A tarefa dura cerca de 3 minutos.
> [Botão] Concordo e quero participar

**Tela 2 — Sobre você** (sociodemográficos; todos obrigatórios) [DECIDIDO — base técnica, campos do Cronoscópio]

- Sexo: feminino / masculino / outro / prefiro não informar.
- Idade (em anos): número inteiro entre 16 e 100.
- Escolaridade (7 categorias): Ensino Fundamental incompleto; Ensino Fundamental completo; Ensino Médio incompleto; Ensino Médio completo; Ensino Superior incompleto; Ensino Superior completo; Pós-graduação. **[SUGERIDO]** (rótulos montados a partir da descrição do Cronoscópio, "do Ensino Fundamental incompleto à Pós-graduação"; conferir com a redação exata usada no Cronoscópio).
- Área do curso: Humanas / Exatas e Tecnologia / Biociências / Outra / Não se aplica.
- Joga algum jogo digital pelo menos 1 vez por semana? sim / não.
- Mensagens de erro: "Preencha todos os campos." e "Informe uma idade válida, entre 16 e 100 anos."

**Tela 3 — Instruções** [DECIDIDO 30/11] (base do grupo, ajustada às decisões de 30/11)

> "Na tela aparecerá uma palavra escrita em uma determinada cor. Sua tarefa é identificar a COR DA LETRA, ignorando o significado da palavra. Abaixo da palavra há 4 quadrados coloridos, sempre na mesma posição. Escolha o quadrado da cor em que a palavra está escrita (teclas D, F, J, K ou clique/toque), o mais rápido que puder, sem errar."

Aviso de daltonismo (P4) [DECIDIDO 30/11]:

> "Se você tem dificuldade para distinguir cores, esta tarefa pode não ser adequada."

Linhas auxiliares nessa tela **[SUGERIDO]**:
- Computador: "Use as teclas D, F, J e K (da esquerda para a direita) ou clique nos quadrados."
- Celular/tablet: "Toque no quadrado da cor escolhida."
- "Primeiro faremos um treino curto, com aviso de acerto e erro." Botão: "Começar o treino".

Texto original da ficha do grupo (mantido para registro): "Na tela aparecerá uma palavra escrita em uma determinada cor. Sua tarefa será identificar a cor da letra, ignorando o significado da palavra. Em baixo da palavra, haverá 4 quadrados com 4 opções de cores e você deve selecionar a cor correspondente a coloração da palavra no menor tempo possível."

**Tela de transição treino → bloco principal** [DECIDIDO — base técnica; redação **[SUGERIDO]**]

> **O treino acabou**
> Agora começa para valer. A partir daqui você **não receberá mais aviso** de acerto ou erro.
> Lembre-se: escolha a cor da **letra**, o mais rápido que puder, sem errar.
> [Botão] Começar

**Tela de envio** [DECIDIDO — base técnica]: "Enviando seus dados… Aguarde um instante e não feche esta página."
Se o envio falhar **[SUGERIDO]**: "Não foi possível enviar agora. Verifique sua conexão e tente de novo. Se não der certo, baixe seus dados e envie ao professor." Botões: "Tentar enviar de novo" e "Baixar meus dados (.json)".

**Encerramento** [SUGERIDO]: "Muito obrigado! Seus dados foram enviados. Você já pode fechar esta página." Apenas agradecimento: a spec não pede debriefing nem resumo de desempenho. Os objetivos e a hipótese não são exibidos ao participante.

**Dispositivo**: tarefa utilizável em computador, celular e tablet (sem bloqueio por dispositivo). [DECIDIDO — a spec não restringe]

## 8. Registro (colunas)

Colunas comuns, nesta ordem [DECIDIDO — base técnica]: `id_sessao`, `data_hora`, `tarefa` (= `atencao_stroop`), `versao` (= `1.0`), `sexo`, `idade`, `escolaridade`, `area_curso`, `joga_videogame`, `dispositivo`, `modo_resposta`, `bloco` (`treino` ou `principal`), `tipo_ensaio` (`treino` ou `experimental`), `ensaio_no_bloco`, `ensaio_global` (conta o treino também), `condicao` (`congruente` / `incongruente` / `neutra`), `estimulo`, `resposta`, `resposta_correta`, `correto`, `tr_ms`, `sem_resposta`, `antecipacoes`, `resposta_muito_rapida`.

Colunas extras [DECIDIDO]: `palavra`, `cor_fonte`, `posicao_correta` (1–4).

Preenchimento específico [DECIDIDO 30/11, salvo indicação]:
- `estimulo`: texto no formato "AZUL em vermelho" / "XXXX em verde".
- `resposta`: nome da cor escolhida (vermelho, azul, verde, amarelo); vazio se não houve resposta.
- `resposta_correta`: nome da cor da fonte.
- `palavra`: palavra exibida (VERMELHO, AZUL, VERDE, AMARELO ou XXXX). `cor_fonte`: nome da cor da fonte. `posicao_correta`: 1 = vermelho, 2 = azul, 3 = verde, 4 = amarelo.
- `correto`: 1 se a cor escolhida = cor da fonte; 0 se errou. **[SUGERIDO]** Em caso de estouro do limite (`sem_resposta = 1`), `correto = 0` e `tr_ms` vazio (a base admite também deixar `correto` vazio; a análise pode excluir os timeouts pela coluna `sem_resposta`).
- Ensaios de treino também são enviados (`tipo_ensaio = treino`); a análise os exclui.

Envio [DECIDIDO — base técnica, 27/11]: Google Sheets + Apps Script, uma planilha/aba por tarefa (aba `atencao_stroop`); `fetch` com `mode: "no-cors"`; envio único ao final; fallback com "Tentar enviar de novo" e "Baixar meus dados (.json)". A constante `URL_APPS_SCRIPT` no topo do arquivo ainda está como placeholder. **[PENDENTE]** — o professor publica o script e informa a URL.

## 9. Hipóteses e análise prevista

**Ficha de hipóteses do grupo [DECIDIDO]:**
- **H:** os participantes apresentarão maior tempo de reação e maior quantidade de erros na condição incongruente do Teste de Stroop, em comparação às condições congruente e neutra.
- **Fundamentação (grupo):** na condição incongruente, o participante precisa identificar a cor da fonte enquanto ignora o significado da palavra, que traz informação conflitante. Como a leitura é relativamente automática, ela pode interferir na identificação da cor, exigindo mais atenção seletiva e controle inibitório; espera-se, portanto, TR maior e mais erros nessa condição. Nas condições congruente e neutra não há esse conflito, o que tende a facilitar a execução.

**Medidas registradas (ficha do grupo):** tempo de reação em ms; acurácia (quantidade e porcentagem de respostas corretas e incorretas); taxa de erros por condição; efeito Stroop = diferença de TR e/ou da taxa de erros entre incongruente e congruente.

**Análise prevista [DECIDIDO]:** TR médio (só acertos) e acurácia por participante × condição → ANOVA de medidas repetidas (com checagem de normalidade e de esfericidade) ou Friedman + post-hoc se os pressupostos não forem atendidos; efeito Stroop = incongruente − congruente (e incongruente − neutra). Exclui-se o treino. Tamanho de efeito reportado junto.

## 10. Pendências

| # | Tipo | Problema | Situação | Como foi resolvida / o que falta |
|---|---|---|---|---|
| P1 | bloqueante | 7 cores e só 4 opções de resposta: não estava definido quais 4 apareciam em cada ensaio; se a palavra lida não estivesse entre as opções, a interferência sumia; opções que mudam de lugar acrescentam busca visual ao TR. | **resolvida (30/11)** | Professor aceitou 4 cores (vermelho, azul, verde, amarelo) e 4 botões fixos; toda palavra incongruente é uma opção concorrente. |
| P2 | decisão do professor | 5 ensaios por condição dão médias individuais pouco estáveis. | **resolvida (30/11)** | 12 ensaios por condição (36 no total) + 6 de treino. |
| P3 | menor | Treino sem feedback definido; fixação, intervalo e limite de tempo não definidos. | **resolvida (30/11)** | Fixação 500 ms, intervalo 500 ms, limite 3000 ms; feedback "Correto/Errado" só no treino. (A duração do feedback, 800 ms, foi escolhida na geração e consta como [SUGERIDO].) |
| P4 | menor | Vermelho/verde é problemático para daltonismo. | **resolvida (30/11)** | Aviso na instrução: "Se você tem dificuldade para distinguir cores, esta tarefa pode não ser adequada." Sem perguntar diagnóstico. |
| P5 | verificar | Um mesmo nome aparecia também no grupo de Pensamento. | **resolvida (30/11)** | Professor confirmou a qual grupo a pessoa pertence; lista corrigida. |

Itens novos, decorrentes da geração:

| # | Tipo | Item | Situação | O que falta |
|---|---|---|---|---|
| P6 | bloqueante para a coleta | URL do Apps Script (`URL_APPS_SCRIPT`). | **em aberto** | Professor publicar o script e informar a URL; testar com várias contas Google e em janela anônima. |
| P7 | menor | Rótulos das 7 categorias de escolaridade. | **em aberto** | Conferir com a redação do Cronoscópio e aceitar ou corrigir. |
| P8 | menor | Duração do feedback (800 ms), `correto = 0` em timeout, consentimento redigido para esta tarefa, mensagens de erro de envio, encerramento sem debriefing. | **em aberto** (marcados [SUGERIDO]) | Professor aceitar ou ajustar. |

## 11. Histórico de alterações

**v2 (01/12/2026) em relação à v1 (proposta normalizada):**
1. Todos os itens [SUGERIDO] da v1 passaram a [DECIDIDO 30/11]: 4 cores com os hex indicados; 6 treino + 36 experimentais (12 por condição); ordem aleatória sem repetir cor de fonte; fundo `#F2F2F2`, palavra 56 px; sequência fixação 500 ms → palavra (limite 3000 ms) → intervalo 500 ms; 4 quadrados fixos sem rótulo, teclas D F J K, clique/toque aceitos.
2. P1–P4 marcadas como resolvidas pelo professor em 30/11; P5 resolvida (nome repetido corrigido) e a lista de nomes retirada da ficha pública.
3. Condição neutra padronizada como "XXXX" (a ficha do grupo escreve "XXXXX"); o grupo previa 7 cores, agora 4.
4. Instrução ao participante: texto da v1 mantido e acrescentado o aviso de dificuldade com cores (P4).
5. Incluídos por extenso: lista das 12 combinações incongruentes, tabela cor → hex → botão → tecla, textos de todas as telas, categorias sociodemográficas, regras de preenchimento das colunas, referências do grupo, ficha de hipóteses e medidas.
6. Registro: definidos `estimulo` ("AZUL em vermelho"), `resposta`, `bloco` (`treino`/`principal`), `modo_resposta` por ensaio e tratamento de timeout.
7. Tarefa gerada (v1.0, `tarefas/02-atencao/index.html`); incluídas as pendências P6–P8 e a análise prevista com checagem de pressupostos.
8. Duração estimada revista de 3–4 min (proposta do grupo) para cerca de 3 min com 42 ensaios, a confirmar na validação.

## 12. Arquivos complementares

Não há áudios nem imagens. Arquivos relacionados:
- `Atenção.pdf` — fundamentação, ficha técnica e ficha de hipóteses do grupo (origem).
- `tarefas/02-atencao/index.html` — tarefa gerada (v1.0).
- `checklist/VALIDACAO-02-atencao.md` — bloco do checklist para validação.
- `STATUS-02-atencao.md` — linha para o `STATUS.md` (status GERADA).
- `specs/02-atencao.md` — spec intermediária (30/11), substituída por este arquivo.


---

## Adendo 02/12/2026 — ajustes do professor (versão da tarefa `1.1`)

### Stroop
1. **Resposta só por clique ou toque** nos 4 quadrados coloridos, sem letras (D F J K retiradas da tela e do teclado).
2. **Instrução:** "Na tela aparecerá uma palavra escrita em uma determinada cor. Sua tarefa é identificar a COR DA LETRA, ignorando o significado da palavra. Abaixo da palavra há 4 quadrados coloridos, sempre na mesma posição. Clique (ou Toque) no quadrado da cor em que a palavra está escrita, o mais rápido que puder." (retirado "sem errar"). Mantidos o aviso de dificuldade com cores e a frase do treino.
3. **Tela após o treino:** "Lembre-se: escolha a cor da letra, o mais rápido que puder." (retirado "sem errar").
4. **Fixação:** círculo preto (18 px) no lugar da cruz, 500 ms.
5. **Antecipações:** toques ou cliques nos quadrados durante o intervalo e a fixação.

### Nova etapa: Atenção seletiva (cancelamento), depois do Stroop
- **Instrução** (texto do professor): "Agora você verá uma série de letras na próxima tela. Toda vez que você encontrar uma letra "b" na cor azul, você deve clicar/tocar nela. Você deve seguir procurando a cada linha, não devendo buscar aleatoriamente. Você terá 1min para isso." No celular/tablet, acrescenta: "Se você estiver utilizando um celular, você deve colocar na posição horizontal (atenção para a configuração de bloqueio de rotação do seu celular)."
- **Celular na vertical:** tela pedindo para girar; segue sozinha quando o aparelho gira, ou pelo botão "Continuar na vertical". A orientação é gravada (`orientacao`).
- **Estímulos:** letras p, q, d, b nas 4 cores do Stroop. Modelo "b" azul acima, em separado. Grade de 8 linhas × 15 colunas, **fixa e igual para todos** (gerada uma vez com semente fixa), com 5 ou 6 alvos por linha (44 no total). Distratores sorteados entre as 15 combinações restantes (inclui "b" em outras cores e p/q/d em azul).
- **Duração:** 60 s, sem cronômetro visível e sem feedback. Item clicado fica preto e não pode ser desmarcado. Ao fim: "Tempo esgotado".
- **Registro:** uma linha por clique (`bloco = atencao_seletiva`, `tipo_ensaio = busca`) com `linha`, `coluna`, `posicao_leitura` (1–120), `letra`, `cor_letra`, `alvo`, `correto`, `tr_ms` (desde o início da grade) e `intervalo_acerto_anterior_ms` (nos acertos: desde o acerto anterior; no 1º acerto, desde o início). Mais uma linha `tipo_ensaio = resumo` com `acertos`, `erros`, `omissoes`, `omissoes_ate_mais_distante`, `alvos_total`, `tr_inicial_ms` (1º clique), `ultimo_marcado`, `mais_distante_marcado`, `orientacao`.
- **Omissões:** alvos não marcados que estão antes do **último estímulo marcado** (na ordem de leitura: à esquerda na mesma linha e nas linhas de cima). Como o participante pode voltar a uma linha anterior, também é gravada a versão calculada até o estímulo **mais distante** marcado (`omissoes_ate_mais_distante`); as duas coincidem quando a busca segue a ordem de leitura.
- Todas as linhas (Stroop e busca) levam todas as colunas extras, para o cabeçalho da planilha sair completo.

Grade (b = alvo "b" azul; demais: letra·cor):

| linha | itens (colunas 1–15) | alvos |
|---|---|---|
| 1 | **b** b·ama **b** d·ver **b** p·ama d·ver p·ama p·ver **b** q·ver q·ama d·ver p·ver **b** | 5 |
| 2 | d·ver **b** **b** p·azu d·ver **b** q·azu q·ver d·ver d·ver **b** **b** q·azu **b** q·ama | 6 |
| 3 | q·ver p·azu q·ver **b** **b** d·ver **b** **b** **b** d·ver **b** d·ver d·azu b·ver p·ver | 6 |
| 4 | q·ver b·ver **b** **b** q·ama **b** **b** **b** q·ama p·ama q·ver q·azu p·ama p·azu p·azu | 5 |
| 5 | q·ver d·azu b·ver q·ama **b** **b** **b** q·ver b·ver q·ver q·ama **b** **b** **b** p·ver | 6 |
| 6 | **b** p·ama q·ama q·ver **b** p·ver **b** **b** d·ver q·ver d·ver d·ama **b** b·ama b·ver | 5 |
| 7 | q·azu **b** p·ver d·ver d·ver p·azu d·ama b·ama **b** b·ama d·ver **b** **b** **b** q·ama | 5 |
| 8 | q·azu p·azu b·ver **b** p·ver b·ama **b** q·ver d·ver **b** **b** q·ama **b** **b** p·ver | 6 |


---

## Atualização 02/12/2026 (versão da tarefa `1.2`)

- **Grade:** 10 linhas × 15 colunas, 4 ou 5 alvos por linha (45 no total). Entre os distratores, p, q e d em azul têm peso 3 no sorteio (44 dos 105 distratores são azuis). Continua fixa e igual para todos. Esta grade substitui a de 8 linhas do adendo anterior.
- **Tempo:** 45 segundos.
- **Encerramento antecipado:** botão **Terminei** ao lado do modelo; a busca também termina sozinha se todos os 45 alvos forem marcados. Novas colunas no resumo: `encerramento` (`tempo` / `botao_terminei` / `todos_os_alvos`) e `duracao_busca_ms`. Instrução acrescida de "Se terminar antes, toque/clique em Terminei."
- **Transição Stroop → atenção seletiva:** a última palavra some, pausa de 600 ms, cartão "Etapa 1 de 2 — Etapa concluída ✓" por 1,8 s e só então as instruções, agora tituladas "Etapa 2 de 2 — Atenção seletiva" (a primeira passou a "Etapa 1 de 2 — Cores e palavras").
- **Celular:** a 1ª linha podia ficar sob a barra do navegador (no celular deitado, um toque perto do topo da tela é capturado pelo navegador). A grade agora usa a altura visível real da tela e uma margem de segurança no topo; com o celular deitado, o modelo e o botão Terminei vão para a lateral, deixando a grade com toda a altura. Teste automático confirmou a 1ª linha visível e clicável em computador, celular deitado e celular em pé.

Grade vigente (b = alvo "b" azul; demais: letra·cor):

| linha | itens (colunas 1–15) | alvos |
|---|---|---|
| 1 | **b** b·ver **b** p·ver **b** p·ver q·ver q·ama d·ama **b** d·azu p·azu q·ama d·azu **b** | 5 |
| 2 | q·ver p·ver d·azu q·ver **b** **b** p·azu q·ama d·azu d·ama **b** q·azu p·azu **b** p·ver | 4 |
| 3 | q·ver b·ver p·azu **b** d·azu p·ama **b** **b** q·azu d·ver q·azu d·ver **b** **b** q·azu | 5 |
| 4 | **b** q·azu q·azu p·azu **b** q·azu d·azu **b** d·ver p·azu b·ver q·ama **b** p·azu q·ama | 4 |
| 5 | d·ver p·ver q·azu p·azu p·azu b·ama d·azu **b** p·azu **b** **b** **b** b·ver p·ver q·ver | 4 |
| 6 | q·ver p·azu p·ama p·ama p·ver p·azu **b** p·ver q·azu **b** **b** p·ver **b** p·ver **b** | 5 |
| 7 | q·azu q·ver **b** q·azu b·ver **b** **b** p·ver d·ver d·ver d·azu p·ver **b** b·ama d·ama | 4 |
| 8 | **b** d·azu q·azu d·azu **b** q·azu **b** d·azu q·azu q·ama **b** **b** p·ver b·ama b·ver | 5 |
| 9 | **b** q·azu **b** p·ver p·azu b·ama q·ama p·ver p·azu q·ver **b** q·azu **b** q·azu **b** | 5 |
| 10 | d·ver **b** p·ver d·ver **b** b·ver d·ama b·ver q·ver q·ver q·ama q·azu **b** d·azu **b** | 4 |
