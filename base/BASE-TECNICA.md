# Base técnica comum (todas as tarefas)

Herdada do Cronoscópio: página HTML única, dados enviados para Google Sheets via Google Apps Script, formato longo (uma linha por ensaio), sessão identificada só por código aleatório.

## 1. Estrutura de pastas

```
AGENTS.md
STATUS.md
base/BASE-TECNICA.md
base/apps-script.gs            ← receptor único (escrito uma vez, no passo 0)
specs/01-pensamento.md … 07-percepcao.md
tarefas/_referencia/index.html ← primeira tarefa validada (modelo para as demais)
tarefas/01-pensamento/index.html
…
prompts/PROMPT-TAREFA.md
checklist/VALIDACAO.md
```

## 2. Fluxo de telas (igual em todas)

1. **Sobre esta atividade (consentimento)** — texto padrão definido pelo professor em 01/12/2026 (finalidade didática, anonimato por código de sessão, realizar uma só vez, concluir até a mensagem final, desistir fechando a janela), cabeçalho e subtítulo centralizados, caixa de seleção "Declaro que li…" (sem marcar, o botão Continuar fica desabilitado) e rodapé "Contato: rodolpho.cortez@ufrn.br". Visual neutro inspirado no Cronoscópio.
2. **Dados Sociodemográficos** — `sexo` (feminino / masculino / outro / prefiro não informar), `idade` (número, 16–100, validar), `escolaridade` (7 categorias do Cronoscópio), `area_curso` (Humanas / Exatas e Tecnologia / Biociências / Outra / Não se aplica). A pergunta sobre jogos digitais foi retirada em 01/12/2026. Campos extras só se a spec pedir.
3. **Checagem de dispositivo** — detecta automaticamente o aparelho (user agent + informação de celular do navegador + tipo de toque) e grava `dispositivo` (computador / celular / tablet), `sistema`, `navegador`, `largura_tela`, `altura_tela` e `toque` em todas as linhas, para comparar quem fez no celular e no computador. Se a spec disser "somente computador", mostrar aviso e bloquear em celular.
4. **Instruções** da tarefa (texto da spec, sem alterar o sentido).
5. **Treino** (se houver) — com feedback, salvo se a spec disser o contrário. Tela "O treino acabou, agora começa para valer".
6. **Blocos experimentais** — com tela de instrução antes de cada bloco/etapa quando a regra mudar.
7. **Envio** — mostra "Enviando seus dados…"; ao confirmar, tela de agradecimento.
8. **Encerramento** — agradecimento e, se a spec pedir, um *debriefing* curto (ex.: explicar a manipulação oculta). Opcional: resumo de desempenho do participante, apenas se a spec pedir.

## 3. Temporização

- Cruz de fixação padrão: 500 ms (salvo spec).
- Intervalo entre ensaios padrão: 500 ms (salvo spec).
- TR = do primeiro quadro em que o estímulo aparece (`requestAnimationFrame`) até o evento de resposta (`keydown`/`pointerdown`), em ms, arredondado a 1 casa.
- Ignorar teclas com `event.repeat`. Registrar teclas apertadas antes do estímulo como `antecipacoes` (contagem por ensaio).
- Sinalizar `resposta_muito_rapida` = TR < 150 ms (só sinaliza; não exclui).
- Se a spec define limite de tempo, ao estourar: `sem_resposta = 1`, `tr_ms` vazio.

## 4. Colunas comuns (todas as tarefas, nesta ordem)

| coluna | conteúdo |
|---|---|
| `id_sessao` | código aleatório (6 caracteres) |
| `data_hora` | ISO 8601 do início da sessão |
| `tarefa` | slug da tarefa (ex.: `pensamento_enquadramento`) |
| `versao` | versão da tarefa (ex.: `1.0`) |
| `sexo`, `idade`, `escolaridade`, `area_curso` | sociodemográficos |
| `dispositivo` | computador / celular / tablet (detecção automática) |
| `sistema`, `navegador` | ex.: Android/iOS/Windows/macOS; Chrome/Safari/Edge/Firefox |
| `largura_tela`, `altura_tela` | tamanho da tela em px (`screen.width/height`) |
| `toque` | 1 se a tela aceita toque |
| `modo_resposta` | teclado / mouse / toque (do ensaio) |
| `bloco` | nome do bloco/etapa |
| `tipo_ensaio` | treino / experimental / controle |
| `ensaio_no_bloco` | 1, 2, … |
| `ensaio_global` | 1, 2, … na sessão |
| `condicao` | condição experimental (definida na spec) |
| `estimulo` | descrição textual do estímulo |
| `resposta` | o que o participante respondeu |
| `resposta_correta` | o que seria correto (vazio se não houver certo/errado) |
| `correto` | 1 / 0 / vazio |
| `tr_ms` | tempo de resposta |
| `sem_resposta` | 1 / 0 |
| `antecipacoes` | contagem |
| `resposta_muito_rapida` | 1 / 0 |

**Colunas extras**: cada spec lista as suas (seção "Registro"). Vão depois das comuns, com nomes em `snake_case`, sem acento.

Ensaios de treino também são enviados (com `tipo_ensaio = treino`); a análise os exclui.

## 5. Envio

[DECIDIDO] Uma base de dados separada por tarefa. [DECIDIDO 27/11] Opção A (Google Sheets + Apps Script); opção B só como plano B:
- **Opção A — Google Sheets + Apps Script** (como o Cronoscópio): uma planilha por tarefa, cada uma com seu script e sua URL. Implantar como *Executar como: eu* / *Quem pode acessar: qualquer pessoa*, para o participante nunca precisar entrar numa conta Google.
- **Opção B — DataPipe + OSF** (gratuito, feito para experimentos em navegador): um "experimento" DataPipe por tarefa; cada sessão vira um arquivo CSV no projeto OSF; junta-se tudo na análise.

Causa do problema no Cronoscópio: a página do jogo era aberta no próprio endereço do Apps Script (`script.google.com/.../exec`). Com várias contas Google logadas, o Google reescrevia o link para `/macros/u/N/...` e abria com a conta errada. Na arquitetura nova a página fica no GitHub Pages e o participante nunca navega até o Google; o Apps Script só recebe os dados em segundo plano. Por isso a opção A volta a ser viável, desde que passe no teste com várias contas (checklist).

O texto abaixo descreve a opção A; se a B for escolhida, só esta seção muda.

- `fetch(URL_APPS_SCRIPT, {method: "POST", mode: "no-cors", body: JSON.stringify({tarefa, linhas})})`.
- O Apps Script grava cada tarefa numa **aba com o nome da tarefa**, criando o cabeçalho a partir das chaves da primeira linha.
- Envio único ao final. Fallback: se falhar, guardar o JSON em `localStorage` e oferecer botão "Tentar enviar de novo" + botão "Baixar meus dados (.json)".
- A URL do Apps Script fica numa constante no topo do arquivo: `const URL_APPS_SCRIPT = "...";`

## 6. Celular e acessibilidade

- Layout responsivo; botões de resposta com no mínimo 48 px de altura em telas de toque.
- Em computador, teclas conforme a spec; em toque, botões equivalentes na mesma posição relativa.
- Cores: usar valores saturados e testados (lista na spec quando a cor for o estímulo).
- Fonte do estímulo: tamanho fixo em px definido na spec ou, na falta, 48 px.

## 7. Publicação

- Proposta padrão: repositório GitHub com GitHub Pages. Cada tarefa vira `https://<usuario>.github.io/<repo>/tarefas/NN-<tema>/`.
- [DECIDIDO] GitHub Pages, repositório público (Pages em repositório privado exige plano pago).
- Por ser público: nenhum nome de aluno, nenhuma URL secreta além do endpoint de envio.

## Receptor: equilíbrio de listas (02/12/2026)
`apps-script.gs` ganhou `GET ?acao=lista&tarefa=<aba>&n=<listas>&id=<id_sessao>`, que devolve a lista com menos participantes (gravados na aba + reservas em andamento de até 30 min). Hoje só a tarefa 05 usa. Colar o código novo não muda nada nas outras tarefas; para Linguagem, depois de colar, publicar em **Implantar > Gerenciar implantações > editar (lápis) > Versão: Nova versão > Implantar**, para manter a mesma URL.

## Monitor público de participantes (02/12/2026)
`monitor/index.html` mostra, por atividade, só o número de participantes que concluíram, ou seja, o número de `id_sessao` distintos na aba da tarefa. Ele usa `GET ?acao=contagem&tarefa=<aba>` do receptor e se atualiza a cada 60 s. Cada planilha precisa do `apps-script.gs` atual, publicado como nova versão da mesma implantação. Planilha não atualizada aparece como "—".

## Tela final (02/12/2026)
Removidos o texto explicativo (debriefing) e o código da participação na tela final. Todas as atividades mostram só: "Obrigado por contribuir com nosso processo de aprendizagem!" e "Ass.: Todos que fazem parte da turma de Psicologia Cognitiva do Departamento de Psicologia da UFRN (2026.2)", além do contato. O campo `debriefing` de cada tarefa continua no código, mas não é exibido. Em Funções Executivas, quem não passa no filtro de cores vê uma tela "Tarefa encerrada" explicando o motivo.

## Receptor: flush e cache (03/12/2026)
- `doPost` chama `SpreadsheetApp.flush()` antes de liberar o lock. Sem isso, um envio repetido quase simultâneo podia não enxergar as linhas recém-gravadas e duplicar a sessão (aconteceu uma vez em FE: SYMV95).
- A contagem do monitor fica em cache por 120 s e é invalidada a cada envio. O monitor consulta a cada ~2 min, com folga aleatória, para reduzir execuções simultâneas (limite do Google: 30 por usuário, somando todos os scripts).
