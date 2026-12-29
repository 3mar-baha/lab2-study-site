import { ideas, papers } from './content.mjs';
import { writeFileSync, mkdirSync, rmSync, readFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { join } from 'node:path';
const work = 'D:/Downloads/lab2-blood-rebuild/authoring/work';
rmSync(work, { recursive: true, force: true }); mkdirSync(work, { recursive: true });
const results = [];
let ok = 0, total = 0;
for (const idea of ideas) {
  for (const key of ['p1', 'p2', 'p3']) {
    const q = idea[key]; if (!q) continue; total++;
    const base = `${idea.id}-${key}`;
    const src = join(work, base + '.cpp'), exe = join(work, base + '.exe');
    writeFileSync(src, q.code, 'utf8');
    const c = spawnSync('g++', ['-std=c++17', '-O2', '-o', exe, src], { encoding: 'utf8' });
    if (c.status !== 0) { results.push({ id: base, status: 'COMPILE_FAIL', detail: c.stderr }); console.log('FAIL', base, c.stderr.slice(0, 400)); continue; }
    const r = spawnSync(exe, [], { input: q.stdin.replace(/\n/g, '\r\n') + '\r\n', encoding: 'utf8', timeout: 5000 });
    if (r.status !== 0) { results.push({ id: base, status: 'RUNTIME_FAIL', detail: r.stderr }); console.log('RUNFAIL', base, r.stderr.slice(0, 300)); continue; }
    q.stdout = r.stdout.replace(/\r\n/g, '\n');
    results.push({ id: base, status: 'PASS', stdout: q.stdout });
    ok++;
    console.log('OK', base, JSON.stringify(q.stdout.slice(0, 90)));
  }
}
writeFileSync('D:/Downloads/lab2-blood-rebuild/authoring/solutions-report.json', JSON.stringify({ compiled: total, passed: ok, results }, null, 2));
// write resolved content as JSON for the Blood generator
const resolved = ideas.map(i => ({ ...i, p1: { ...i.p1, stdout: i.p1.stdout }, p2: { ...i.p2, stdout: i.p2.stdout }, p3: { ...i.p3, stdout: i.p3.stdout } }));
writeFileSync('D:/Downloads/lab2-blood-rebuild/authoring/resolved.json', JSON.stringify({ ideas: resolved, papers }, null, 1));
console.log(`RESULT ${ok}/${total} compiled+ran`);
if (ok !== total) process.exit(1);
