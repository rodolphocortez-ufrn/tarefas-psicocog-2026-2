# 05 — Linguagem: Restauração fonêmica

- **Slug:** `linguagem_restauracao`
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Linguagem.pdf` (fundamentação) + `Linguagem II.pdf` (ficha técnica, 1 página)
- **Situação:** a proposta que **mais precisa de correção**. Falta a ficha de hipóteses; os áudios precisam ser produzidos; e, do jeito descrito, cada participante gera um único dado.

Legenda: **[DECIDIDO]** / **[SUGERIDO]** / **[PENDENTE]**.

## 1. Resumo (proposta do grupo)

Três versões de áudio, cada uma com uma frase em que o som inicial da palavra-chave foi omitido ("_ar"). O contexto da frase favorece uma palavra diferente:
1. "Eu preciso de um (p)ar para o baile de formatura."
2. "Vamos para o (b)ar hoje?"
3. "Estou com vontade de tomar um banho de (m)ar."

O participante escuta (quantas vezes quiser) e digita o que ouviu, sem saber da omissão. Cada participante ouve **uma** versão (entre-sujeitos). Medida: palavra relatada.

## 2. Desenho

- Grupo: entre-sujeitos, 3 contextos, 1 ensaio por participante.
- **[SUGERIDO — decisão do professor]** Versão ampliada intra-sujeito (ver P2): vários itens críticos, cada participante ouve cada palavra-chave em só um contexto (quadrado latino, 3 listas), misturados a frases-controle sem omissão.

## 3. Ensaios

- Grupo: 1 áudio, repetições livres.
- **[SUGERIDO]** 1 áudio de treino (frase sem omissão) + 6 críticos + 3 controles (sem omissão), em ordem aleatória. Botão "Ouvir" com repetições livres (o número de repetições é registrado).

## 4. Estímulos [PENDENTE]

- Gravação das frases (formato `.mp3` ou `.wav`, mesma voz, mesmo volume).
- O trecho crítico ("_ar") deve ser **fisicamente o mesmo áudio** nas três frases (gravar uma vez e colar nos três contextos). Sem isso, diferenças de pronúncia explicam a diferença de relato.
- O som omitido deve ser **substituído por um ruído** (tosse ou ruído branco com a mesma duração e intensidade aproximada), e não por silêncio. Ver P3.

## 5. Sequência [SUGERIDO]

Checagem de áudio ("Você está ouvindo este som?") → para cada item: botão "Ouvir" → campo "Digite a frase que você ouviu" → pergunta "Você notou algum som faltando ou algum ruído? Se sim, em qual palavra?" → próximo.
Recomendar fones de ouvido. Em celular, o áudio só toca após toque do usuário (já previsto pelo botão).

## 6. Resposta [DECIDIDO]

Digitação livre.

## 7. Instruções ao participante (grupo)

"Escreva o que você ouviu no áudio." (sem mencionar a omissão). Texto completo **[PENDENTE]**.

## 8. Registro (colunas extras)

`item_id`, `lista`, `contexto` (par/bar/mar/…), `palavra_esperada`, `transcricao` (texto digitado), `n_reproducoes`, `notou_ruido` (sim/não), `palavra_ruido` (texto), `tempo_ate_envio_ms`.
`correto` vazio na coleta; a codificação (`relato_congruente_com_contexto`) é feita na análise (ver P5).

## 9. Hipóteses e análise prevista

- **[PENDENTE]** O grupo não enviou a ficha de hipóteses. Hipótese implícita: o participante relata a palavra compatível com o contexto (par/bar/mar), embora o trecho acústico seja o mesmo.
- Análise (versão do grupo): tabela contexto × palavra relatada, teste qui-quadrado/Fisher. Versão ampliada: proporção de relatos congruentes por participante, comparada ao acaso; % que notou o ruído.

## 10. Pendências

| # | Tipo | Problema | Sugestão padrão |
|---|---|---|---|
| P1 | **bloqueante** | Ficha de hipóteses ausente. | O grupo envia hipótese(s) + fundamentação. |
| P2 | **decisão do professor** | Um ensaio por participante, sem TR: com ~50 participantes, ~17 por contexto. Dá para fazer o qui-quadrado, mas a tarefa fica muito curta e frágil (uma desatenção perde o dado). | Versão ampliada da seção 3: o grupo precisa criar mais 1–2 palavras-chave com 3 contextos cada (ex.: "_ato" → pato/gato/rato). |
| P3 | **bloqueante** | O fenômeno de Warren (1970) depende do som ser **substituído por ruído**: com silêncio, o ouvinte percebe a lacuna e a restauração praticamente não ocorre. A ficha fala em "omitindo alguns sons", sem dizer como. | Ruído de tosse ou ruído branco no lugar do fonema. |
| P4 | **bloqueante** | Áudios não produzidos; quem grava e edita? | O grupo grava (celular serve, em ambiente silencioso) e envia os arquivos brutos; a edição (colar o mesmo "_ar" + ruído) pode ser feita aqui. |
| P5 | menor | Resposta digitada livre exige uma regra de codificação (erros de digitação, sinônimos, frase incompleta). | Codificação na análise: congruente / outra palavra / não relatou a palavra-chave. |
| P6 | menor | "Medidas registradas: escolha feita" está vago; duração de 5 min para uma frase não confere. | Seção 8. |
| P7 | nota | Na proposta, o contexto vem **antes** da palavra; em Warren & Warren (1970), vinha **depois** ("*eel was on the axle/orange"). Ambos valem, mas mostram coisas diferentes (expectativa vs. reinterpretação retroativa). | Bom ponto de discussão no pôster. |
