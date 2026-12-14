// Compiles every model solution (38 program questions + 36 test demos), runs it
// under a real pty with the authored interactive session, and records the
// console transcript. Verifies that the program's own output (without the typed
// lines) equals the documented stdout for program questions.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import progData from './data/prog.mjs';
import testsData from './data/tests.mjs';

import { fileURLToPath } from 'node:url';
const ROOT = fileURLToPath(new URL('.', import.meta.url));
const base = JSON.parse(readFileSync(join(ROOT, 'questions-base.json'), 'utf8'));
const byId = Object.fromEntries(base.map((q) => [q.id, q]));

const work = join(ROOT, 'work');
rmSync(work, { recursive: true, force: true });
mkdirSync(join(work, 'bin'), { recursive: true });

const norm = (s) => s.replace(/\r\r\n/g, '\n').replace(/\r\n/g, '\n');
const isNoInput = (s) => s === null || /^\s*\(لا إدخال\)\s*$/.test(s);

const jobs = [];
const meta = {};
for (const it of base) {
  const id = it.id;
  let code, stdin, expected = null, session;
  if (it.kind === 'prog') {
    const d = progData[id];
    if (!d) throw new Error('no authored data for ' + id);
    code = it.code;
    stdin = isNoInput(it.stdin) ? '' : it.stdin;
    expected = it.out;
    session = d.session || [];
    // the typed lines must carry the same tokens as the verification stdin
    const tok = (s) => s.trim().split(/\s+/).filter(Boolean).join(' ');
    if (tok(session.join(' ')) !== tok(stdin.replace(/\\n/g, '\n'))) {
      throw new Error(`session tokens differ from stdin for ${id}: "${session.join(' ')}" vs "${stdin}"`);
    }
  } else {
    const d = testsData[id];
    if (!d) throw new Error('no authored data for ' + id);
    code = d.demo.code;
    stdin = d.demo.stdin || '';
    session = d.demo.session || (stdin ? stdin.split('\n') : []);
  }
  const src = join(work, id + '.cpp');
  const exe = join(work, 'bin', id + '.exe');
  writeFileSync(src, code, 'utf8');
  execFileSync('g++', ['-std=c++17', '-o', exe, src], { stdio: ['ignore', 'pipe', 'pipe'] });
  meta[id] = { kind: it.kind, stdin, expected, session };
  jobs.push({ id, exe: exe.replace(/\\/g, '/').replace(/^D:/, '/mnt/d'), lines: session });
}

writeFileSync(join(ROOT, 'jobs.json'), JSON.stringify(jobs, null, 1), 'utf8');
const wslPath = (p) => p.replace(/\\/g, '/').replace(/^([A-Za-z]):/, (m, d) => '/mnt/' + d.toLowerCase());
const args = ['-e', 'bash', '-lc', `python3 ${wslPath(join(ROOT, 'pty-run.py'))} ${wslPath(join(ROOT, 'jobs.json'))} ${wslPath(join(ROOT, 'results.json'))}`];
execFileSync('wsl', args, { stdio: ['ignore', 'inherit', 'inherit'], timeout: 600000 });
const results = JSON.parse(readFileSync(join(ROOT, 'results.json'), 'utf8'));

const sessions = {};
const problems = [];
for (const r of results) {
  const m = meta[r.id];
  if (!m) { problems.push(r.id + ': unknown'); continue; }
  if (!r.ok) problems.push(`${r.id}: ${r.note || 'exit ' + r.exit}`);
  const outText = norm(r.segments.filter((s) => s.t === 'out').map((s) => s.text).join(''));
  const trim = (x) => x.split('\n').map((l) => l.replace(/[ \t]+$/, '')).join('\n').replace(/\n+$/, '');
  if (m.kind === 'prog' && trim(outText) !== trim(m.expected)) {
    problems.push(`${r.id}: console output differs visibly from documented stdout\n  doc=${JSON.stringify(m.expected)}\n  got=${JSON.stringify(outText)}`);
  }
  // The console capture is the exact program stdout (pty echo is off): document it byte for byte.
  sessions[r.id] = { stdin: m.stdin, stdout: outText.replace(/\n$/, ''), segments: r.segments.map((s) => ({ t: s.t, text: norm(s.text) })) };
}
// keep segment list tidy: merge adjacent outs, drop empty outs
for (const id of Object.keys(sessions)) {
  const segs = [];
  for (const s of sessions[id].segments) {
    if (s.t === 'out' && s.text === '') continue;
    if (s.t === 'out' && segs.length && segs[segs.length - 1].t === 'out') segs[segs.length - 1].text += s.text;
    else segs.push({ t: s.t, text: s.text });
  }
  sessions[id].segments = segs;
}
writeFileSync(join(ROOT, 'data', 'sessions.json'), JSON.stringify(sessions, null, 1), 'utf8');
console.log('captured', Object.keys(sessions).length, 'sessions; problems:', problems.length);
for (const p of problems) console.log(' ! ' + p);
