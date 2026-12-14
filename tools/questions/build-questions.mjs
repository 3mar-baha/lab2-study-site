// Rewrites every question card (prog + test) in index.html into the unified
// format: requirements box, real console sample, answer area, reveal-model
// details with explanation and specific mistakes. Idempotent: reads its own
// output back on a second run. Fails if any of the 74 questions is missing data.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import progData from './data/prog.mjs';
import testsData from './data/tests.mjs';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const SITE = join(ROOT, '..', '..', 'index.html');
const base = JSON.parse(readFileSync(ROOT + '/questions-base.json', 'utf8'));
const sessions = JSON.parse(readFileSync(ROOT + '/data/sessions.json', 'utf8'));
let html = readFileSync(SITE, 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
const escAttr = (s) => esc(s).replace(/\n/g, '&#10;');
const unesc = (s) => String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&#10;/g, '\n').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

// inline markdown: `code` -> <code dir=ltr>
function md(text) {
  const parts = String(text).split('`');
  return parts.map((p, i) => i % 2 === 1 ? `<code dir="ltr">${esc(p)}</code>` : esc(p)).join('');
}

function reqBox(req) {
  const group = (label, items) => `<dt>${label}</dt><dd><ul>${items.map((x) => `<li>${md(x)}</li>`).join('')}</ul></dd>`;
  return `<div class="req"><div class="req-h">المتطلبات</div><dl class="req-list">` +
    group('المدخلات', req.inputs) +
    group('المخرجات وصيغتها الدقيقة', req.outputs) +
    group('القيود', req.constraints) +
    group('المكتبات المسموحة', req.libs) +
    `</dl></div>`;
}

function termBox(ses) {
  let body = '';
  for (const seg of ses.segments) {
    if (seg.t === 'out') body += `<span class="o">${esc(seg.text)}</span>`;
    else body += `<span class="i">${esc(seg.text)}</span>\n`;
  }
  return `<div class="term" role="group" aria-label="شاشة Console — مثال تشغيل حقيقي">
<div class="term-bar"><span class="term-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="term-name">Console</span><span class="term-legend"><span class="lg in">ما كتبه المستخدم</span><span class="lg out">ما طبعه البرنامج</span></span></div>
<pre class="term-body" dir="ltr" tabindex="0">${body}</pre></div>`;
}

function mistakesBox(list) {
  return `<div class="mistakes"><b>أخطاء شائعة في هذا السؤال</b><ul>${list.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div>`;
}

/* ---- parse existing articles (old or new format) ---- */
const artRe = /<article class="card (prog|test|worked)[^"]*"([^>]*)>([\s\S]*?)<\/article>/g;
const pieces = [];
let m;
let testQueue = base.filter((q) => q.kind === 'test').map((q) => q.id);
const progQueue = base.filter((q) => q.kind === 'prog').map((q) => q.id);
let ti = 0, pi = 0;
while ((m = artRe.exec(html))) {
  const kind = m[1];
  if (kind === 'worked') continue;
  const attrs = m[2], body = m[3];
  let id = (attrs.match(/\bid="([^"]+)"/) || [, ''])[1];
  if (kind === 'test' && !id) { id = testQueue[ti]; }
  if (kind === 'prog') { if (!id) id = progQueue[pi]; pi++; }
  if (kind === 'test') ti++;
  if (!id) throw new Error('cannot determine id for ' + kind + ' at ' + m.index);
  if (!base.find((q) => q.id === id)) throw new Error('unknown question id ' + id);
  const art = { kind, id, start: m.index, end: m.index + m[0].length, body, attrs };
  pieces.push(art);
}
if (pieces.length !== 74) throw new Error('expected 74 question articles, found ' + pieces.length);

function extract(art) {
  const b = art.body;
  const h4 = (b.match(/<h4>([\s\S]*?)<\/h4>/) || [, ''])[1];
  const tagsM = b.match(/<p class="tags">([\s\S]*?)<\/p>/);
  const tags = tagsM ? tagsM[1] : '';
  let ask = '';
  const askM = b.match(/<p class="ask">([\s\S]*?)<\/p>/);
  if (askM) ask = askM[1];
  else if (art.kind === 'prog') {
    const ps = [...b.matchAll(/<p(?![^>]*class="(?:tags|note)")[^>]*>([\s\S]*?)<\/p>/g)];
    ask = ps.length ? ps[0][1] : '';
  } else {
    const qM = b.match(/<p class="qtext">([\s\S]*?)<\/p>/) || b.match(/<p>([\s\S]*?)<\/p>/);
    ask = qM ? qM[1] : '';
  }
  const chk = (b.match(/data-id="([^"]+)"/) || [, ''])[1];
  const codeM = b.match(/<pre class="code"[^>]*><code>([\s\S]*?)<\/code><\/pre>/);
  const code = codeM ? unesc(codeM[1]) : '';
  return { h4, tags, ask, chk, code };
}

function renderCard(art) {
  const { kind, id } = art;
  const ses = sessions[id];
  if (!ses) throw new Error('no captured session for ' + id);
  const data = kind === 'prog' ? progData[id] : testsData[id];
  if (!data) throw new Error('no authored data for ' + id);
  const ex = extract(art);
  // completeness gate
  for (const k of ['inputs', 'outputs', 'constraints', 'libs']) {
    if (!Array.isArray(data.req[k]) || !data.req[k].length) throw new Error(`${id}: req.${k} missing`);
    for (const line of data.req[k]) if (!line || !line.trim()) throw new Error(`${id}: empty req line in ${k}`);
  }
  if (!data.explain || !data.explain.trim()) throw new Error(id + ': explain missing');
  if (!Array.isArray(data.mistakes) || !data.mistakes.length) throw new Error(id + ': mistakes missing');
  if (kind === 'test' && (!data.answer || !data.answer.trim())) throw new Error(id + ': answer missing');

  if (kind === 'test') ex.code = data.demo.code;
  const title = ex.h4;
  let head = `<h4>${title}</h4>`;
  if (kind === 'prog' && ex.tags) head += `\n<p class="tags">${ex.tags}</p>`;
  if (kind === 'prog' && ex.ask) head += `\n<p class="ask">${ex.ask}</p>`;
  if (kind === 'test' && ex.ask) head += `\n<p class="qtext">${ex.ask}</p>`;

  const answerId = 'ans-' + id;
  const ph = kind === 'prog'
    ? '// اكتب برنامج C++ الكامل هنا أولًا، ثم افتح الحل النموذجي وقارن.'
    : 'اكتب إجابتك هنا أولًا (الناتج أو الشرط أو الجملة المطلوبة)، ثم افتح الحل النموذجي.';
  const rows = kind === 'prog' ? 7 : 3;
  const dir = kind === 'prog' ? 'ltr' : 'auto';
  const answer = `<label class="anslabel noprint" for="${answerId}">${kind === 'prog' ? 'اكتب حلك هنا أولًا' : 'اكتب إجابتك هنا أولًا'}</label>
<textarea class="answer noprint" id="${answerId}" data-ans="${id}" dir="${dir}" rows="${rows}" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="${escAttr(ph)}"></textarea>
<p class="anshint noprint">ما تكتبه يُحفظ تلقائيًا في هذا المتصفح، ولا يظهر لأحد.</p>`;

  let modelInner;
  if (kind === 'prog') {
    modelInner = `<pre class="code" dir="ltr"><code>${esc(ex.code)}</code></pre>
<p class="explain"><b>الشرح:</b> ${md(data.explain)}</p>
${mistakesBox(data.mistakes)}`;
  } else {
    modelInner = `<p class="model-answer"><b>الإجابة النموذجية:</b> ${md(data.answer)}</p>
<p class="demolabel">الكود التوضيحي الذي أنتج شاشة المثال:</p>
<pre class="code" dir="ltr"><code>${esc(ex.code || data.demo.code)}</code></pre>
<p class="explain"><b>الشرح:</b> ${md(data.explain)}</p>
${mistakesBox(data.mistakes)}`;
  }
  const model = `<details class="model"><summary>${kind === 'prog' ? 'أظهر الحل النموذجي للمقارنة' : 'أظهر الإجابة النموذجية'}</summary><div class="dbody">
${modelInner}
</div></details>`;

  const chk = kind === 'prog'
    ? `<label class="done noprint"><input type="checkbox" class="chk" data-id="${id}"> أنجزته بيدي وشغّلته</label>`
    : '';

  const attrs = ` data-q="1" id="${id}" data-kind="${kind}" data-tags="${escAttr(kind === 'prog' ? unesc(ex.tags).replace(/^الأفكار:\s*/, '') : '')}" data-title="${escAttr(unesc(title))}" data-stdin="${escAttr(ses.stdin)}" data-stdout="${escAttr(ses.stdout)}"`;
  const cls = kind === 'prog' ? 'card prog q' : 'card test q';
  return `<article class="${cls}"${attrs}>
${head}
${reqBox(data.req)}
${termBox(ses)}
${answer}
${model}
${chk}
</article>`;
}

// replace from the end so offsets stay valid
let out = html;
for (const art of pieces.reverse()) {
  const card = renderCard(art);
  out = out.slice(0, art.start) + card + out.slice(art.end);
}
writeFileSync(SITE, out, 'utf8');

// summary
const stats = { prog: 0, test: 0 };
for (const a of pieces) stats[a.kind]++;
console.log('rewrote', pieces.length, 'question cards:', JSON.stringify(stats), 'bytes=', Buffer.byteLength(out, 'utf8'));
