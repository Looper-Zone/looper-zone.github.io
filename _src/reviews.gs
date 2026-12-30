/**
 * @OnlyCurrentDoc
 * Looper Zone reviews. Paste this in a Google Sheet: Extensions > Apps Script, then Deploy > New deployment > Web app,
 * "Execute as: Me", "Who has access: Anyone". Every review becomes a row. Only rows with the Show box ticked appear on the website.
 */
const APPS = ['habit-planner', 'money', 'pdf-tools', 'split', 'college'];
const HEAD = ['Show', 'Date', 'App', 'Stars', 'Name', 'Review'];

function sheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let s = book.getSheetByName('Reviews');
  if (!s) {
    s = book.insertSheet('Reviews', 0);
    s.appendRow(HEAD);
    s.setFrozenRows(1);
    s.getRange('A1:F1').setFontWeight('bold');
    s.setColumnWidth(6, 480);
  }
  return s;
}
const reply_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const line_ = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
const plain_ = t => /^[=+\-@]/.test(t) ? "'" + t : t; // a cell must never start a formula

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return reply_({ ok: false }); }
  const stars = Number(d.stars), text = line_(d.text, 500), name = line_(d.name, 30) || 'Someone';
  if (d.website) return reply_({ ok: true }); // a hidden box that only robots fill in
  if (APPS.indexOf(d.app) < 0 || !(stars >= 1 && stars <= 5 && stars % 1 === 0) || text.length < 3) return reply_({ ok: false });
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return reply_({ ok: false, busy: true });
  try {
    const p = PropertiesService.getScriptProperties(), day = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
    const n = p.getProperty('day') === day ? Number(p.getProperty('n')) : 0;
    if (n >= 200) return reply_({ ok: false, busy: true }); // a flood of spam stops here
    p.setProperties({ day: day, n: String(n + 1) });
    const s = sheet_();
    s.appendRow([false, new Date(), d.app, stars, plain_(name), plain_(text)]);
    s.getRange(s.getLastRow(), 1).insertCheckboxes();
    return reply_({ ok: true });
  } finally { lock.releaseLock(); }
}

function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1).filter(r => r[0] === true).slice(-60).reverse();
  return reply_(rows.map(r => ({
    date: Utilities.formatDate(new Date(r[1]), 'Asia/Kolkata', 'yyyy-MM'), app: String(r[2]), stars: Number(r[3]), name: String(r[4]), text: String(r[5])
  })));
}
