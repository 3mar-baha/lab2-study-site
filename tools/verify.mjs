// Extracts every C++ program from index.html, compiles it with g++, runs it with
// the documented stdin, and compares stdout to the documented output.
// Usage: node verify.mjs [path-to-index.html] [--verbose]
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';

import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('.', import.meta.url));
const htmlPath = process.argv[2] && !process.argv[2].startsWith('--')
  ? process.argv[2] : join(here, '..', 'index.html');
const verbose = process.argv.includes('--verbose');
const html = readFileSync(htmlPath, 'utf8');

const unesc = (s) => s
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&#10;/g, '\n').replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&');

// Split into page sections first so each program knows its page id.
const pages = [];
const secRe = /<section class="page" id="([^"]+)"/g;
let m;
while ((m = secRe.exec(html))) pages.push({ id: m[1], start: m.index });
pages.forEach((p, i) => { p.end = i + 1 < pages.length ? pages[i + 1].start : html.length; });
const pageOf = (idx) => (pages.find((p) => idx >= p.start && idx < p.end) || { id: '?' }).id;

const items = [];
const artRe = /<article class="card ([^"]*)"([^>]*)>/g;
while ((m = artRe.exec(html))) {
  const cls = m[1];
  if (!/\b(prog|worked|test)\b/.test(cls)) continue;
  const blockStart = m.index;
  const blockEnd = html.indexOf('</article>', blockStart);
  const block = html.slice(blockStart, blockEnd < 0 ? html.length : blockEnd);
  const h4 = (block.match(/<h4>([\s\S]*?)<\/h4>/) || [, ''])[1].replace(/<[^>]+>/g, '').trim();
  const tagsAttr = (m[2].match(/data-tags="([^"]*)"/) || [, ''])[1];
  const codeRaw = (block.match(/<pre class="code"[^>]*><code>([\s\S]*?)<\/code><\/pre>/) || [, ''])[1];
  const code = unesc(codeRaw);
  // documented stdin: <b>الإدخال التجريبي:</b> <code dir="ltr">...</code>
  let stdin, out;
  const dsAttr = m[2].match(/data-stdin="([^"]*)"/);
  const doAttr = m[2].match(/data-stdout="([^"]*)"/);
  if (doAttr) {
    // unified question card: stdin/stdout live in attributes
    stdin = dsAttr ? unesc(dsAttr[1]) : '';
    out = unesc(doAttr[1]);
  } else {
    const inMatch = block.match(/الإدخال التجريبي:<\/b>\s*<code[^>]*>([\s\S]*?)<\/code>/);
    stdin = inMatch ? unesc(inMatch[1]) : null;
    const outRaw = (block.match(/<pre class="out"[^>]*>([\s\S]*?)<\/pre>/) || [, ''])[1];
    out = unesc(outRaw);
  }
  items.push({
    page: pageOf(blockStart), kind: cls.trim(), title: h4, tags: tagsAttr,
    code, stdin, out, file: null,
    varies: /\bdata-varies="1"/.test(m[2]),
  });
}

// ---- classify ----
const isNoInput = (s) => s === null || s === '' || /^\s*\(لا إدخال\)\s*$/.test(s);
const usesRand = (c) => /\brand\s*\(/.test(c);

const work = join(tmpdir(), 'lab2-audit-' + process.pid);
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });

const norm = (s) => s.replace(/\r\n/g, '\n');
const stripTrail = (s) => norm(s).split('\n').map((l) => l.replace(/[ \t]+$/, '')).join('\n').replace(/\n+$/, '');

const results = [];
let idx = 0;
for (const it of items) {
  idx++;
  const id = String(idx).padStart(2, '0');
  const src = join(work, `p${id}.cpp`);
  const exe = join(work, `p${id}.exe`);
  writeFileSync(src, it.code, 'utf8');
  const r = { n: idx, page: it.page, kind: it.kind, title: it.title, status: 'UNKNOWN', detail: '' };
  if (!it.code.trim()) { r.status = 'NO_CODE'; results.push(r); continue; }
  try {
    execFileSync('g++', ['-std=c++17', '-Wall', '-o', exe, src], { stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (e) {
    r.status = 'COMPILE_FAIL';
    r.detail = norm(e.stderr?.toString() || e.message).split('\n').filter(Boolean).slice(0, 12).join('\n');
    results.push(r); continue;
  }
  if (it.out === '') { r.status = 'NO_EXPECTED_OUTPUT'; results.push(r); continue; }
  const input = isNoInput(it.stdin) ? '' : it.stdin.replace(/\\n$/, '') + '\n';
  let stdout = '';
  try {
    stdout = execFileSync(exe, [], { input, timeout: 8000, stdio: ['pipe', 'pipe', 'pipe'] }).toString();
  } catch (e) {
    if (String(e.message).includes('ETIMEDOUT') || e.signal === 'SIGTERM') { r.status = 'TIMEOUT'; results.push(r); continue; }
    r.status = 'RUNTIME_FAIL';
    r.detail = norm(String(e.stderr || e.message)).slice(0, 500);
    results.push(r); continue;
  }
  const got = norm(stdout);
  const want = norm(it.out);
  const eat1 = (s) => s.replace(/\n$/, '');
  if (eat1(got) === eat1(want)) { r.status = 'PASS'; results.push(r); continue; }
  if (stripTrail(got) === stripTrail(want)) {
    r.status = 'PASS_TRAILING_WS';
    r.detail = 'identical except trailing whitespace';
    results.push(r); continue;
  }
  if (usesRand(it.code) || it.varies) {
    // rand()/time() output is implementation-defined: compare shape only.
    r.status = 'IMPL_DEPENDENT';
    r.detail = `documented=${JSON.stringify(want)} actual=${JSON.stringify(got)}`;
    results.push(r);
    continue;
  }
  r.status = 'MISMATCH';
  r.detail = `documented=${JSON.stringify(want)}\nactual    =${JSON.stringify(got)}`;
  results.push(r);
}

const counts = {};
for (const r of results) counts[r.status] = (counts[r.status] || 0) + 1;
const bad = results.filter((r) => !['PASS', 'PASS_TRAILING_WS'].includes(r.status));

console.log(`programs extracted: ${results.length}`);
console.log('status counts:', JSON.stringify(counts));
for (const r of bad) {
  console.log(`\n[${r.status}] #${r.n} ${r.page} ${r.kind} :: ${r.title}`);
  if (r.detail) console.log('  ' + r.detail.split('\n').join('\n  '));
}
if (verbose || bad.length) {
  writeFileSync(join(here, 'verify-report.json'), JSON.stringify({ htmlPath, results }, null, 2), 'utf8');
  console.log('\nreport: tools/verify-report.json');
}
const pass = counts.PASS || 0, ws = counts.PASS_TRAILING_WS || 0;
console.log(`\nRESULT: ${pass}/${results.length} exact, ${pass + ws}/${results.length} exact-or-trailing-ws, ${bad.length} need attention`);
process.exit(0);
