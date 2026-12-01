/**
 * Receptor de dados — Tarefas da Unidade II (Psicologia Cognitiva, UFRN 2026.2)
 *
 * Um script por planilha (uma planilha por tarefa). Recebe {tarefa, id_sessao, linhas:[{...}]}
 * e grava cada linha (um ensaio) numa aba com o nome da tarefa.
 *
 * Implantação: Implantar > Nova implantação > Tipo "App da Web"
 *   Executar como: Eu
 *   Quem pode acessar: Qualquer pessoa
 * Copie a URL que termina em /exec e cole em URL_APPS_SCRIPT no index.html da tarefa.
 */

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const dados = JSON.parse(e.postData.contents);
    const linhas = dados.linhas || [];
    if (!linhas.length) return resposta({ ok: false, erro: 'sem linhas' });

    const nomeAba = String(dados.tarefa || 'dados').slice(0, 90);
    const planilha = SpreadsheetApp.getActiveSpreadsheet();
    const aba = planilha.getSheetByName(nomeAba) || planilha.insertSheet(nomeAba);

    // Cabeçalho: criado na primeira vez; colunas novas são acrescentadas ao final.
    let cabecalho = aba.getLastColumn() > 0
      ? aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0]
      : [];
    const chaves = Object.keys(linhas[0]);
    const novas = chaves.filter(k => cabecalho.indexOf(k) === -1);
    if (novas.length) {
      aba.getRange(1, cabecalho.length + 1, 1, novas.length).setValues([novas]);
      cabecalho = cabecalho.concat(novas);
      aba.setFrozenRows(1);
    }

    // Evita duplicar a mesma sessão (caso o navegador reenvie).
    const idSessao = dados.id_sessao || linhas[0].id_sessao;
    const colId = cabecalho.indexOf('id_sessao') + 1;
    if (colId > 0 && aba.getLastRow() > 1) {
      const ids = aba.getRange(2, colId, aba.getLastRow() - 1, 1).getValues();
      if (ids.some(r => r[0] === idSessao)) return resposta({ ok: true, duplicado: true });
    }

    const valores = linhas.map(l => cabecalho.map(c => (l[c] === undefined || l[c] === null) ? '' : l[c]));
    aba.getRange(aba.getLastRow() + 1, 1, valores.length, cabecalho.length).setValues(valores);
    return resposta({ ok: true, gravadas: valores.length });
  } catch (err) {
    return resposta({ ok: false, erro: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return resposta({ ok: true, mensagem: 'Receptor ativo.' });
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
