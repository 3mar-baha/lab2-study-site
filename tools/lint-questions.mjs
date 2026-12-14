// Lint gate for the unified question format. Fails (non-zero) if any question
// on the site is still in the old format or misses any required part.
import { readFileSync } from 'node:fs';

import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const here = fileURLToPath(new URL('.', import.meta.url));
const SITE = join(here, '..', 'index.html');
const html = readFileSync(SITE, 'utf8');
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&#10;/g, '\n').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

const problems = [];
const cards = [];

// 1) no old-format question card left
const oldProg = /<article class="card prog"[^>]*>/.test(html);
const oldTest = /<article class="card test"[^>]*>/.test(html);
if (oldProg) problems.push('old-format program card without data-q found');
if (oldTest) problems.push('old-format test card without data-q found');
if (/<summary>الحل الكامل والناتج المتوقع<\/summary>/.test(html)) problems.push('old details summary still present');
const oldQ = html.split('<article class="card').length - 1;
// (kept for info only)

// 2) every article
const artRe = /<article class="card ([^"]*)"([^>]*)>([\s\S]*?)<\/article>/g;
let m;
while ((m = artRe.exec(html))) {
  const cls = m[1], attrs = m[2], body = m[3];
  if (!/\bq\b/.test(cls)) continue;
  const id = (attrs.match(/\bid="([^"]+)"/) || [, ''])[1];
  const kind = (attrs.match(/data-kind="([^"]+)"/) || [, ''])[1];
  const c = { id, kind, start: m.index };
  if (!id) problems.push('question without id at ' + m.index);
  if (id && cards.find((x) => x.id === id)) problems.push('duplicate question id ' + id);
  if (!attrs.includes('data-q="1"')) problems.push(id + ': missing data-q');
  if (!/data-stdout="[^"]+"/.test(attrs)) problems.push(id + ': missing or empty data-stdout');
  if (!attrs.includes('data-stdin=')) problems.push(id + ': missing data-stdin attribute');
  // requirements box: 4 labelled groups, each non-empty
  const req = body.match(/<div class="req">([\s\S]*?)<\/dl><\/div>/);
  if (!req) { problems.push(id + ': no requirements box'); cards.push(c); continue; }
  const dts = [...req[1].matchAll(/<dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd>/g)];
  const labels = dts.map((d) => d[1].trim());
  for (const want of ['المدخلات', 'المخرجات وصيغتها الدقيقة', 'القيود', 'المكتبات المسموحة']) {
    if (!labels.some((l) => l === want)) problems.push(id + ': requirement group missing: ' + want);
  }
  for (const d of dts) {
    const n = (d[2].match(/<li>/g) || []).length;
    if (!n) problems.push(id + ': empty requirement group ' + d[1]);
    for (const li of [...d[2].matchAll(/<li>([\s\S]*?)<\/li>/g)]) {
      const t = li[1].replace(/<[^>]+>/g, '').trim();
      if (t.length < 8) problems.push(id + ': requirement line too short: ' + t);
    }
  }
  // console window
  const term = body.match(/<div class="term"[^>]*>[\s\S]*?<pre class="term-body"[^>]*>([\s\S]*?)<\/pre><\/div>/);
  if (!term) { problems.push(id + ': no console window'); }
  else {
    const hasInput = /<span class="i">/.test(term[1]);
    const hasOutput = /<span class="o">/.test(term[1]);
    if (!hasOutput) problems.push(id + ': console has no program output');
    if (!/class="term-legend"/.test(body)) problems.push(id + ': console legend missing');
    // program output shown in console must equal documented data-stdout
    const outOnly = term[1].replace(/<span class="i">[\s\S]*?<\/span>\n/g, '').replace(/<span class="o">/g, '').replace(/<\/span>/g, '');
    const decoded = unesc(outOnly).replace(/\n$/, '');
    const doc = unesc((attrs.match(/data-stdout="([^"]*)"/) || [, ''])[1]).replace(/\n$/, '');
    if (decoded !== doc) problems.push(id + ': console output text differs from data-stdout');
    c.consoleInputs = (term[1].match(/<span class="i">/g) || []).length;
  }
  // answer area
  const ta = body.match(/<textarea class="answer[^"]*" id="ans-([^"]+)" data-ans="([^"]+)"/);
  if (!ta) problems.push(id + ': no answer textarea');
  else if (ta[1] !== id || ta[2] !== id) problems.push(id + ': textarea id/data-ans mismatch');
  // model details
  const model = body.match(/<details class="model"><summary>([^<]+)<\/summary><div class="dbody">([\s\S]*?)<\/div><\/details>/);
  if (!model) problems.push(id + ': no model details');
  else {
    if (kind === 'test' && !/class="model-answer"/.test(model[2])) problems.push(id + ': test model answer missing');
    if (!/<pre class="code"[^>]*><code>[\s\S]+?<\/code><\/pre>/.test(model[2])) problems.push(id + ': model code missing');
    if (!/class="explain"/.test(model[2])) problems.push(id + ': explanation missing');
    if (!/class="mistakes"/.test(model[2])) problems.push(id + ': common mistakes missing');
    const mk = model[2].match(/<div class="mistakes">[\s\S]*?<ul>([\s\S]*?)<\/ul>/);
    if (!mk || (mk[1].match(/<li>/g) || []).length < 1) problems.push(id + ': mistakes list empty');
  }
  // evaluation tool stated when the question forces one (manual flag encoded in data-constraints isn't machine-checkable;
  // instead verify the constraints group is never empty, done above)
  cards.push(c);
}

const prog = cards.filter((c) => c.kind === 'prog').length;
const test = cards.filter((c) => c.kind === 'test').length;
console.log(`question cards: ${cards.length} (prog=${prog}, test=${test})`);
console.log(`checkedboxes (progress items): ${(html.match(/class="chk"/g) || []).length}`);
console.log('problems:', problems.length);
for (const p of problems) console.log(' ! ' + p);
process.exit(problems.length ? 1 : 0);
