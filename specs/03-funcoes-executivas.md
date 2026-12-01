# 03 — Funções Executivas: Go/No-Go em quatro etapas

- **Slug:** `fe_gonogo`
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Funções Executivas.pdf` (fundamentação + tabela da tarefa + ilustrações das 4 etapas + hipóteses)
- **Situação:** proposta rica e bem ilustrada, mas **faltam parâmetros essenciais** (número de ensaios, proporção Go/No-Go) e as etapas 3 e 4 não cabem no tempo de exibição de 400 ms. Precisa de correção antes de gerar.

Legenda: **[DECIDIDO]** / **[SUGERIDO]** / **[PENDENTE]**.

## 1. Resumo

Responder (barra de espaço / toque) aos estímulos "Go" e segurar a resposta nos "No-Go". Quatro etapas em ordem fixa, com regras cada vez mais exigentes.

## 2. Etapas [DECIDIDO pelo grupo, parâmetros SUGERIDOS]

| Etapa | Estímulo | Go | No-Go |
|---|---|---|---|
| 1 | círculo verde ou vermelho | círculo verde | círculo vermelho |
| 2 | círculo com borda; centro e borda verdes ou vermelhos | **borda** verde (qualquer centro) | **borda** vermelha (qualquer centro) |
| 3 | número-alvo preto (0–6) + fileira de 6 algarismos verdes/vermelhos | alvo = quantidade de algarismos **verdes** | alvo ≠ quantidade |
| 4 | idem | alvo = quantidade de algarismos **vermelhos** | alvo ≠ quantidade |

Ordem fixa 1 → 2 → 3 → 4 **[DECIDIDO]** (as regras se apoiam umas nas outras).

## 3. Ensaios e temporização

| Etapa | N | % Go | Exibição | Intervalo | Treino |
|---|---|---|---|---|---|
| 1 | 40 **[SUGERIDO]** | 75% (30 Go / 10 No-Go) | 400 ms **[DECIDIDO]** | 1000–1500 ms aleatório **[DECIDIDO]** | 6, com feedback |
| 2 | 40 **[SUGERIDO]**: Go = 15 centro verde + 15 centro vermelho; No-Go = 5 + 5 | 75% | 400 ms | 1000–1500 ms | 6 |
| 3 | 20 **[SUGERIDO]** | 60% | até 3000 ms ou até responder **[SUGERIDO]** | 1000–1500 ms | 4 |
| 4 | 20 **[SUGERIDO]** | 60% | até 3000 ms | 1000–1500 ms | 4 |

- Janela de resposta (etapas 1–2): do início do estímulo até o início do próximo (exibição + intervalo) **[SUGERIDO]**.
- Sequência das etapas 1–2 **[SUGERIDO]**: pseudoaleatória, sem dois No-Go seguidos, com sequências de Go de comprimentos variados (1 a 7) antes de cada No-Go (necessário para testar H1).
- Etapas 3–4 **[SUGERIDO]**: quantidade de verdes (ou vermelhos) variando de 0 a 6 de forma equilibrada; nos No-Go, alvo diferindo da contagem real em ±1 ou ±2.
- Duração estimada: ~5 min.

## 4. Estímulos

- Círculos: Ø 160 px; borda 18 px; verde `#22A55B`, vermelho `#E04848` **[SUGERIDO]** (iguais às ilustrações do grupo).
- Etapas 3–4: número-alvo preto, 72 px, acima; fileira de 6 algarismos, 40 px, abaixo (como na ilustração).

## 5. Resposta [DECIDIDO]

Barra de espaço; em celular, toque em qualquer ponto da tela.

## 6. Instruções ao participante

Grupo (genérica): "Pressione a barra de espaço ou toque na tela o mais rápido possível quando [regra Go]. NÃO pressione quando [regra No-Go]."
**[SUGERIDO]** uma tela de instrução antes de cada etapa, com a regra e a ilustração da própria etapa.

## 7. Registro (colunas extras)

`etapa` (1–4), `tipo_estimulo` (go/nogo), `cor_centro`, `cor_borda` (etapa 2), `numero_alvo`, `sequencia_digitos`, `qtd_verdes`, `qtd_vermelhos` (etapas 3–4), `n_go_precedentes` (Go seguidos antes deste ensaio), `erro_comissao` (respondeu num No-Go), `erro_omissao` (não respondeu num Go).
Por sessão (calcular na análise, não precisa de coluna): duração total de cada etapa e do teste.

## 8. Hipóteses do grupo e análise prevista

| H | Texto do grupo (resumido) | Como fica testável |
|---|---|---|
| H1 | Quanto maior a sequência de Go antes do No-Go, maior o "tempo de reação médio" no No-Go. | Num No-Go correto não há resposta, então não há TR. **Reformular:** a probabilidade de erro de comissão aumenta com `n_go_precedentes` (regressão logística). Ver P3. |
| H2 | Etapa 2: maior TR e mais impulsividade quando centro verde + borda vermelha. | Comissão: No-Go com centro verde vs centro vermelho. TR: Go com centro vermelho (incongruente) vs centro verde. |
| H3 | Etapa 3: TR maior e mais erros conforme o número-alvo exige varrer mais elementos. | TR e erro em função de `numero_alvo`/`qtd_verdes` (correlação ou modelo misto). |
| H4 | Etapa 4: TR maior que na 3, sobretudo nos primeiros ensaios, e mais erros que na 3. | Etapa 3 vs 4 (pareado); efeito de `ensaio_no_bloco` nos primeiros ensaios. Atenção: ordem fixa → prática/fadiga confundidos (discutir no pôster). |

## 9. Pendências

| # | Tipo | Problema | Sugestão padrão |
|---|---|---|---|
| P1 | **bloqueante** | Número de ensaios e proporção Go/No-Go não definidos. A proporção é o que cria a resposta "automática" que o paradigma pretende inibir: com 50/50 não há tendência dominante a responder. | Tabela da seção 3 (75% Go nas etapas 1–2). |
| P2 | **bloqueante** | Etapas 3–4 com exibição de 400 ms: é impossível contar 6 algarismos por cor nesse tempo. Os erros mediriam a falta de tempo, não a inibição ou a atualização. | Exibir até a resposta, com limite de 3000 ms. |
| P3 | **decisão do grupo** | H1 fala em tempo de reação no No-Go, que não existe quando a pessoa acerta. | Reformular como erros de comissão em função da sequência de Go. |
| P4 | menor | Os algarismos da fileira (0–6) podem interferir na contagem (efeito "Stroop numérico"). Não está claro se isso é intencional. | Manter algarismos aleatórios (como nas ilustrações) e mencionar como possível fonte de interferência; alternativa: usar o mesmo símbolo (ex.: "■"). |
| P5 | menor | "Tempo em segundos no qual o teste é concluído": a medida fica, mas mistura velocidade com tempo de leitura das instruções. | Calcular a duração de cada etapa a partir dos ensaios, separada do tempo de instrução. |
| P6 | nota para o pôster | A fundamentação liga o Go/No-Go a Luria e à cronometria de Donders. Vale lembrar que a "reação c" de Donders (responder a um estímulo e não a outro) já era um Go/No-Go, o que liga esta tarefa ao Cronoscópio. | Não afeta a implementação. |
