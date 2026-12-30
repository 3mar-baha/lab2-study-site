// Copies the Blood-built static HTML into a plain site (no wasm, no runtime JS),
// rewrites root-relative links to relative paths and adds app.css/app.js.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, statSync, copyFileSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { isolateHtml, bidiStats } from './bidi-isolate.mjs';
import { highlightCppHtml } from './highlight-cpp.mjs';
import { normalizeDigitsHtml } from './normalize-digits.mjs';
const SRC = 'D:/Downloads/lab2-blood-rebuild/refs/blood-web/target/lab2-dist';
const OUT = 'D:/Downloads/lab2-study-site/lab2-study-site/normal-site';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, files); else files.push(p);
  }
  return files;
}
const files = walk(SRC);
let totalIslands = 0, totalAttr = 0, totalCodeBlocks = 0, totalTokens = 0;
for (const file of files) {
  const rel = relative(SRC, file).replace(/\\/g, '/');
  if (rel.startsWith('assets/')) continue; // wasm + blood runtime not needed
  if (rel === 'build-manifest.json' || rel === '_headers') continue;
  let target = join(OUT, rel);
  mkdirSync(dirname(target), { recursive: true });
  if (!rel.endsWith('.html')) { copyFileSync(file, target); continue; }
  const depth = rel.split('/').length - 1;
  const prefix = depth === 0 ? '' : '../'.repeat(depth);
  let html = readFileSync(file, 'utf8');
  // remove all script tags (Blood runtime + inline queued boot scripts)
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  // relative-ize root-relative href/src and inline CSS url(/...)
  html = html.replace(/(href|src)="\/(?!\/)/g, `$1="${prefix}`);
  html = html.replace(/url\(\/(?!\/)/g, `url(${prefix}`);
  // drop Blood island runtime markers (harmless but not needed)
  html = html.replace(/\sdata-bw-[a-z-]+(?:="[^"]*")?/g, '');
  // Colour every C++ solution block at build time; copy buttons still read plain textContent.
  html = highlightCppHtml(html);
  totalCodeBlocks += (html.match(/class="codeblock"/g) || []).length;
  totalTokens += (html.match(/<span class="tok-/g) || []).length;
  // Blood CSS URL
  html = html.replace(/href="assets\/book\.[a-f0-9]+\.css"/g, `href="${prefix}assets/site.css"`);
  // Isolate inline English, code, numbers and formulas inside Arabic prose.
  html = normalizeDigitsHtml(html);
  html = isolateHtml(html);
  const bs = bidiStats(html);
  totalIslands += bs.islands;
  totalAttr += bs.attributeIsolates;
  // add our script + style block before </head>
  html = html.replace('</head>', `<link rel="stylesheet" href="${prefix}app.css">\n<link rel="stylesheet" href="${prefix}motion.css">\n<script defer src="${prefix}app.js"></script>\n</head>`);
  writeFileSync(target, html, 'utf8');
  console.log(rel, prefix || './');
}
// rename copied book css to stable site.css and copy source
const cssFiles = readdirSync(join(SRC, 'assets')).filter(f => f.startsWith('book.') && f.endsWith('.css'));
if (!cssFiles.length) throw new Error('no book css');
mkdirSync(join(OUT, 'assets'), { recursive: true });
copyFileSync(join(SRC, 'assets', cssFiles[0]), join(OUT, 'assets', 'site.css'));
copyFileSync(join(SRC, 'assets', cssFiles[0]), join(OUT, 'assets', cssFiles[0]));
console.log('css', cssFiles[0], '-> assets/site.css');
for (const f of ['app.js', 'app.css', 'motion.css']) copyFileSync('D:/Downloads/lab2-study-site/lab2-study-site/blood-site/normal-assets/' + f, join(OUT, f));
console.log('app.js, app.css and motion.css copied');
console.log(`bidi isolation: ${totalIslands} inline islands, ${totalAttr} attribute isolates across ${files.filter(f => f.endsWith('.html')).length} HTML files`);
console.log(`C++ highlighting: ${totalCodeBlocks} code blocks, ${totalTokens} token spans`);
