import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const ROOT = 'D:/Downloads/lab2-blood-rebuild';
const WEB = join(ROOT, 'refs/blood-web');
const SITE = join(WEB, 'examples/lab2-site');
mkdirSync(SITE, { recursive: true });
const { ideas, papers } = JSON.parse(readFileSync(join(ROOT, 'authoring/resolved.json'), 'utf8'));
const displayTitles = JSON.parse(readFileSync(join(ROOT, 'authoring/content-titles.json'), 'utf8'));
for (const idea of ideas) {
  if (!displayTitles[idea.id]) throw new Error(`missing display title for ${idea.id}`);
  idea.title = displayTitles[idea.id];
}

const h = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const bstr = (s) => JSON.stringify(String(s)).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
function md(s) {
  const parts = String(s).split('`');
  return parts.map((p, i) => i % 2 === 1 ? `<code dir="ltr">${h(p)}</code>` : h(p)).join('');
}
const idx = ideas.findIndex((x) => x.id === 'types-sum');
const NAV = [
  ['/', 'الفهرس وطريقة الدراسة'],
  ['/final/', 'الامتحان الشامل — النمط ٣'],
];
const SEARCH_CATALOG = ideas.map((it) => {
  const hay = [it.title, it.lab, it.difficulty, it.summary, it.p1.source, it.p1.title, it.p2.title, it.p3.title].join(' ');
  return `<li><a href="/ideas/${it.id}/" data-search="${h(hay)}"><span class="search-title">${h(it.title)}</span><small>${h(it.lab)}</small></a></li>`;
}).join('');
const SEARCH_UI = `<div class="site-search" role="search"><input class="site-search-input" id="site-search-input" type="search" placeholder="ابحث عن فكرة أو لاب أو مفهوم…" aria-label="ابحث في الأفكار" autocomplete="off" aria-controls="site-search-results" aria-expanded="false"><div class="site-search-panel" id="site-search-results" hidden><p class="search-status" role="status" aria-live="polite"></p><ul class="search-results"></ul><p class="search-empty" hidden>لا توجد نتائج مطابقة.</p></div><ul class="search-catalog" hidden>${SEARCH_CATALOG}</ul></div>`;
const VISITS_ICON = `<span class="visits-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.8" fill="currentColor"/></svg></span>`;
const visitsWidget = (extra = '') => `<div class="visits${extra ? ' ' + extra : ''}" role="group" aria-label="عدد زوار الموقع" title="عدد زوار الموقع">${VISITS_ICON}<span class="visits-copy"><span class="visits-label">زوار الموقع</span><b data-visits>163</b></span></div>`;

function shell(active, inner, isHome = false) {
  const nav = ideas.map((it, i) => `<a class="nav-idea${active === 'idea:' + it.id ? ' active' : ''}" href="/ideas/${it.id}/"><span class="nav-num">${it.num}</span><span>${h(it.title)}</span></a>`).join('');
  const top = NAV.map(([u, t]) => `<a class="nav-main${active === 'page:' + u ? ' active' : ''}" href="${u}">${h(t)}</a>`).join('');
  return `<div class="book" dir="rtl" lang="ar">
<a class="skip" href="#content">تخطَّ إلى المحتوى</a>
<header class="masthead"><a class="brand" href="/"><span class="brand-mark" aria-hidden="true">٢</span><span><b>مختبر حاسوب (٢)</b><small>دفتر الأنماط الثلاثة · C++</small></span></a>${SEARCH_UI}<span class="mast-meta">الامتحان النهائي: الخميس ٧ يناير ٢٠٢٧</span></header>
<div class="layout">
<nav class="rail" aria-label="فهرس الدفتر">
  <p class="rail-head">أوراق الدفتر</p>
  ${top}
  <p class="rail-head">أفكار الدراسة</p>
  ${nav}
  <p class="rail-foot">ابدأ بالنمط ١ ثم ٢ لكل فكرة، ثم الامتحان الشامل ٣.</p>
</nav>
<main id="content" class="content">${inner}</main>
</div>
<footer class="foot"><span class="foot-author"><span class="foot-seal" aria-hidden="true">ع</span><span>مختبر حاسوب (٢) · إعداد: عمر بهاء · نسخة ٢٠٢٦/٢٠٢٧</span></span>${visitsWidget()}</footer>
</div>`;
}

function req(q) {
  const grp = (label, cls, items) => `<div class="req-row"><dt>${label}</dt><dd><ul>${items.map((x) => `<li>${md(x)}</li>`).join('')}</ul></dd></div>`;
  return `<section class="req" aria-label="المتطلبات"><h4>المتطلبات</h4><dl>${grp('المدخلات', 'in', q.inputs)}${grp('المخرجات وصيغتها الدقيقة', 'out', q.outputs)}${grp('القيود', 'rules', q.constraints)}${grp('المكتبات المسموحة', 'libs', q.libs)}</dl></section>`;
}
function consoleBox(q) {
  const inputs = q.stdin ? q.stdin.split('\n').map((l) => `<span class="term-in">❯ ${h(l)}</span>`).join('\n') : `<span class="term-in dim">— لا إدخال —</span>`;
  return `<div class="term" role="group" aria-label="شاشة مخرجات Console"><div class="term-bar"><span>Console</span><span><i class="dot in"></i>ما كتبه المستخدم <i class="dot out"></i>ما طبعه البرنامج</span></div><pre class="term-body" dir="ltr">${inputs}\n<span class="term-out">${h(q.stdout.replace(/\n$/, ''))}</span></pre></div>`;
}
function rawList(cls, items) { return `<div class="${cls}"><ul>${items.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div>`; }

// this returns a sequence of Blood statements (calls to raw/code_block)
function emitQuestion(idea, key, q, opts = {}) {
  const lines = [];
  const R = (html) => lines.push(`    raw(mut v, ${bstr(html)})`);
  const P = opts.pattern;
  R(`<article class="question pattern-${P}" id="${idea.id}-${key}">`);
  R(`<header class="q-head"><div class="pattern-mark"><span class="pnum">${P === 1 ? '١' : P === 2 ? '٢' : '٣'}</span><span class="plabel">${P === 1 ? 'النمط الأول · دراسة' : P === 2 ? 'النمط الثاني · حلّ مشابه' : 'النمط الثالث · إتقان'}</span></div><h2>${h(q.title)}</h2>${q.source ? `<p class="source"><span>المصدر</span> ${h(q.source)}</p>` : ''}</header>`);
  if (P === 1) R(`<div class="original"><span class="otag">نص السؤال الأصلي</span><pre dir="ltr">${h(q.original)}</pre></div>`);
  else R(`<div class="brief"><span class="otag">${P === 2 ? 'تدريب مشابه — غير محلول' : 'سؤال الامتحان الشامل'}</span><p>${md(q.context)}</p></div>`);
  R(req(q));
  R(`<div class="console-wrap"><div class="block-label"><span>مثال التشغيل</span><small>${P === 1 || P === 2 ? 'مخرجات البرنامج' : 'مخرجات النموذج المرجعي — لا تنظر إليها قبل الحل'}</small></div>`);
  R(consoleBox(q));
  R(`</div>`);
  if (P === 1) {
    R(`<section class="explain"><h3>الفكرة خطوة بخطوة</h3><ol>${q.explain.map((x) => `<li>${md(x)}</li>`).join('')}</ol></section>`);
    R(`<details class="solution" open><summary>الحل النموذجي — مدقّق بالترجمة والتشغيل</summary></details>`);
    lines.pop(); // placeholder; we need open tag without closing
    R(`<details class="solution" open><summary>الحل النموذجي</summary>`);
    lines.push(`    code_block(mut v, ${bstr(q.code)})`);
    R(`</details>`);
    R(`<section class="traps"><h3>فخاخ خصم العلامات</h3><ul>${q.traps.map((x) => `<li>${md(x)}</li>`).join('')}</ul></section>`);
  } else {
    if (q.hints) {
      R(`<details class="hint"><summary>تلميح ١ — ابدأ من هنا</summary><p>${md(q.hints[0])}</p></details>`);
      R(`<details class="hint"><summary>تلميح ٢ — خطوة أبعد</summary><p>${md(q.hints[1])}</p></details>`);
      R(`<details class="hint"><summary>تلميح ٣ — قبل الحل</summary><p>${md(q.hints[2])}</p></details>`);
    }
    R(`<label class="work-label" for="ans-${idea.id}-${key}">${P === 2 ? 'مساحة الحل — اكتب برنامجك هنا أولًا' : 'ورقة الإجابة — اكتب حلك قبل الإفصاح'}</label><textarea class="work" id="ans-${idea.id}-${key}" dir="ltr" rows="9" spellcheck="false" placeholder="// اكتب برنامج C++ الكامل"></textarea>`);
    R(`<details class="solution"><summary>${P === 2 ? 'الحل النموذجي — افتحه بعد محاولتك الجدّية' : 'الحل النموذجي — بعد التسليم أو المحاولة الكاملة'}</summary>`);
    lines.push(`    code_block(mut v, ${bstr(q.code)})`);
    R(`</details>`);
    if (q.traps) R(`<section class="traps"><h3>فخاخ هذا السؤال</h3><ul>${q.traps.map((x) => `<li>${md(x)}</li>`).join('')}</ul></section>`);
    // explanation only for P1; P2/P3 can show short note after solution? keep hidden note.
    if (q.explain) R(`<p class="afterword">${md(q.explain[0])}</p>`);
  }
  R(`</article>`);
  return lines.join('\n');
}

function footerNav(i) {
  const prev = i > 0 ? `<a class="pn prev" href="/ideas/${ideas[i-1].id}/"><small>الفكرة السابقة</small><span>${ideas[i-1].num} — ${h(ideas[i-1].title)}</span></a>` : `<a class="pn prev" href="/"><small>بداية الدفتر</small><span>الفهرس</span></a>`;
  const next = i < ideas.length - 1 ? `<a class="pn next" href="/ideas/${ideas[i+1].id}/"><small>الفكرة التالية</small><span>${ideas[i+1].num} — ${h(ideas[i+1].title)}</span></a>` : `<a class="pn next" href="/final/"><small>بعد إتمام الأفكار</small><span>الامتحان الشامل — النمط ٣</span></a>`;
  return `<nav class="pn-row" aria-label="التنقل بين الأفكار">${prev}<a class="to-index" href="/">الفهرس</a>${next}</nav>`;
}

function ideaPage(idea, i) {
  const head = `<div class="chapter-head"><p class="kicker">الفكرة ${idea.num} من ٧٠ · ${h(idea.lab)} · ${h(idea.difficulty)}</p><h1>${h(idea.title)}</h1><p class="dek">${md(idea.summary)}</p></div>
<div class="route"><a class="route-step done" href="#${idea.id}-p1">١ · ادرس الأصل</a><span class="arrow">←</span><a class="route-step" href="#${idea.id}-p2">٢ · حل المشابه</a><span class="arrow">←</span><a class="route-step" href="/final/">٣ · الامتحان الشامل</a></div>`;
  const island = `    v.island_of<web.NoMsg, lab2progress.State, lab2progress.Msg>(web.IslandSpec { name: "progress-${idea.id}", src: progress_src.clone(), trigger: .Visible, state: "${idea.id}" }, lab2progress.init_state, lab2progress.draw)`;
  const p1 = emitQuestion(idea, 'p1', idea.p1, { pattern: 1 });
  const p2 = emitQuestion(idea, 'p2', idea.p2, { pattern: 2 });
  return `priv fn page_${idea.id.replace(/-/g, '_')}(css_url: str, progress_src: str) -> web.Document {
    let v = web.View.new<web.NoMsg>()
    raw(mut v, ${bstr(shell('idea:' + idea.id, ''))})
    raw(mut v, ${bstr(head)})
${island}
${p1}
${p2}
    raw(mut v, ${bstr(footerNav(i))})
    raw(mut v, "</main></div></div>") // not used: shell already closes; replaced below
    finish_page(mut v, css_url, "${idea.id}", "${h(idea.title)}")
}`;
}
// The shell helper closes html around inner. For streaming View we need top/bottom split.
function shellTop(active) {
  const full = shell(active, '@@INNER@@');
  const [top, bottom] = full.split('@@INNER@@');
  return { top, bottom };
}

function pageDoc(fnName, active, bodyLines, title, cssVar = 'css_url', extraParams = '') {
  const { top, bottom } = shellTop(active);
  return `priv fn ${fnName}(${extraParams}css_url: str${extraParams ? ', progress_src: str' : ''}) -> web.Document {
    let v = web.View.new<web.NoMsg>()
    raw(mut v, ${bstr(top)})
${bodyLines}
    raw(mut v, ${bstr(bottom)})
    let h = web.Head.new("${title}")
    h.description = "مختبر حاسوب (2): دفتر دراسة عربي من ثلاثة أنماط مبنية على أوراق السنوات"
    h.stylesheet(css_url)
    let d = web.Document.from_view(move h, v)
    d.lang = "ar"
    d
}`;
}

// Build idea page function bodies manually with proper shell top/bottom
const pageFns = [];
for (let i = 0; i < ideas.length; i++) {
  const idea = ideas[i];
  const { top, bottom } = shellTop('idea:' + idea.id);
  const R = (html) => `    raw(mut v, ${bstr(html)})`;
  const lines = [R(top)];
  lines.push(R(`<div class="chapter-head"><p class="kicker">الفكرة ${idea.num} من ٧٠ · ${h(idea.lab)} · ${h(idea.difficulty)}</p><h1>${h(idea.title)}</h1><p class="dek">${md(idea.summary)}</p></div>`));
  lines.push(R(`<div class="route"><a class="route-step done" href="#${idea.id}-p1">١ · ادرس الأصل</a><span class="arrow">←</span><a class="route-step" href="#${idea.id}-p2">٢ · حل المشابه</a><span class="arrow">←</span><a class="route-step" href="/final/">٣ · الامتحان الشامل</a></div>`));
  lines.push(`    v.island_of<web.NoMsg, lab2progress.State, lab2progress.Msg>(web.IslandSpec { name: "progress-${idea.id}", src: progress_src.clone(), trigger: .Visible, state: "${idea.id}" }, lab2progress.init_state, lab2progress.draw)`);
  lines.push(emitQuestion(idea, 'p1', idea.p1, { pattern: 1 }));
  lines.push(R(`<div class="interlude"><span>انتهت الدراسة. الآن أغلق الحل واختبر نفسك بسؤال يشبهه في المهارة ويختلف عنه في السياق والقيم.</span></div>`));
  lines.push(emitQuestion(idea, 'p2', idea.p2, { pattern: 2 }));
  lines.push(R(footerNav(i)));
  lines.push(R(bottom));
  lines.push(`    let h = web.Head.new(${bstr(idea.num + ' — ' + idea.title + ' | مختبر حاسوب (٢)')})
    h.description = ${bstr(idea.summary)}
    h.stylesheet(css_url)
    let d = web.Document.from_view(move h, v)
    d.lang = "ar"
    d`);
  pageFns.push(`priv fn page_${idea.id.replace(/-/g, '_')}(css_url: str, progress_src: str) -> web.Document {\n    let v = web.View.new<web.NoMsg>()\n${lines.join('\n')}\n}`);
}

// Home page body
const homeInner = `
<section class="cover">
  <p class="kicker">Computer Lab (2) · مادة الجامعة · نسخة ٢٠٢٦/٢٠٢٧</p>
  <h1><span>مختبر</span> <span>حاسوب</span> <em>(٢)</em></h1>
  <p class="cover-lede">دفتر دراسة عربي لمختبر حاسوب (٢) بلغة ++C. لكل فكرة ثلاث طبقات: ادرس الفكرة، حلّ تدريبًا مشابهًا بنفسك، ثم واجه الامتحان الشامل بعد أن تُتمّ كل الأفكار.</p>
  <div class="cover-meta"><span>الامتحان النهائي: الخميس ٧ يناير ٢٠٢٧</span><span>الوقت والمكان غير معلنين</span><span>اللغة: ++C</span></div>
  <div class="cover-footrow"><div class="author-card" aria-label="إعداد الموقع: عمر بهاء"><span class="author-seal" aria-hidden="true">ع</span><span class="author-copy"><small>إعداد الموقع</small><b>عمر بهاء</b></span></div><div class="visits-stack">${visitsWidget('visits-hero')}<span class="visits-mine" data-visit-me hidden>زيارتك رقم <b data-visit-me-number></b></span></div></div>
</section>
<section class="three">
  <article class="pattern-card"><span class="big-num">١</span><h2>ادرس النمط</h2><p>سؤال من أوراق السنوات السابقة بشرح خطوة بخطوة، وحل نموذجي مشروح، وفخاخ شائعة. لا تحلّه؛ ادرسه.</p><span class="status">في صفحة كل فكرة</span></article>
  <article class="pattern-card"><span class="big-num">٢</span><h2>حلّ المشابه</h2><p>تدريب جديد بنفس المهارة والصعوبة، بسياق وقيم مختلفة. متطلبات وشاشة مثال، وثلاثة تلميحات متدرجة إن تعثرت، ومساحة لكتابة برنامجك. الحل مغلق حتى تحاول.</p><span class="status">في صفحة كل فكرة</span></article>
  <article class="pattern-card"><span class="big-num">٣</span><h2>اجتز الشامل</h2><p>بعد إتمام الأفكار كلها: سبعون سؤالًا مخلوطًا بلا تلميحات في نموذج امتحان واحد. الحلول مخفية داخل كل سؤال إلى أن تسلّم أو تختار الإفصاح بعد المحاولة الكاملة.</p><a class="go" href="/final/">إلى الامتحان الشامل</a></article>
</section>
<section class="plan">
  <h2>خطة الأفكار السبعين</h2>
  <p class="section-note">الترتيب مقصود: من قراءة الأنواع إلى بناء الرسمة والمتسلسلة. لكل فكرة صفحة واحدة تضم النمطين ١ و٢ بترتيب ثابت، ثم الامتحان الشامل يجمع نظائرها السبعين.</p>
  <div class="tbl"><table>
    <thead><tr><th>#</th><th>الفكرة</th><th>الموضع من اللاب</th><th>الصعوبة</th><th>النمط ١</th><th>النمط ٢</th></tr></thead><tbody>
${ideas.map((it) => `<tr><td class="num">${it.num}</td><td><a href="/ideas/${it.id}/"><b>${h(it.title)}</b></a><small>${md(it.summary)}</small></td><td>${h(it.lab)}</td><td><span class="level">${h(it.difficulty)}</span></td><td><a href="/ideas/${it.id}/#${it.id}-p1">ادرس الأصل</a></td><td><a href="/ideas/${it.id}/#${it.id}-p2">حلّ المشابه</a></td></tr>`).join('\n')}
  </tbody></table></div>
</section>`;
pageFns.push(`priv fn page_home(css_url: str) -> web.Document {
    let v = web.View.new<web.NoMsg>()
    raw(mut v, ${bstr(shell('page:/', homeInner))})
    let h = web.Head.new("مختبر حاسوب (٢) — دفتر الأنماط الثلاثة")
    h.description = "دفتر دراسة مختبر حاسوب (٢): ثلاثة أنماط لكل فكرة"
    h.stylesheet(css_url)
    let d = web.Document.from_view(move h, v)
    d.lang = "ar"
    d
}`);

// Inventory page
const invRows = papers.map((p) => `<tr><td><code dir="ltr">${h(p[0])}</code></td><td>${h(p[1])}</td><td>${h(p[2])}</td><td>${h(p[3])}</td><td>${h(p[4])}</td></tr>`).join('\n');
const invInner = `<div class="chapter-head"><p class="kicker">الجرد والتدقيق · ١٦ ملفًا</p><h1>ما في أوراق السنوات فعلًا</h1><p class="dek">قرأت النصوص المستخرجة لكل الملفات المتاحة، وفحصت صور <code dir="ltr">Testbank.pdf</code> بصريًا بعد رندستها، وقارنتها بملف <code dir="ltr">analysis.md</code> وبالحلول المرفقة. الجدول يصنّف كل ملف حسب عدد أسئلته وأفكاره ولابه وصعوبته؛ ثم يذكر ما حُوّل إلى ثلاثية وما بقي خارجها ولماذا.</p></div>
<section class="scope"><h2>سجل الملفات الستة عشر</h2><div class="tbl"><table><thead><tr><th>الملف</th><th>الأسئلة</th><th>الأفكار</th><th>اللاب</th><th>الصعوبة</th></tr></thead><tbody>${invRows}</tbody></table></div></section>
<section class="finding"><h2>ما صحّحته في التحليل والحلول المرفقة</h2><ul>
<li><b>Quiz 4 وQuiz 3:</b> نص السؤال يقول «100 kW or more» و«150 or more» بينما استعمل الحل المرفق <code dir="ltr">&gt;</code> فقط؛ الحلول هنا تستعمل <code dir="ltr">&gt;=</code> كما يقتضي النص.</li>
<li><b>Quiz 6:</b> شرط التحقق من العامل في الحل المرفق يكرر <code dir="ltr">'-'</code> ويسقط <code dir="ltr">'*'</code>، ولا يحمي القسمة على صفر. صحّحنا الشرطين وأعدنا قراءة المقسوم عليه عند الصفر.</li>
<li><b>Quiz 2:</b> الحل المرفق يطبع <code dir="ltr">vary good</code> و<code dir="ltr">good</code> بحروف صغيرة تخالف نص السؤال، ونصّه للرسائل بحروف كبيرة. الحل المعتمد هنا يتبع نص السؤال.</li>
<li><b>Quiz-7:</b> الحل المرفق بشروط <code dir="ltr">&gt;=</code> يطبع القيمة الأكبر مرتين عند التساوي. اعتمدنا شرط تفريق عند التساوي مع بقاء <code dir="ltr">if</code> و<code dir="ltr">&amp;&amp;</code> فقط وبلا <code dir="ltr">else</code>.</li>
<li><b>10.pdf:</b> الحل المرفق يطبع مسافة قبل كل نجمة وينتج فراغات زائدة بعد الأسطر. اعتمدنا نجمة متلاصقة ورسمًا أنظف يحقق الشكل المطلوب.</li>
<li><b>امتحان 3:</b> الحل يضمّن تحديث العمود الثالث بـ<code dir="ltr">pow(Arr[i][2], i)</code> بينما النص يطلب «multiply each value in the third row by its corresponding row number». لم ندرّس الحل المرفق كأنه صحيح.</li>
<li><b>Testbank.pdf:</b> لا نص مستخرج (١٩ بايت)؛ صفحاته صور. رُندرت الصفحات واستُخرجت الصور الأساسية وقُرئت بصريًا، فحُوّلت الصفحات 4 و6 و7 و8 و9 و10 و11 و12–18 إلى عشر ثلاثيات، ورُبطت الصفحات 2 و3 و5 بثلاثيات قائمة بالفكرة. أُعيد بناء شكل ص4 من صورته الأساسية، وصيغة Solve في ص8 من صورة ضبابية مع توثيق الأس، ونُسخ نص ص11 وشكله من الورقة.</li>
</ul></section>
<section class="scope"><h2>ما حُوّل إلى ثلاثية كاملة (٧٠ فكرة · ٢١٠ برنامجًا)</h2><p>جُمعت الأفكار من اللابات الرسمية 1–13 ومن ملفات الاختبارات القصيرة والامتحانات القديمة و<code dir="ltr">12.pdf</code> و<code dir="ltr">Testbank.pdf</code>: لكل فكرة سؤال أصلي منقول، ومشابه مؤلف، ونصيب في الامتحان الشامل. كل برنامج جُمّع بـ <code dir="ltr">g++ -std=c++17</code> وشُغّل بالمدخل المكتوب، والشاشة المعروضة هي مخرجاته الحرفية، والنتيجة ٢١٠/٢١٠.</p></section>
<section class="scope"><h2>خريطة اللابات الرسمية 1–13 (تصحيح جولة 29 ديسمبر)</h2>
<p class="section-note">فحص Moodle الحيّ في 2026-12-29 يثبت أن المقرر يشمل Lab1 إلى Lab13، وأن <b>المصفوفات مادة رسمية</b>: Lab10 للمصفوفات أحادية البعد وLab12 لثنائية البعد (ملفها الداخلي Lab11 ولا يوجد قسم Lab11 على Moodle). لا strings ولا pointers. اللابات الثلاثة عشر متوفرة كملفات PDF في حزمة v2. الجدول يبيّن موضع التغطية الحالي بصدق:</p>
<div class="tbl"><table><thead><tr><th>اللاب</th><th>الموضوع الرسمي</th><th>الملف</th><th>حالته في هذا النموذج</th></tr></thead><tbody><tr><td><b>Lab1</b></td><td>Create Visual Studio 2022 project</td><td><code dir="ltr">ملف رسمي متوفر</code></td><td>مغطى بثلاثية <code>vs2022-first-project</code></td></tr>
<tr><td><b>Lab2</b></td><td>Introduction (variables/types/IO)</td><td><code dir="ltr">Lab2-introduction.pdf</code></td><td>مغطى بثلاثيات الأنواع والإدخال والعمليات</td></tr>
<tr><td><b>Lab3</b></td><td>Operators</td><td><code dir="ltr">Lab3-Operators.pdf</code></td><td>مغطى بثلاثيات التعبيرات والعمليات الحسابية</td></tr>
<tr><td><b>Lab4</b></td><td>Selection (if/switch)</td><td><code dir="ltr">Lab4-Selection.pdf</code></td><td>مغطى بثلاثيات <code>max3</code> و<code>grades</code> و<code>billing-while</code> وغيرها</td></tr>
<tr><td><b>Lab5</b></td><td>Loops (while/do-while)</td><td><code dir="ltr">Lab5-Loops.pdf</code></td><td>مغطى بثلاثيات <code>billing-while</code> و<code>calculator</code> و<code>quiz5-series-switch</code></td></tr>
<tr><td><b>Lab6</b></td><td>Loops (for) — نسخة ثانية</td><td><code dir="ltr">Lab6-Loops.pdf</code></td><td>مغطى بثلاثيات <code>series-m</code> و<code>quiz5-series-switch</code> وحلقات الرسم</td></tr>
<tr><td><b>Lab7</b></td><td>Nested loops</td><td><code dir="ltr">Lab7-Nested-loops.pdf (يوافق Lab C++6)</code></td><td>مغطى بثلاثيات <code>z-pattern</code> و<code>series-m</code> وأنماط Star/ساعة رملية</td></tr>
<tr><td><b>Lab8</b></td><td>Functions part 1</td><td><code dir="ltr">Lab8-Functions.pdf</code></td><td>مغطى بثلاثيات الدوال و<code>testbank-p15-functions</code></td></tr>
<tr><td><b>Lab9</b></td><td>Functions part 2</td><td><code dir="ltr">Lab9-Function-Part2.pdf</code></td><td>مغطى بثلاثيات الدوال والمتسلسلات و<code>testbank-p12-final</code></td></tr>
<tr><td><b>Lab10</b></td><td>1D arrays</td><td><code dir="ltr">Lab10-1D-Arrays.pdf</code></td><td>مغطى بثلاثيات المصفوفات الأحادية و<code>testbank-p9-toolkit</code></td></tr>
<tr><td><b>Lab12</b></td><td>2D arrays (PDF internal Lab11)</td><td><code dir="ltr">Lab12-2D-Arrays.pdf</code></td><td>مغطى بثلاثيات المصفوفات الثنائية و<code>testbank-p10-diagonals</code> و<code>testbank-p12-final</code> و<code>testbank-p14-final</code></td></tr>
<tr><td><b>Lab13</b></td><td>Final exercises</td><td><code dir="ltr">Lab13-Final-Exercises.pdf</code></td><td>مغطى بكل تمارين Lab13 (الوحدات a–i)</td></tr></tbody></table></div>
<p><b>ما بقي خارج التغطية الكاملة — بالاسم والسبب:</b></p><ul>
<li><b>لا يبقى سؤال من الأوراق المطلوبة خارج الثلاثيات.</b> <code dir="ltr">Testbank.pdf</code>: الصفحات 4 و6–18 محوّلة ضمن عشر ثلاثيات، والصفحات 2 و3 و5 مغطاة بثلاثيات قائمة. إعادة بناء شكل ص4 وصيغة Solve في ص8 موثقتان في <code>TESTBANK-MAP.md</code>.</li>
<li><code dir="ltr">أمتحان فاينل 1.pdf</code> السؤال Q1 (إنشاء المشروع) مغطى مفهوميًا بثلاثية <code>vs2022-first-project</code> من Lab1 وليس له صف منفصل في الجدول.</li>
<li><b>الاستبعاد الوحيد للمحتوى:</b> <code dir="ltr">Lab4_copy.pdf</code> مادة OOP وليست من هذا اللاب.</li>
</ul></section>
<section class="scope"><h2>طراز البناء والتحقق</h2><dl class="facts"><dt>المحرك</dt><dd>Blood 0.0.25 (Windows x86_64) + blood-web عند الالتزام 47918a7، ثم تحويل إلى HTML/CSS/JS ثابت.</dd><dt>الإطار على القرص</dt><dd>HTML ثابت لكل صفحة عبر <code dir="ltr">web_build.Site</code>؛ أزرار النسخ عبر Tier1 من blood-web؛ جزيرة البحث WASM مبنية بـ Blood، والموقع العادي في <code dir="ltr">study/</code>.</dd><dt>التحقق</dt><dd>٢١٠ برنامج ++C تُجمّع وتُشغّل آليًا بـ g++ 15.2، ومقارنة المخرجات الناتجة بالشاشات المعروضة. التفاصيل في تقرير التدقيق.</dd></dl></section>`;
pageFns.push(`priv fn page_inventory(css_url: str) -> web.Document {
    let v = web.View.new<web.NoMsg>()
    raw(mut v, ${bstr(shellTop('page:/inventory/').top + invInner + shellTop('page:/inventory/').bottom)})
    let h = web.Head.new("الجرد والتدقيق — مختبر حاسوب (٢)")
    h.description = "جرد أوراق السنوات الستة عشر"
    h.stylesheet(css_url)
    let d = web.Document.from_view(move h, v)
    d.lang = "ar"
    d
}`);

// Final exam page: use p3 questions as static blocks (Pattern 3). No JS except optional timer omitted/possible later.
let examLines = [];
{
  const { top, bottom } = shellTop('page:/final/');
  const R = (html) => `    raw(mut v, ${bstr(html)})`;
  examLines.push(R(top));
  examLines.push(R(`<div class="chapter-head exam-head"><p class="kicker">النمط الثالث · الإتقان الكلي</p><h1>الامتحان الشامل</h1><p class="dek">سبعون سؤالًا مخلوطًا، سؤال لكل فكرة. لا تفتح هذا الامتحان قبل إتمام النمطين ١ و٢ في الأفكار السبعين. اكتب الحلول كلها أولًا ثم قارن؛ يمكنك فتح كل حل على حدة بعد المحاولة الكاملة.</p><div class="exam-rule"><span>الزمن المقترح: ٩٠ دقيقة</span><span>بلا تلميحات</span><span>الحلول مغلقة</span></div></div>`));
  examLines.push('    v.island_of<web.NoMsg, lab2timer.State, lab2timer.Msg>(web.IslandSpec { name: "timer", src: timer_src.clone(), trigger: .Load }, lab2timer.init_state, lab2timer.draw)')
  for (const idea of ideas) {
    examLines.push(emitQuestion(idea, 'p3', idea.p3, { pattern: 3 }));
  }
  examLines.push(R(`<div class="hand-in"><h2>بعد الكتابة</h2><p>راجع كل إجابة على حدة، ثم افتح حلولها وقارن. لا تُغلق هذه الصفحة قبل أن تكتب محاولة لكل سؤال.</p><div class="exam-end">نهاية الامتحان الشامل — ٧٠ سؤالًا</div></div>`));
  examLines.push(R(bottom));
  examLines.push(`    let h = web.Head.new("الامتحان الشامل — النمط الثالث | مختبر حاسوب (٢)")
    h.description = "امتحان شامل مختلط من سبعين سؤالًا بعد إتمام الأفكار"
    h.stylesheet(css_url)
    let d = web.Document.from_view(move h, v)
    d.lang = "ar"
    d`);
  pageFns.push(`priv fn page_final(css_url: str, timer_src: str) -> web.Document {\n    let v = web.View.new<web.NoMsg>()\n${examLines.join('\n')}\n}`);
}

const helpers = `namespace lab2site

priv fn raw(mut v: web.View<web.NoMsg>, html: str) {
        v.raw_html(web.SafeHtml.raw_trusted(html.clone()))
}

priv fn code_block(mut v: web.View<web.NoMsg>, code: str) {
    v.div { v =>
        v.class("codeblock")
        v.div { v =>
            v.class("codebar")
            v.span { v => v.class("lang"); v.text("C++") }
            v.button { v =>
                v.type_attr("button")
                v.class("copybtn")
                v.aria_label("انسخ الكود")
                v.client_copy(code, "تم النسخ ✓")
                v.text("نسخ الكود")
            }
        }
        v.pre { v =>
            v.class("code")
            v.attr("dir", "ltr")
            v.code { v => v.text(code) }
        }
    }
}
`;

const build = `
priv fn require_file(path: str, hint: str) -> bool needs { std.sys.Fs, std.sys.Stdio } fails { std.sys.IoError } {
    if std.sys.Fs.exists(path)? { return true }
    std.sys.Stdio.eprintln("lab2 build failed: missing '$path' — $hint")
    false
}

priv fn run_build() -> bool needs { std.sys.Fs, std.sys.Stdio, std.sys.Env } fails { std.sys.IoError } {
    let args = std.os.args()
    let out_dir = if args.len() > 0u64 { args[0].clone() } else { "target/lab2-dist" }
    let ok = require_file("js/blood-dom.min.js", "blood-web runtime (vendor)")?
    if !ok { return false }
    let site = web_build.Site.new(out_dir)
    site.origin = ""
    site.runtime_file = "js/blood-dom.min.js"
    let css_url = site.add_asset("book.css", "examples/lab2-site/book.css")?
    let progress_src = site.add_asset("progress.wasm", "target/progress.wasm")?
    let timer_src = site.add_asset("timer.wasm", "target/timer.wasm")?
    site.add_page("/", page_home(css_url))
${ideas.map((x) => `    site.add_page("/ideas/${x.id}/", page_${x.id.replace(/-/g, '_')}(css_url, progress_src))`).join('\n')}
    site.add_page("/final/", page_final(css_url, timer_src))
    let rep = site.build()?
    std.sys.Stdio.write_out(rep.format_table())?
    true
}

pub fn main() -> u8 {
    provide { std.sys.Host } {
        let done = try { run_build()? } catch { e => { std.sys.Stdio.eprintln("build error: $e"); false } }
        if done { 0u8 } else { 1u8 }
    }
}
`;

let main = helpers + pageFns.join('\n\n') + build;
writeFileSync(join(SITE, 'main.blood'), main, 'utf8');
writeFileSync(join(SITE, 'package.blood'), `Package {
    name: "lab2site"
    src: "."
    entry: "lab2site.main"
    deps: [
        Dep { name: "web", caps: [] }
        Dep { name: "web_build", caps: [.Fs, .Stdio] }
        Dep { name: "lab2progress", caps: [] }
        Dep { name: "lab2timer", caps: [] }
    ]
    caps: [.Fs, .Stdio, .Env]
    test_caps: []
}
`, 'utf8');
console.log('generated main.blood', Buffer.byteLength(main), 'bytes');

// add workspace member
let ws = readFileSync(join(WEB, 'workspace.blood'), 'utf8');
if (!ws.includes('examples/lab2-site')) {
  ws = ws.replace('"examples/lab2-progress",', '"examples/lab2-progress",\n        "examples/lab2-site",');
  writeFileSync(join(WEB, 'workspace.blood'), ws, 'utf8');
}


















