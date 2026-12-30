// Verifies the student-facing cleanup in the generated normal site.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
const ROOT = 'D:/Downloads/lab2-study-site/lab2-study-site/normal-site';
function walk(d, out = []) { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) walk(p, out); else if (p.endsWith('.html')) out.push(p); } return out; }
const files = walk(ROOT);
const problems = [];
let pagesWithSearch = 0, pagesWithMotion = 0, pagesWithVisits = 0, pagesWithAuthor = 0, pagesWithRouteAnchors = 0, catalogItems = 0, codeBlocks = 0, highlightedBlocks = 0, tokenSpans = 0, oldFooter = 0, inventoryLinks = 0, scopeText = 0, oldFinder = 0, arabicDigits = 0;
const checks = [
  ['no inventory page', !existsSync(join(ROOT, 'inventory'))],
  ['72 HTML pages', files.length === 72],
];
if (!checks[0][1]) problems.push('inventory directory still exists');
if (!checks[1][1]) problems.push(`expected 72 HTML pages, got ${files.length}`);
for (const f of files) {
  const rel = relative(ROOT, f).replace(/\\/g, '/');
  const h = readFileSync(f, 'utf8');
  if (h.includes('class="site-search"')) pagesWithSearch++;
  if (h.includes('motion.css')) pagesWithMotion++;
  if (h.includes('data-visits')) pagesWithVisits++;
  if (h.includes('عمر بهاء')) pagesWithAuthor++;
  if (/class="route-step done" href="#[^"]+-p1"/.test(h) && /class="route-step" href="#[^"]+-p2"/.test(h)) pagesWithRouteAnchors++;
  if (/[\u0660-\u0669\u06F0-\u06F9]/.test(h)) arabicDigits++;
  const cat = h.match(/<ul class="search-catalog" hidden>([\s\S]*?)<\/ul>/);
  if (cat) catalogItems += (cat[1].match(/<li>/g) || []).length;
  if (!h.includes('class="site-search-panel" id="site-search-results" hidden')) problems.push(`${rel}: search results panel is not hidden by default`);
  if (!h.includes('<ul class="search-results"></ul>')) problems.push(`${rel}: search results list is not empty by default`);
  if (h.includes('أُعيد بناؤه بـ') || h.includes('المنهجية والفجوات')) { oldFooter++; problems.push(`${rel}: internal build/audit footer remains`); }
  if (h.includes('href=') && /href="[^"]*inventory\/?"/.test(h)) { inventoryLinks++; problems.push(`${rel}: inventory link remains`); }
  if (h.includes('ما في هذا الدفتر وما ليس فيه')) { scopeText++; problems.push(`${rel}: home scope section remains`); }
  if (h.includes('class="finder"')) { oldFinder++; problems.push(`${rel}: old finder block remains`); }
  const blocks = [...h.matchAll(/<pre class="code" dir="ltr"><code>([\s\S]*?)<\/code><\/pre>/g)];
  codeBlocks += blocks.length;
  for (const m of blocks) {
    if (/<span class="tok-[a-z]+">/.test(m[1])) highlightedBlocks++; else problems.push(`${rel}: unhighlighted code block`);
    tokenSpans += (m[1].match(/<span class="tok-[a-z]+">/g) || []).length;
  }
}
if (pagesWithSearch !== files.length) problems.push(`search UI present on ${pagesWithSearch}/${files.length} pages`);
if (pagesWithMotion !== files.length) problems.push(`motion CSS linked on ${pagesWithMotion}/${files.length} pages`);
if (pagesWithVisits !== files.length) problems.push(`visitor badge present on ${pagesWithVisits}/${files.length} pages`);
if (pagesWithAuthor !== files.length) problems.push(`author name present on ${pagesWithAuthor}/${files.length} pages`);
if (pagesWithRouteAnchors !== 70) problems.push(`in-page route links present on ${pagesWithRouteAnchors}/70 idea pages`);
if (!existsSync(join(ROOT, 'motion.css'))) problems.push('motion.css missing from output');
if (arabicDigits) problems.push(`Arabic-Indic/Persian digits remain on ${arabicDigits} pages`);
if (catalogItems !== files.length * 70) problems.push(`catalog items ${catalogItems}, expected ${files.length * 70}`);
if (codeBlocks !== 210) problems.push(`code blocks ${codeBlocks}, expected 210`);
if (highlightedBlocks !== 210) problems.push(`highlighted blocks ${highlightedBlocks}/210`);
if (oldFooter || inventoryLinks || scopeText || oldFinder) problems.push('internal/audit UI remnants found');
const js = readFileSync(join(ROOT, 'app.js'), 'utf8');
if (!js.includes('site-search-panel') || !js.includes('searchCatalog')) problems.push('app.js missing new global search');
if (js.includes("var ok = raw === '' ||")) problems.push('app.js still shows all old finder results for empty query');
const css = readFileSync(join(ROOT, 'app.css'), 'utf8');
const motion = readFileSync(join(ROOT, 'motion.css'), 'utf8');
const hooks = {
  routeAnchors: pagesWithRouteAnchors === 70,
  detailsMotion: js.includes("body.className = 'details-body'") && js.includes('__lab2Open'),
  backToTop: js.includes("toTop.className = 'to-top'") && js.includes("footTop.className = 'foot-top'") && js.includes('goTop') && css.includes('.foot-top{'),
  keyboardSearch: js.includes('aria-keyshortcuts'),
  railFix: css.includes('--masthead-h') && js.includes('railActive'),
  mobilePlan: css.includes('.plan td small{display:none}'),
  oldCssRuleGone: !motion.includes('details[open] > :not(summary)'),
  uxSelection: css.includes('::selection{background:#791f2b') && css.includes('#efc574'),
  uxTypography: css.includes('letter-spacing:normal') && css.includes('text-wrap:pretty'),
  uxScrollbars: css.includes('scrollbar-color:#b6a78e') && css.includes('::-webkit-scrollbar'),
  uxTouch: css.includes('touch-action:manipulation') && css.includes('min-height:40px'),
  uxSearchExtras: js.includes("className = 'site-search-clear'") && js.includes("className = 'search-slash'") && js.includes('enterkeyhint') && js.includes('ArrowDown'),
  uxDraft: js.includes('جارٍ حفظ المسودة') && js.includes('is-confirming'),
  uxTracker: js.includes('أنجزت '),
  uxTimer: js.includes('paintTimerButtons') && js.includes('متابعة'),
  uxKeyboard: js.includes('Control+Enter') && js.includes("pre.setAttribute('role', 'region')") && js.includes('tabIndex = 0'),
  uxLive: js.includes('copyLive') && js.includes('sr-only'),
  uxCurrent: js.includes("aria-current', 'page'"),
  uxTopFocus: js.includes('preventScroll') && js.includes('var brand ='),
  uxTableRows: css.includes('tr:focus-within td'),
  uxMargins: css.includes('scroll-margin-top:22px'),
};
for (const [name, ok] of Object.entries(hooks)) if (!ok) problems.push(`missing or stale UI hook: ${name}`);
const summary = { htmlFiles: files.length, pagesWithSearch, pagesWithMotion, pagesWithVisits, pagesWithAuthor, pagesWithRouteAnchors, catalogItems, codeBlocks, highlightedBlocks, tokenSpans, arabicDigits, oldFooter, inventoryLinks, scopeText, oldFinder, hooks, problems: problems.length };
console.log(JSON.stringify(summary, null, 2));
if (problems.length) { console.log(problems.slice(0, 12).join('\n')); process.exit(1); }
