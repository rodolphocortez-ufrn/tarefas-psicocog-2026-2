# 07 — Percepção: Letras hierárquicas de Navon (precedência global)

- **Slug:** `percepcao_navon`
- **Grupo:** nomes dos integrantes não são publicados neste repositório (constam no projeto do professor).
- **Arquivos de origem:** `Percepção.pdf` (fundamentação + hipóteses + ficha v1) + `Percepção II.pdf` (ficha v2). **A ficha v2 substitui a v1.**
- **Situação:** paradigma bem escolhido, mas falta definir o conjunto de estímulos (quais letras, em que combinações) e o tempo de exposição.

Legenda: **[DECIDIDO]** / **[SUGERIDO]** / **[PENDENTE]**.

## 1. Resumo

Letras grandes (nível global) formadas por letras pequenas (nível local). O participante indica se há H ou O no nível pedido. Três etapas (v2):
1. **Global:** há H ou O no nível global?
2. **Local:** há H ou O no nível local?
3. **Qualquer nível:** há H ou O em algum dos níveis?

## 2. Desenho

- `etapa` (intra): global / local / qualquer **[DECIDIDO]**, ordem fixa 1 → 2 → 3 **[SUGERIDO]**.
- `tipo_estimulo` (intra) **[SUGERIDO]**: 4 tipos, conforme onde está o alvo:

| Tipo | Global | Local | Exemplo |
|---|---|---|---|
| G+L− | alvo | não-alvo | H feito de E |
| G−L+ | não-alvo | alvo | E feito de H |
| G−L− | não-alvo | não-alvo | E feito de S |
| G+L+ | alvo | alvo | H feito de O |

Alvos: H, O. Não-alvos: E, S **[SUGERIDO]** (sem letras iguais nos dois níveis).

## 3. Ensaios

- Grupo: 30 por etapa (v2); v1 falava em 50 no total.
- **[SUGERIDO]** 32 por etapa (8 de cada tipo), ordem aleatória dentro da etapa, + 4 de treino com feedback antes de cada etapa. Total 96 + 12. ~5 min **[DECIDIDO pelo grupo]**.

## 4. Estímulos

- Letra global desenhada numa grade 5 × 7 com letras locais (fonte monoespaçada, ~16 px; letra global ~110 × 150 px) **[SUGERIDO]**.
- Posição aleatória na tela a cada ensaio **[DECIDIDO]** (v2), dentro de uma área central segura.
- Tempo de exposição **[PENDENTE]**: sugestão 200 ms, seguido de tela vazia até a resposta (ver P2).

## 5. Sequência do ensaio [SUGERIDO]

Fixação central 500 ms → estímulo 200 ms em posição aleatória → tela vazia até a resposta (limite 2000 ms) → intervalo 500 ms.

## 6. Resposta [DECIDIDO]

Tecla **B** = há H ou O (no nível pedido); **N** = não há. Em toque: dois botões "Tem H ou O" / "Não tem".

## 7. Instruções ao participante (grupo, por etapa)

"Aperte, o mais rápido que puder, a tecla B quando identificar uma das letras pedidas no nível indicado e a tecla N quando não identificar." **[SUGERIDO]** Tela antes de cada etapa explicando o nível, com um exemplo ilustrado.

## 8. Registro (colunas extras)

`etapa`, `letra_global`, `letra_local`, `tipo_estimulo` (G+L− etc.), `alvo_presente_no_nivel_pedido` (1/0), `pos_x`, `pos_y`, `exposicao_ms`.

## 9. Hipóteses e análise prevista

- **Hipótese do grupo:** quando o alvo está **só no nível global**, TR menor e mais acertos do que quando está **só no nível local**. Teste direto na etapa 3: G+L− vs G−L+ (pareado).
- Complementares (fundamentação cita): etapa global vs etapa local (precedência global); interferência assimétrica (na etapa local, G+L− deve atrapalhar mais do que G−L+ na etapa global).

## 10. Pendências

| # | Tipo | Problema | Sugestão padrão |
|---|---|---|---|
| P1 | **bloqueante** | Conjunto de estímulos não definido: que letras não-alvo, quais combinações e em que proporção. Sem isso, não dá para comparar "alvo só global" vs "alvo só local". | Tabela de 4 tipos da seção 2. |
| P2 | **decisão do professor** | Tempo de exposição. Com o estímulo na tela até a resposta, o participante pode olhar os detalhes com calma e a vantagem global tende a sumir (Navon usou exposições muito breves). | 200 ms + posição aleatória (que o grupo já propôs, e que impede fixar o olhar num ponto antes). |
| P3 | decisão do grupo | Tipo G+L+ (alvo nos dois níveis): na etapa 3 a resposta é "sim" de qualquer forma; nas etapas 1–2 é o caso "consistente". Mantém? | Manter: dá a condição de comparação para a interferência. |
| P4 | menor | A hipótese foi escrita para a v1 (uma etapa). | Testar na etapa 3 da v2; as etapas 1–2 entram como análise complementar. Confirmar com o grupo. |
| P5 | menor | B e N ficam lado a lado e são apertadas com a mesma mão. | Aceitável; manter. |
