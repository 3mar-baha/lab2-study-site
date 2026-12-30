// Checks that every inline LTR run in generated normal-site pages is isolated.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const ROOT = 'D:/Downloads/lab2-study-site/lab2-study-site/normal-site';
const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const SKIP = new Set(['pre','code','script','style','textarea','title','bdi','svg','math']);
const TOKEN_RE = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\/?[a-zA-Z][^>]*>|[^<]+|</g;
function walk(d, out = []) { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) walk(p, out); else if (p.endsWith('.html')) out.push(p); } return out; }
let totalIslands = 0, totalAttr = 0, totalProblems = 0;
const files = walk(ROOT);
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  const tokens = html.match(TOKEN_RE) || [];
  const stack = []; let skipDepth = 0; const problems = [];
  for (const token of tokens) {
    if (token.startsWith('<!--') || token.startsWith('<!') || token === '<') continue;
    if (token.startsWith('</')) {
      const m = token.match(/^<\/([a-zA-Z][a-zA-Z0-9:-]*)/); if (!m) continue;
      const name = m[1].toLowerCase(); let idx = stack.length - 1;
      while (idx >= 0 && stack[idx].name !== name) idx--;
      if (idx >= 0) { for (let k = stack.length - 1; k >= idx; k--) if (stack[k].skip) skipDepth--; stack.length = idx; }
      continue;
    }
    if (/^<[a-zA-Z]/.test(token)) {
      const m = token.match(/^<([a-zA-Z][a-zA-Z0-9:-]*)/); const name = m ? m[1].toLowerCase() : '';
      const selfClosing = /\/\s*>$/.test(token) || VOID.has(name);
      const ltrDir = /\bdir\s*=\s*(?:"ltr"|'ltr'|ltr(?:\s|>))/i.test(token);
      if (!SKIP.has(name) && !ltrDir) {
        for (const am of token.matchAll(/\b(placeholder|title|aria-label|alt)="([^"]*)"/g)) {
          const clean = am[2].replace(/\u2066[^\u2069]*\u2069/g, '').replace(/[\u2066-\u2069]/g, '');
          if (/[A-Za-z0-9]/.test(clean)) problems.push(`attribute ${am[1]} has unisolated text: ${clean.slice(0, 80)}`);
        }
      }
      if (!selfClosing) { const skip = SKIP.has(name) || ltrDir; stack.push({ name, skip }); if (skip) skipDepth++; }
      continue;
    }
    const visible = token.replace(/&[a-zA-Z0-9#]+;/g, '').replace(/(?<=[\u0600-\u06FF])[0-9]+(?:[–\-][0-9]+)*[:;,.!?]*/g, '');
    if (skipDepth === 0 && /[A-Za-z0-9]/.test(visible)) {
      problems.push(`text outside isolation: ${token.replace(/\s+/g, ' ').slice(0, 120)}`);
    }
  }
  totalIslands += (html.match(/<bdi dir="ltr" class="ltr-run(?: ltr-short)?">/g) || []).length;
  totalAttr += (html.match(/\u2066/g) || []).length;
  if (problems.length) { totalProblems += problems.length; console.log('FAIL', rel, problems.slice(0, 3)); }
}
console.log(`checked ${files.length} HTML files; inline islands=${totalIslands}; attribute isolates=${totalAttr}; unisolated=${totalProblems}`);
if (totalProblems) process.exit(1);
