/* Normal-stack behaviours for the study book. No dependencies. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function prefersReduced() { return !!(reduceMotion && reduceMotion.matches); }
  var speech = { done: 'تم', copy: 'نسخ الكود', copied: 'تم النسخ ✓', couldNot: 'انسخ يدويًا' };

  function toast(el, msg) {
    var old = el.textContent; el.textContent = msg;
    clearTimeout(el._t); el._t = setTimeout(function () { el.textContent = old; }, 1800);
  }

  /* ---------- progress per idea and pattern ---------- */
  $$('.tracker').forEach(function (box) {
    var idea = (location.pathname.match(/\/ideas\/([^/]+)\//) || [])[1];
    if (!idea) return;
    var key = 'lab2-progress-' + idea;
    var pills = $$('.track-pill', box);
    var state = (store.get(key) || '000').split('');
    function paint() {
      pills.forEach(function (b, i) { b.classList.toggle('track-on', state[i] === '1'); b.setAttribute('aria-pressed', state[i] === '1' ? 'true' : 'false'); });
      var note = $('.tracker-note', box);
      if (note) {
        var done = state.filter(function (s) { return s === '1'; }).length;
        note.setAttribute('aria-live', 'polite');
        note.textContent = done === 3 ? 'أتممت الأنماط الثلاثة لهذه الفكرة.' : done === 0 ? 'اضغط كل مرحلة عندما تُنجزها؛ تُحفظ في هذا المتصفح.' : 'أنجزت ' + done + ' من 3 مراحل؛ تُحفظ في هذا المتصفح.';
      }
    }
    pills.forEach(function (b, i) {
      b.addEventListener('click', function () { state[i] = state[i] === '1' ? '0' : '1'; store.set(key, state.join('')); paint(); });
    });
    paint();
  });

  /* ---------- global top search ---------- */
  var siteSearch = $('.site-search');
  if (siteSearch) {
    var searchInput = $('.site-search-input', siteSearch);
    var searchPanel = $('.site-search-panel', siteSearch);
    var searchList = $('.search-results', siteSearch);
    var searchStatus = $('.search-status', siteSearch);
    var searchEmpty = $('.search-empty', siteSearch);
    searchEmpty.setAttribute('role', 'status');
    searchEmpty.setAttribute('aria-live', 'polite');
    searchInput.setAttribute('enterkeyhint', 'search');
    searchInput.setAttribute('autocapitalize', 'off');
    searchInput.setAttribute('autocorrect', 'off');
    searchInput.setAttribute('spellcheck', 'false');
    searchInput.setAttribute('inputmode', 'search');
    var searchClear = document.createElement('button');
    searchClear.type = 'button';
    searchClear.className = 'site-search-clear';
    searchClear.hidden = true;
    searchClear.setAttribute('aria-label', 'مسح البحث');
    searchClear.title = 'مسح البحث';
    searchClear.textContent = '×';
    siteSearch.insertBefore(searchClear, searchPanel);
    var searchSlash = document.createElement('kbd');
    searchSlash.className = 'search-slash';
    searchSlash.setAttribute('aria-hidden', 'true');
    searchSlash.textContent = '/';
    siteSearch.insertBefore(searchSlash, searchClear);
    function normSearch(s) {
      return (s || '').toString().toLowerCase()
        .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه');
    }
    var searchCatalog = $$('.search-catalog li', siteSearch).map(function (li) {
      var a = $('a', li);
      return { node: a, hay: normSearch(a ? a.getAttribute('data-search') : li.textContent) };
    });
    function hideSearch() {
      searchPanel.hidden = true;
      searchInput.setAttribute('aria-expanded', 'false');
    }
    function runSearch() {
      var q = normSearch(searchInput.value.trim());
      searchList.textContent = '';
      searchClear.hidden = !searchInput.value;
      if (!q) {
        searchStatus.textContent = '';
        searchEmpty.hidden = true;
        hideSearch();
        return;
      }
      var frag = document.createDocumentFragment();
      var shown = 0;
      searchCatalog.forEach(function (item) {
        if (item.node && item.hay.indexOf(q) !== -1) { frag.appendChild(item.node.cloneNode(true)); shown++; }
      });
      if (shown) {
        searchList.appendChild(frag);
        searchStatus.textContent = 'عدد النتائج: ' + shown;
        searchEmpty.hidden = true;
      } else {
        searchStatus.textContent = '';
        searchEmpty.hidden = false;
      }
      searchPanel.hidden = false;
      searchInput.setAttribute('aria-expanded', 'true');
    }
    searchInput.addEventListener('input', runSearch);
    searchInput.addEventListener('focus', function () { if (searchInput.value.trim()) runSearch(); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { searchInput.value = ''; runSearch(); searchInput.blur(); }
      else if (e.key === 'ArrowDown') {
        var firstDown = $('.search-results a', siteSearch);
        if (firstDown) { e.preventDefault(); firstDown.focus(); }
      }
      else if (e.key === 'Enter') {
        var first = $('.search-results a', siteSearch);
        if (first) { e.preventDefault(); first.click(); }
      }
    });
    searchList.addEventListener('keydown', function (e) {
      var links = $$('.search-results a', siteSearch);
      var idx = links.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        if (idx >= 0 && idx < links.length - 1) { e.preventDefault(); links[idx + 1].focus(); }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (idx > 0) links[idx - 1].focus();
        else { searchInput.focus(); searchInput.select(); }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    });
    searchClear.addEventListener('click', function () {
      searchInput.value = '';
      runSearch();
      searchInput.focus();
    });
    document.addEventListener('click', function (e) { if (!siteSearch.contains(e.target)) hideSearch(); });
    searchInput.setAttribute('aria-keyshortcuts', '/');
    searchInput.title = 'اضغط / للانتقال السريع إلى البحث';
    window.addEventListener('keydown', function (e) {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      var t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    });
    hideSearch();
  }

  /* ---------- timer ---------- */
  var timer = $('.timer');
  if (timer) {
    var clock = $('.timer-clock', timer);
    var btns = $$('.timer-btn', timer);
    var TOTAL = 5400;
    var left = TOTAL, tick = null, running = false, started = false;
    function paintTimerButtons() {
      if (btns[0]) {
        btns[0].textContent = (!running && started && left > 0) ? 'متابعة' : 'ابدأ';
        btns[0].disabled = running || left <= 0;
      }
      if (btns[1]) btns[1].disabled = !running;
      if (btns[2]) btns[2].disabled = !running && left === TOTAL;
    }
    function draw() {
      var m = Math.floor(left / 60), s = left % 60;
      if (clock) clock.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      paintTimerButtons();
    }
    function focusQuietly(el) {
      if (!el || el.disabled) return;
      try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    }
    function stop() {
      running = false;
      if (tick) { clearInterval(tick); tick = null; }
      paintTimerButtons();
    }
    if (btns[0]) btns[0].addEventListener('click', function () {
      if (running || left <= 0) return;
      running = true;
      started = true;
      paintTimerButtons();
      focusQuietly(btns[1]);
      tick = setInterval(function () {
        if (left > 0) left--;
        draw();
        if (left <= 0) stop();
      }, 1000);
    });
    if (btns[1]) btns[1].addEventListener('click', function () {
      if (!running) return;
      stop();
      focusQuietly(btns[0]);
    });
    if (btns[2]) btns[2].addEventListener('click', function () {
      if (btns[2].disabled) return;
      stop();
      left = TOTAL;
      started = false;
      draw();
      focusQuietly(btns[0]);
    });
    draw();
  }

  /* ---------- copy code ---------- */
  var copyLive = document.createElement('span');
  copyLive.className = 'sr-only';
  copyLive.setAttribute('role', 'status');
  copyLive.setAttribute('aria-live', 'polite');
  document.body.appendChild(copyLive);
  $$('.copybtn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var block = btn.closest('.codeblock'), code = block ? $('pre.code code', block) : null;
      if (!code) return;
      var text = code.textContent;
      function legacy() {
        var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta); return ok;
      }
      function done(ok) {
        btn.textContent = ok ? speech.copied : speech.couldNot;
        copyLive.textContent = ok ? 'تم نسخ الكود.' : 'تعذّر النسخ التلقائي؛ انسخ الكود يدويًا.';
        clearTimeout(btn._uxTimer);
        btn._uxTimer = setTimeout(function () { btn.textContent = speech.copy; }, 1800);
        clearTimeout(copyLive._uxTimer);
        copyLive._uxTimer = setTimeout(function () { copyLive.textContent = ''; }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacy()); });
      else done(legacy());
    });
  });
  $$('.codeblock pre.code').forEach(function (pre) {
    pre.tabIndex = 0;
    pre.setAttribute('role', 'region');
    var q = pre.closest('article.question');
    pre.setAttribute('aria-label', (q ? 'كود الحل النموذجي' : 'كود C++') + ' — قابل للتمرير أفقيًا');
  });

  /* ---------- draft saving for every workspace textarea ---------- */
  $$('textarea.work').forEach(function (ta) {
    var key = 'lab2-draft-' + (ta.id || 'x');
    var saved = store.get(key);
    if (saved !== null) ta.value = saved;
    var bar = document.createElement('div'); bar.className = 'draft-status';
    var msg = document.createElement('span'); msg.className = 'draft-msg';
    msg.textContent = saved ? 'استُعيدت مسودتك المحفوظة.' : 'مسودة الحل تُحفظ تلقائيًا في هذا المتصفح. Ctrl+Enter لفتح الحل.';
    var clear = document.createElement('button'); clear.type = 'button'; clear.className = 'draft-clear'; clear.textContent = 'امسح المسودة';
    clear.setAttribute('aria-label', 'امسح المسودة');
    bar.appendChild(msg); bar.appendChild(clear); ta.parentNode.insertBefore(bar, ta.nextSibling);
    var t = null, clearTimer = null;
    function save() {
      if (ta.value) store.set(key, ta.value); else store.set(key, '');
      var now = new Date();
      msg.textContent = 'حُفظت المسودة ' + ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
    }
    function resetClear() {
      clearTimeout(clearTimer);
      clear.classList.remove('is-confirming');
      clear.textContent = 'امسح المسودة';
      clear.setAttribute('aria-label', 'امسح المسودة');
    }
    ta.setAttribute('aria-keyshortcuts', 'Control+Enter Meta+Enter');
    ta.title = 'Ctrl+Enter لفتح الحل النموذجي أو إغلاقه';
    ta.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || !(e.ctrlKey || e.metaKey)) return;
      var article = ta.closest('article.question');
      var solution = article ? article.querySelector('details.solution') : null;
      var sum = solution ? solution.querySelector('summary') : null;
      if (!sum) return;
      e.preventDefault();
      sum.click();
    });
    ta.addEventListener('input', function () { resetClear(); msg.textContent = 'جارٍ حفظ المسودة…'; clearTimeout(t); t = setTimeout(save, 350); });
    ta.addEventListener('blur', function () { clearTimeout(t); save(); });
    clear.addEventListener('click', function () {
      if (!ta.value) return;
      if (!clear.classList.contains('is-confirming')) {
        clear.classList.add('is-confirming');
        clear.textContent = 'تأكيد المسح؟';
        clear.setAttribute('aria-label', 'تأكيد مسح المسودة');
        clearTimer = setTimeout(resetClear, 3000);
        return;
      }
      resetClear();
      ta.value = '';
      store.set(key, '');
      msg.textContent = 'مُسحت المسودة.';
      ta.focus();
    });
    clear.addEventListener('blur', resetClear);
  });

  /* ---------- smooth, measurable disclosure panels (hints and solutions) ---------- */
  $$('details').forEach(function (detail, index) {
    var summary = null;
    for (var k = 0; k < detail.children.length; k++) {
      if (detail.children[k].tagName === 'SUMMARY') { summary = detail.children[k]; break; }
    }
    if (!summary) return;
    var body = document.createElement('div');
    body.className = 'details-body';
    body.id = 'details-body-' + (index + 1);
    var node = summary.nextSibling;
    while (node) { var next = node.nextSibling; body.appendChild(node); node = next; }
    detail.appendChild(body);
    summary.setAttribute('aria-controls', body.id);
    var state = detail.open ? 'open' : 'closed';
    var anim = null;
    function resetBody() {
      body.style.height = '';
      body.style.overflow = '';
      body.style.opacity = '';
      body.style.transform = '';
    }
    function cancelAnim() {
      if (!anim) return;
      var old = anim;
      anim = null;
      old.onfinish = null;
      old.oncancel = null;
      try { old.cancel(); } catch (e) {}
    }
    function openDetail(instant) {
      if (state === 'open' || state === 'opening') return;
      var from = state === 'closing' ? body.getBoundingClientRect().height : 0;
      cancelAnim();
      resetBody();
      if (!detail.open) detail.open = true;
      if (instant || prefersReduced() || typeof body.animate !== 'function') { state = 'open'; return; }
      var to = body.getBoundingClientRect().height;
      if (!to) { state = 'open'; return; }
      state = 'opening';
      body.style.overflow = 'hidden';
      var mine = body.animate([
        { height: from + 'px', opacity: from ? 1 : 0, transform: from ? 'none' : 'translateY(-5px)' },
        { height: to + 'px', opacity: 1, transform: 'none' }
      ], { duration: 300, easing: 'cubic-bezier(.22,.61,.36,1)' });
      anim = mine;
      mine.onfinish = function () {
        if (anim !== mine || state !== 'opening') return;
        anim = null;
        state = 'open';
        resetBody();
      };
      mine.oncancel = function () { if (anim === mine) anim = null; };
    }
    function closeDetail(instant) {
      if (state === 'closed' || state === 'closing') return;
      var from = body.getBoundingClientRect().height;
      cancelAnim();
      resetBody();
      if (instant || prefersReduced() || typeof body.animate !== 'function' || !from) {
        if (detail.open) detail.open = false;
        state = 'closed';
        return;
      }
      state = 'closing';
      body.style.overflow = 'hidden';
      var mine = body.animate([
        { height: from + 'px', opacity: 1, transform: 'none' },
        { height: '0px', opacity: 0, transform: 'translateY(-4px)' }
      ], { duration: 220, easing: 'cubic-bezier(.4,0,.2,1)' });
      anim = mine;
      mine.onfinish = function () {
        if (anim !== mine || state !== 'closing') return;
        anim = null;
        state = 'closed';
        if (detail.open) detail.open = false;
        resetBody();
      };
      mine.oncancel = function () { if (anim === mine) anim = null; };
    }
    detail.__lab2Open = openDetail;
    summary.addEventListener('click', function (e) {
      if (e.defaultPrevented || (e.button && e.button !== 0)) return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (prefersReduced()) return;
      e.preventDefault();
      if (state === 'open' || state === 'opening') closeDetail(false);
      else openDetail(false);
    });
    detail.addEventListener('toggle', function () {
      if (detail.open) {
        if (state === 'closed' || state === 'closing') openDetail(false);
      } else if (state === 'open' || state === 'opening') {
        cancelAnim();
        resetBody();
        state = 'closed';
      }
    });
  });

  /* ---------- final exam: submit and reveal all ---------- */
  var examHead = $('.exam-rule');
  if (examHead) {
    var wrap = document.createElement('div'); wrap.className = 'exam-actions';
    var submit = document.createElement('button'); submit.type = 'button'; submit.className = 'submit-exam'; submit.textContent = 'سلّم الامتحان واعرض كل الحلول';
    var note = document.createElement('span'); note.className = 'submit-note'; note.textContent = 'اكتب محاولة لكل سؤال أولًا. التسليم يفتح الحلول النموذجية للأسئلة كلها مرة واحدة.';
    wrap.appendChild(submit); wrap.appendChild(note); examHead.parentNode.insertBefore(wrap, examHead.nextSibling);
    function revealAll(state) {
      $$('details.solution').forEach(function (d) {
        if (state) {
          if (typeof d.__lab2Open === 'function') d.__lab2Open(true);
          else d.open = true;
        } else d.open = false;
      });
    }
    submit.addEventListener('click', function () {
      var ok = store.get('lab2-exam-submitted');
      if (ok !== '1' && !window.confirm('هل انتهيت من محاولة جميع الأسئلة؟ ستُفتح الحلول النموذجية كلها.')) return;
      store.set('lab2-exam-submitted', '1');
      revealAll(true);
      submit.textContent = 'تم التسليم — الحلول مفتوحة'; submit.disabled = true;
      note.textContent = 'فُتحت الحلول بعد التسليم. يمكنك مراجعة كل سؤال ثم العودة إلى الفكرة عبر الفهرس.';
    });
    if (store.get('lab2-exam-submitted') === '1') {
      revealAll(true);
      submit.disabled = true;
      submit.textContent = 'تم التسليم — الحلول مفتوحة';
      note.textContent = 'فُتحت الحلول بعد التسليم. يمكنك مراجعة كل سؤال ثم العودة إلى الفكرة عبر الفهرس.';
    }
  }

  /* ---------- reveal the active study idea in the sidebar on load ---------- */
  var rail = $('.rail');
  var railActive = rail ? $('.nav-idea.active, .nav-main.active', rail) : null;
  if (railActive) railActive.setAttribute('aria-current', 'page');
  function fitRail() {
    var masthead = $('.masthead');
    if (masthead) document.documentElement.style.setProperty('--masthead-h', masthead.offsetHeight + 'px');
  }
  if (rail) {
    fitRail();
    window.addEventListener('resize', fitRail, { passive: true });
  }
  if (rail && railActive) {
    requestAnimationFrame(function () {
      var rr = rail.getBoundingClientRect();
      var ar = railActive.getBoundingClientRect();
      if (window.matchMedia('(max-width: 1030px)').matches) {
        if (rail.scrollWidth > rail.clientWidth + 4) {
          /* RTL scrollLeft is negative in modern browsers; adding only the
             horizontal delta keeps the page itself from moving sideways. */
          rail.scrollLeft += (ar.left + ar.width / 2) - (rr.left + rr.width / 2);
        }
      } else if (rail.scrollHeight > rail.clientHeight + 4) {
        var center = (Math.max(rr.top, 0) + Math.min(rr.bottom, window.innerHeight)) / 2;
        rail.scrollTop += (ar.top + ar.height / 2) - center;
      }
    });
  }

  /* ---------- back-to-top: floating button in the desktop gutter, footer button on phones ---------- */
  var foot = $('.foot');
  var brand = $('.brand');
  function goTop() {
    if (brand) {
      try { brand.focus({ preventScroll: true }); } catch (e) { brand.focus(); }
    }
    if (prefersReduced()) window.scrollTo(0, 0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  var toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'العودة إلى الأعلى');
  toTop.title = 'العودة إلى الأعلى';
  toTop.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(toTop);
  toTop.addEventListener('click', goTop);
  if (foot) {
    var footTop = document.createElement('button');
    footTop.type = 'button';
    footTop.className = 'foot-top';
    footTop.textContent = '↑ العودة إلى الأعلى';
    footTop.addEventListener('click', goTop);
    foot.appendChild(footTop);
  }
  var topRaf = 0;
  function syncTop() {
    topRaf = 0;
    var show = window.scrollY > 560;
    toTop.classList.toggle('is-visible', show);
    toTop.tabIndex = show ? 0 : -1;
    if (foot) {
      var fr = foot.getBoundingClientRect();
      var lift = fr.top < window.innerHeight && fr.bottom > 0 ? Math.max(0, Math.ceil(window.innerHeight - fr.top + 14)) : 0;
      toTop.style.setProperty('--to-top-lift', lift + 'px');
    }
  }
  window.addEventListener('scroll', function () { if (!topRaf) topRaf = requestAnimationFrame(syncTop); }, { passive: true });
  syncTop();

  /* ---------- visitor counter: continues from ~163, one hit per browser ---------- */
  var visitEls = $$('[data-visits]');
  if (visitEls.length) {
    var VISIT_OFFSET = 52;   /* old API value was 111 when the baseline 163 was set */
    var VISIT_FLOOR = 163;
    var visitReduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    function setVisitsText(value) {
      var text = String(value);
      visitEls.forEach(function (el) {
        el.textContent = text;
        var badge = el.closest('.visits');
        if (badge) badge.setAttribute('aria-label', 'عدد زوار الموقع ' + text);
      });
    }
    function flashVisits() {
      visitEls.forEach(function (el) {
        var badge = el.closest('.visits');
        if (!badge) return;
        badge.classList.remove('is-fresh');
        void badge.offsetWidth;
        badge.classList.add('is-fresh');
      });
    }
    function showVisitCaption(myVisit, seenBefore) {
      var cap = $('[data-visit-me]'), num = $('[data-visit-me-number]');
      if (!cap) return;
      if (myVisit && num) {
        num.textContent = String(myVisit);
        cap.hidden = false;
      } else if (seenBefore) {
        cap.textContent = 'زيارتك محفوظة في هذا المتصفح';
        cap.hidden = false;
      }
    }
    function moveVisits(from, to, animate) {
      if (from === to) { setVisitsText(to); if (animate) flashVisits(); return; }
      if (!animate || (visitReduce && visitReduce.matches) || !window.requestAnimationFrame) {
        setVisitsText(to);
        if (animate) flashVisits();
        return;
      }
      var start = performance.now(), dur = 680;
      function tick(now) {
        var t = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - t, 3);
        setVisitsText(Math.round(from + (to - from) * eased));
        if (t < 1) requestAnimationFrame(tick);
        else { setVisitsText(to); flashVisits(); }
      }
      requestAnimationFrame(tick);
    }
    var cachedVisits = parseInt(store.get('lab2-study-visits-last') || '', 10);
    var currentVisits = Math.max(VISIT_FLOOR, isFinite(cachedVisits) ? cachedVisits : VISIT_FLOOR);
    setVisitsText(currentVisits);
    var visitSeen = store.get('lab2-visit-seen');
    var visitEndpoint = 'https://abacus.jasoncameron.dev/' + (visitSeen ? 'get/' : 'hit/') + '3mar-baha-lab2/visits';
    try {
      fetch(visitEndpoint, { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json();
      }).then(function (j) {
        if (!j || typeof j.value !== 'number' || !isFinite(j.value)) throw new Error('bad payload');
        var shown = Math.max(VISIT_FLOOR, j.value + VISIT_OFFSET);
        moveVisits(currentVisits, shown, true);
        currentVisits = shown;
        store.set('lab2-study-visits-last', String(shown));
        var myVisit = parseInt(store.get('lab2-my-visit-number') || '', 10);
        if (!visitSeen) {
          store.set('lab2-visit-seen', '1');
          store.set('lab2-my-visit-number', String(shown));
          myVisit = shown;
        }
        if (!myVisit || myVisit > shown) myVisit = 0;
        showVisitCaption(myVisit, !!visitSeen);
      }).catch(function () {});
    } catch (e) {}
  }

  /* ---------- smoother wheel scrolling on fine-pointer devices ---------- */
  var finePointer = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
  if (window.requestAnimationFrame && reduceMotion && finePointer) {
    var wheelRoot = document.documentElement;
    var wheelCurrent = 0, wheelTarget = 0, wheelRaf = 0, wheelLast = 0, wheelActive = false;
    function wheelLimit() { return Math.max(0, wheelRoot.scrollHeight - window.innerHeight); }
    function wheelEnd() {
      wheelActive = false;
      if (wheelRaf) { cancelAnimationFrame(wheelRaf); wheelRaf = 0; }
      wheelRoot.classList.remove('wheel-smooth-active');
    }
    function wheelCancel() { if (wheelActive) wheelEnd(); }
    function wheelFrame(now) {
      if (!wheelActive) return;
      var dt = Math.max(1, Math.min(64, now - wheelLast));
      wheelLast = now;
      var limit = wheelLimit();
      wheelTarget = Math.max(0, Math.min(limit, wheelTarget));
      var alpha = 1 - Math.exp(-dt / 95);
      wheelCurrent += (wheelTarget - wheelCurrent) * alpha;
      if (Math.abs(wheelTarget - wheelCurrent) < 0.35 || Math.abs(wheelCurrent - window.scrollY) > 260) {
        wheelCurrent = wheelTarget;
        window.scrollTo(0, wheelCurrent);
        wheelEnd();
        return;
      }
      window.scrollTo(0, wheelCurrent);
      wheelRaf = requestAnimationFrame(wheelFrame);
    }
    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
      if (reduceMotion.matches || !finePointer.matches) return;
      if (!e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      var source = e.target && e.target.nodeType === 1 ? e.target : null;
      if (source) {
        var inner = source.closest('textarea, input, select, .site-search-panel');
        if (inner) {
          if (inner.classList.contains('site-search-panel')) {
            if (inner.scrollHeight > inner.clientHeight) return;
          } else return;
        }
      }
      var limit = wheelLimit();
      if (limit <= 0) return;
      var delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight;
      delta = Math.max(-220, Math.min(220, delta));
      e.preventDefault();
      if (!wheelActive) {
        wheelCurrent = window.scrollY;
        wheelTarget = wheelCurrent;
        wheelActive = true;
        wheelRoot.classList.add('wheel-smooth-active');
        wheelLast = performance.now();
        wheelRaf = requestAnimationFrame(wheelFrame);
      }
      wheelTarget = Math.max(0, Math.min(limit, wheelTarget + delta * 1.12));
    }, { passive: false });
    window.addEventListener('keydown', wheelCancel, { passive: true });
    window.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') wheelCancel(); }, { passive: true });
    window.addEventListener('blur', wheelCancel);
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', wheelCancel);
  }
})();
