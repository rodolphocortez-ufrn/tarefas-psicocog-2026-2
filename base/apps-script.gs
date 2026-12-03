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
    SpreadsheetApp.flush();   // grava antes de liberar o lock: o próximo envio já enxerga estas linhas (evita duplicatas)
    liberarReserva(nomeAba, idSessao);
    CacheService.getScriptCache().remove('contagem_' + nomeAba);
    return resposta({ ok: true, gravadas: valores.length });
  } catch (err) {
    return resposta({ ok: false, erro: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.acao === 'lista') return resposta(escolherLista(p));
  if (p.acao === 'contagem') return resposta(contarParticipantes(p));
  return resposta({ ok: true, mensagem: 'Receptor ativo.' });
}

/**
 * Equilíbrio de listas (usado pela tarefa de Linguagem; inofensivo nas demais).
 * GET ?acao=lista&tarefa=<aba>&n=<nº de listas>&id=<id_sessao>
 * Conta, por lista, as sessões já gravadas na aba (coluna "lista") mais as reservas em andamento
 * (sessões que começaram nos últimos 30 min e ainda não enviaram dados) e devolve a lista com menos
 * participantes (empate: sorteio). A reserva some quando a sessão envia os dados ou após 30 min.
 */
function escolherLista(p) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const tarefa = String(p.tarefa || 'dados').slice(0, 90);
    const n = Math.max(1, Math.min(20, parseInt(p.n, 10) || 1));
    const contagem = Array(n).fill(0);
    const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tarefa);
    const gravadas = {};
    if (aba && aba.getLastRow() > 1) {
      const cab = aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0];
      const cId = cab.indexOf('id_sessao'), cLista = cab.indexOf('lista');
      if (cId > -1 && cLista > -1) {
        const v = aba.getRange(2, 1, aba.getLastRow() - 1, aba.getLastColumn()).getValues();
        v.forEach(r => { if (r[cId]) gravadas[r[cId]] = parseInt(r[cLista], 10); });
      }
    }
    Object.keys(gravadas).forEach(id => { const l = gravadas[id]; if (l >= 1 && l <= n) contagem[l - 1]++; });
    const props = PropertiesService.getScriptProperties(), chave = 'reservas_' + tarefa;
    const reservas = JSON.parse(props.getProperty(chave) || '{}'), agora = Date.now();
    Object.keys(reservas).forEach(id => {
      if (gravadas[id] !== undefined || agora - reservas[id][1] > 30 * 60 * 1000) delete reservas[id];
      else if (reservas[id][0] >= 1 && reservas[id][0] <= n) contagem[reservas[id][0] - 1]++;
    });
    const minimo = Math.min.apply(null, contagem);
    const candidatas = contagem.map((c, i) => c === minimo ? i + 1 : 0).filter(Boolean);
    const lista = candidatas[Math.floor(Math.random() * candidatas.length)];
    if (p.id) reservas[String(p.id).slice(0, 20)] = [lista, agora];
    props.setProperty(chave, JSON.stringify(reservas));
    return { ok: true, lista: lista, contagem: contagem };
  } catch (err) {
    return { ok: false, erro: String(err) };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Monitor público: GET ?acao=contagem&tarefa=<aba>
 * Devolve só o número de participantes que concluíram (sessões distintas gravadas na aba). Nenhum dado de resposta.
 */
function contarParticipantes(p) {
  try {
    const tarefa = String(p.tarefa || '').slice(0, 90), cache = CacheService.getScriptCache();
    const guardado = cache.get('contagem_' + tarefa);
    if (guardado !== null) return { ok: true, participantes: Number(guardado) };
    const r = contarNaAba(tarefa);
    if (r.ok) cache.put('contagem_' + tarefa, String(r.participantes), 120);
    return r;
  } catch (err) {
    return { ok: false, erro: String(err) };
  }
}

function contarNaAba(tarefa) {
  try {
    const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tarefa);
    if (!aba || aba.getLastRow() < 2) return { ok: true, participantes: 0 };
    const cab = aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0];
    const c = cab.indexOf('id_sessao');
    if (c < 0) return { ok: true, participantes: 0 };
    const ids = aba.getRange(2, c + 1, aba.getLastRow() - 1, 1).getValues().map(r => r[0]).filter(String);
    return { ok: true, participantes: new Set(ids).size };
  } catch (err) {
    return { ok: false, erro: String(err) };
  }
}

function liberarReserva(tarefa, id) {
  const props = PropertiesService.getScriptProperties(), chave = 'reservas_' + tarefa;
  const txt = props.getProperty(chave);
  if (!txt || !id) return;
  const reservas = JSON.parse(txt);
  if (reservas[id]) { delete reservas[id]; props.setProperty(chave, JSON.stringify(reservas)); }
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
