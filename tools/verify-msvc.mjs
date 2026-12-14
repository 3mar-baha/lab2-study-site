// Same audit as verify.mjs, but with MSVC (cl.exe) — the compiler the student
// actually uses in Visual Studio 2022. Compiles every program, runs it with the
// documented stdin, and compares stdout with the documented output.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('.', import.meta.url));
const SITE = join(here, '..', 'index.html');
const VSDEVCMD = 'C:/Program Files/Microsoft Visual Studio/18/Community/Common7/Tools/VsDevCmd.bat';
const html = readFileSync(SITE, 'utf8');
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&#10;/g, '\n').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

const pages = [];
const secRe = /<section class="page" id="([^"]+)"/g;
let m;
while ((m = secRe.exec(html))) pages.push({ id: m[1], start: m.index });
pages.forEach((p, i) => { p.end = i + 1 < pages.length ? pages[i + 1].start : html.length; });
const pageOf = (i) => (pages.find((p) => i >= p.start && i < p.end) || { id: '?' }).id;

const items = [];
const artRe = /<article class="card ([^"]*)"([^>]*)>/g;
while ((m = artRe.exec(html))) {
  if (!/\b(prog|worked|test)\b/.test(m[1])) continue;
  const s = m.index, e = html.indexOf('</article>', s);
  const block = html.slice(s, e < 0 ? html.length : e);
  const h4 = (block.match(/<h4>([\s\S]*?)<\/h4>/) || [, ''])[1].replace(/<[^>]+>/g, '').trim();
  const code = unesc((block.match(/<pre class="code"[^>]*><code>([\s\S]*?)<\/code><\/pre>/) || [, ''])[1]);
  let stdin, out;
  const dsAttr = m[2].match(/data-stdin="([^"]*)"/);
  const doAttr = m[2].match(/data-stdout="([^"]*)"/);
  if (doAttr) {
    stdin = dsAttr ? unesc(dsAttr[1]) : '';
    out = unesc(doAttr[1]);
  } else {
    const inMatch = block.match(/الإدخال التجريبي:<\/b>\s*<code[^>]*>([\s\S]*?)<\/code>/);
    stdin = inMatch ? unesc(inMatch[1]) : null;
    out = unesc((block.match(/<pre class="out"[^>]*>([\s\S]*?)<\/pre>/) || [, ''])[1]);
  }
  items.push({ page: pageOf(s), title: h4, code, stdin, out, varies: /data-varies="1"/.test(m[2]) });
}

const work = join(tmpdir(), 'lab2-msvc-' + process.pid);
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });

items.forEach((it, i) => {
  const id = String(i + 1).padStart(2, '0');
  writeFileSync(join(work, `p${id}.cpp`), it.code, 'utf8');
  const isNoInput = it.stdin === null || it.stdin === '' || /^\s*\(لا إدخال\)\s*$/.test(it.stdin);
  writeFileSync(join(work, `p${id}.in`), isNoInput ? '' : it.stdin.replace(/\\n$/, '') + '\r\n', 'utf8');
});

const bat = `@echo off
call "${VSDEVCMD.replace(/\//g, '\\')}" -arch=x64 -no_logo >nul 2>&1
cd /d "${work.replace(/\//g, '\\')}"
for %%f in (p*.cpp) do (
  cl /nologo /std:c++17 /EHsc /W3 "%%f" /Fe:"%%~nf.exe" /Fo:"%%~nf.obj" > "%%~nf.cerr" 2>&1
  if errorlevel 1 (
    echo FAIL>"%%~nf.status"
  ) else (
    "%%~nf.exe" < "%%~nf.in" > "%%~nf.out" 2>"%%~nf.err"
    echo OK>"%%~nf.status"
  )
)
`;
writeFileSync(join(work, 'run.bat'), bat, 'utf8');
execFileSync('cmd', ['/c', join(work, 'run.bat')], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 600000 });

const norm = (s) => s.replace(/\r\n/g, '\n');
const eat1 = (s) => s.replace(/\n$/, '');
const stripTrail = (s) => norm(s).split('\n').map((l) => l.replace(/[ \t]+$/, '')).join('\n').replace(/\n+$/, '');
const results = [];
items.forEach((it, i) => {
  const id = String(i + 1).padStart(2, '0');
  const r = { n: i + 1, page: it.page, title: it.title, status: 'UNKNOWN', detail: '' };
  let status = '';
  try { status = readFileSync(join(work, `p${id}.status`), 'utf8').trim(); } catch (e) {}
  if (status !== 'OK') {
    r.status = 'COMPILE_FAIL';
    r.detail = norm(readFileSync(join(work, `p${id}.cerr`), 'utf8')).split('\n').filter((l) => /error|warning C/.test(l)).slice(0, 8).join('\n');
    results.push(r); return;
  }
  const got = norm(readFileSync(join(work, `p${id}.out`), 'utf8'));
  const want = norm(it.out);
  if (eat1(got) === eat1(want)) { r.status = 'PASS'; results.push(r); return; }
  if (stripTrail(got) === stripTrail(want)) { r.status = 'PASS_TRAILING_WS'; r.detail = 'trailing whitespace only'; results.push(r); return; }
  if (/\brand\s*\(/.test(it.code) || it.varies) { r.status = 'IMPL_DEPENDENT'; r.detail = `doc=${JSON.stringify(want)}\nmsvc=${JSON.stringify(got)}`; results.push(r); return; }
  r.status = 'MISMATCH';
  r.detail = `doc =${JSON.stringify(want)}\nmsvc=${JSON.stringify(got)}`;
  results.push(r);
});

const counts = {};
for (const r of results) counts[r.status] = (counts[r.status] || 0) + 1;
console.log('compiler: MSVC (cl.exe) via VsDevCmd, /std:c++17');
console.log('programs: ' + results.length, JSON.stringify(counts));
for (const r of results.filter((x) => !['PASS', 'PASS_TRAILING_WS'].includes(x.status))) {
  console.log(`\n[${r.status}] #${r.n} ${r.page} :: ${r.title}`);
  if (r.detail) console.log('  ' + r.detail.split('\n').join('\n  '));
}
writeFileSync(join(here, 'verify-msvc-report.json'), JSON.stringify({ results }, null, 2), 'utf8');
const ok = (counts.PASS || 0) + (counts.PASS_TRAILING_WS || 0);
console.log(`\nMSVC RESULT: ${counts.PASS || 0}/${results.length} exact, ${ok}/${results.length} verified, ${results.length - ok} differ`);
