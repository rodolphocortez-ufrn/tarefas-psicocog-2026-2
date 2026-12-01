# Checklist de validação (copiar um bloco por tarefa)

## Tarefa: NN-<tema> — versão __ — gerada por ____ — revisada por ____

**Fluxo**
- [ ] Consentimento bloqueia o avanço sem aceite
- [ ] Sociodemográficos validam idade e campos obrigatórios
- [ ] Instruções batem com a spec (texto)
- [ ] Treino com feedback (se previsto) e tela de transição para o bloco principal
- [ ] Tela de instrução antes de cada bloco/etapa com regra nova
- [ ] Encerramento / debriefing conforme a spec

**Desenho**
- [ ] Número de ensaios por condição/bloco = spec (contar no CSV exportado)
- [ ] Contrabalanceamento e aleatorização como na spec (rodar 3 sessões e comparar ordens)
- [ ] Temporização (fixação, exibição, intervalo, limite) = spec
- [ ] Teclas e botões de toque corretos; `event.repeat` ignorado

**Dados**
- [ ] Uma linha por ensaio (ou por palavra, na Memória), com todas as colunas comuns + extras da spec
- [ ] `correto` e `resposta_correta` conferidos à mão em 5 ensaios
- [ ] TR plausível (simular respostas rápidas e lentas)
- [ ] Dados chegam na aba certa da planilha, com acentuação correta (lição do Cronoscópio)
- [ ] Fallback de envio funciona (desligar a rede antes do fim)
- [ ] Envio funciona num navegador com 2 ou mais contas Google logadas e em janela anônima (problema do Cronoscópio)

**Dispositivos**
- [ ] Computador (Chrome e Firefox)
- [ ] Celular (Android e/ou iPhone), em pé
- [ ] Duração real ≈ estimada

**Resultado:** ☐ VALIDADA ☐ voltar para correção — observações:

---

## Tarefa: 01-pensamento — versão 1.0 — gerada por Claude (01/12) — revisada por ____

Verificado por simulação automática (Chrome sem tela, envio interceptado):
- [x] 22 linhas enviadas: 2 treino, 16 experimentais, 4 controles
- [x] Cada combinação enquadramento × probabilidade × posição aparece 1 vez
- [x] Controles: `escolha`, `correto` e `escolheu_vantajosa` conferidos à mão
- [x] Teclas F/J e clique registrados (`resposta`, `modo_resposta`), sem erros de JavaScript
- [x] Tela de agradecimento com debriefing após envio confirmado

Falta (professor):
- [x] Publicar o Apps Script numa planilha nova e colar a URL em `URL_APPS_SCRIPT`
- [x] Teste real (01/12, aba privada): 22 linhas gravadas, acentuação correta
- Lição: implantação precisa ser "Executar como: Eu" + "Qualquer pessoa", e o dono precisa autorizar o script (executar `doGet` no editor) antes do primeiro uso
- [ ] Teste com 2+ contas Google logadas e em janela anônima
- [ ] Celular (Android e/ou iPhone)
- [ ] Fallback de envio (desligar a rede antes do fim)

---

## Tarefa: 02-atencao — versão 1.0 — gerada por Claude (01/12) — revisada por ____

Simulação automática: 42 linhas (6 treino, 12 por condição); 12 incongruentes distintas; nenhuma cor de fonte repetida em ensaios seguidos; estouro de 3 s registrado (`sem_resposta = 1`, `correto = 0`); teclas D/F/J/K e clique conferidos; sem erros de JavaScript.
Falta (professor): planilha + URL; teste real; várias contas; celular.

---

## Tarefa: 07-percepcao — versão 1.0 — gerada por Claude (01/12) — revisada por ____

Simulação automática: 108 linhas (3 × 4 treino + 3 × 32); composição por etapa e tipo conforme a spec (etapa 3 sem G+L+, 16 G−L−); ordem das etapas 1–2 sorteada e registrada; exposição medida de 198–200 ms; gabarito B/N conferido em todas as linhas; estouro de 2 s registrado; bloqueio em celular confirmado; sem erros de JavaScript.
Falta (professor): planilha + URL; teste real; várias contas.

---

## Tarefa: 03-funcoes-executivas — versão 1.0 — gerada por Claude (01/12) — revisada por ____

Simulação automática (intervalos encurtados só no teste): 198 linhas (20 treino + 178 experimentais: 60/48/35/35); Go/No-Go 45/15, 36/12, 21/14, 21/14; nenhum No-Go seguido; corridas de Go de 1 a 7 antes dos No-Go; etapa 2 com 18+18 Go e 6+6 No-Go; etapas 3–4 com 5 ensaios por alvo (0–6), distâncias ±1/±2 equilibradas (7+7) na etapa 3, 7 No-Go de perseveração + 7 "outros" na etapa 4; regra de cada ensaio, cores, `correto`, comissão/omissão/perseveração conferidos; filtro de cores: aprovado em todas as linhas e caminho de reprovação (1 linha, `filtro_cor = reprovado`) testado no celular; sem erros de JavaScript.
Falta (professor): planilha + URL; teste real; cronometrar a sessão (estimativa ~12 min); legibilidade do verde nos algarismos; celular.

---

## Tarefa: 06-memoria — versão 1.0 — gerada por Claude (01/12) — revisada por ____

Simulação automática (tempos encurtados só no teste): 12 rodadas (3 treino + 3 blocos de 3); linha do quadrado latino e ordem dos blocos sorteadas e registradas; categorias de cada momento conforme a linha sorteada; `repetida` (inclusive "Pedreiro"/"pedreiro" e "zebra"/"zebras"), `bloqueada` (só em M3, inclusive variantes), `correto` por momento, rodada vazia (`sem_resposta = 1`) e texto pendente ao fim do tempo (`fora_do_tempo = 1`) conferidos; bloqueio em celular herdado da base; sem erros de JavaScript.
Falta (professor): planilha + URL; teste real (rodadas de 15 e 20 s); piloto das categorias (P9, grupo).
