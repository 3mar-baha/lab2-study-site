/* Normal-stack behaviours for the study book. No dependencies. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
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
      if (note) note.textContent = state.join('') === '111' ? 'أتممت الأنماط الثلاثة لهذه الفكرة.' : 'اضغط كل مرحلة عندما تُنجزها؛ تُحفظ في هذا المتصفح.';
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
      else if (e.key === 'Enter') {
        var first = $('.search-results a', siteSearch);
        if (first) { e.preventDefault(); first.click(); }
      }
    });
    document.addEventListener('click', function (e) { if (!siteSearch.contains(e.target)) hideSearch(); });
    hideSearch();
  }

  /* ---------- timer ---------- */
  var timer = $('.timer');
  if (timer) {
    var clock = $('.timer-clock', timer);
    var btns = $$('.timer-btn', timer);
    var left = 5400, tick = null, running = false;
    function draw() {
      var m = Math.floor(left / 60), s = left % 60;
      if (clock) clock.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }
    function stop() { running = false; if (tick) clearInterval(tick); tick = null; }
    if (btns[0]) btns[0].addEventListener('click', function () {
      if (running || left <= 0) return; running = true;
      tick = setInterval(function () { if (left > 0) { left--; draw(); } if (left <= 0) stop(); }, 1000);
    });
    if (btns[1]) btns[1].addEventListener('click', stop);
    if (btns[2]) btns[2].addEventListener('click', function () { stop(); left = 5400; draw(); });
    draw();
  }

  /* ---------- copy code ---------- */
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
      function done(ok) { btn.textContent = ok ? speech.copied : speech.couldNot; setTimeout(function () { btn.textContent = speech.copy; }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacy()); });
      else done(legacy());
    });
  });

  /* ---------- draft saving for every workspace textarea ---------- */
  $$('textarea.work').forEach(function (ta) {
    var key = 'lab2-draft-' + (ta.id || 'x');
    var saved = store.get(key);
    if (saved !== null) ta.value = saved;
    var bar = document.createElement('div'); bar.className = 'draft-status';
    var msg = document.createElement('span'); msg.className = 'draft-msg';
    msg.textContent = saved ? 'استُعيدت مسودتك المحفوظة.' : 'مسودة الحل تُحفظ تلقائيًا في هذا المتصفح.';
    var clear = document.createElement('button'); clear.type = 'button'; clear.className = 'draft-clear'; clear.textContent = 'امسح المسودة';
    bar.appendChild(msg); bar.appendChild(clear); ta.parentNode.insertBefore(bar, ta.nextSibling);
    var t = null;
    function save() {
      if (ta.value) store.set(key, ta.value); else store.set(key, '');
      var now = new Date();
      msg.textContent = 'حُفظت المسودة ' + ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
    }
    ta.addEventListener('input', function () { clearTimeout(t); t = setTimeout(save, 350); });
    ta.addEventListener('blur', function () { clearTimeout(t); save(); });
    clear.addEventListener('click', function () { if (!ta.value) return; ta.value = ''; store.set(key, ''); msg.textContent = 'مُسحت المسودة.'; ta.focus(); });
  });

  /* ---------- final exam: submit and reveal all ---------- */
  var examHead = $('.exam-rule');
  if (examHead) {
    var wrap = document.createElement('div'); wrap.className = 'exam-actions';
    var submit = document.createElement('button'); submit.type = 'button'; submit.className = 'submit-exam'; submit.textContent = 'سلّم الامتحان واعرض كل الحلول';
    var note = document.createElement('span'); note.className = 'submit-note'; note.textContent = 'اكتب محاولة لكل سؤال أولًا. التسليم يفتح الحلول النموذجية للأسئلة كلها مرة واحدة.';
    wrap.appendChild(submit); wrap.appendChild(note); examHead.parentNode.insertBefore(wrap, examHead.nextSibling);
    function revealAll(state) {
      $$('details.solution').forEach(function (d) { d.open = state; });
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
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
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
