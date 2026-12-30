// Bidirectional isolation for mixed Arabic/English prose.
// Text nodes outside LTR containers get every inline LTR island wrapped in
// <bdi dir="ltr" class="ltr-run">. Display attributes use Unicode isolates.
const ALLOWED = /[A-Za-z0-9 \t.,:;!?'"()\[\]{}<>+\-*\/=^%&|~_@#$\\×÷−–²³⁴⁵⁶⁷⁸⁹⁰·√≤≥≠\uE000-\uF8FF]/;
const STRONG = /[A-Za-z0-9]/;
const SAFE_PREFIX = /^[\(\[\{"'`+\-−×÷√\uE000-\uF8FF]+$/;
const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
const ENTITY_RE = /&(?:[a-zA-Z][a-zA-Z0-9]+|#[0-9]+|#x[0-9a-fA-F]+);/g;
const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const SKIP_TAGS = new Set(['pre','code','script','style','textarea','title','bdi','svg','math']);
const ATTR_RE = /\b(placeholder|title|aria-label|alt)="([^"]*)"/g;
const TOKEN_RE = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\/?[a-zA-Z][^>]*>|[^<]+|</g;

function isolateCore(raw, open, close) {
  if (!raw) return raw;
  const lead = (raw.match(/^[ \t]+/) || [''])[0];
  const trail = (raw.match(/[ \t]+$/) || [''])[0];
  let body = raw.slice(lead.length, raw.length - trail.length);
  if (!body || !STRONG.test(body.replace(/&[a-zA-Z]+;/g, ''))) return raw;
  let neutralTail = '';
  const mTail = body.match(/[ \t]+[·:;,]+$/);
  if (mTail) {
    neutralTail = mTail[0];
    body = body.slice(0, -neutralTail.length);
  }
  let sentenceTail = '';
  let punctLead = '';
  const mPunct = body.match(/[.,;:!?(\[{]+$/);
  if (mPunct) {
    sentenceTail = mPunct[0];
    body = body.slice(0, -sentenceTail.length);
    punctLead = (body.match(/[ \t]+$/) || [''])[0];
    if (punctLead.length) body = body.slice(0, -punctLead.length);
  }
  const firstStrong = body.search(STRONG);
  if (firstStrong < 0 || !body) return raw;
  const prefix = body.slice(0, firstStrong);
  let head = '';
  let island = body;
  if (prefix && !SAFE_PREFIX.test(prefix)) {
    head = prefix;
    island = body.slice(firstStrong);
  }
  if (!island) return raw;
  let openTag = open;
  if (open.includes('class="ltr-run"') && island.length <= 32) {
    openTag = open.replace('class="ltr-run"', 'class="ltr-run ltr-short"');
  }
  return lead + head + openTag + island + close + punctLead + sentenceTail + neutralTail + trail;
}

function mapEntities(text) {
  const entities = [];
  const mapped = text.replace(ENTITY_RE, (m) => {
    const code = 0xE000 + entities.length;
    if (code > 0xF8FF) return m;
    entities.push(m);
    return String.fromCharCode(code);
  });
  return { mapped, entities };
}

function restoreEntities(text, entities) {
  if (!entities.length) return text;
  return text.replace(/[\uE000-\uF8FF]/g, (ch) => entities[ch.charCodeAt(0) - 0xE000] ?? ch);
}

export function isolateText(text) {
  if (!text || !STRONG.test(text.replace(ENTITY_RE, ''))) return text;
  const { mapped, entities } = mapEntities(text);
  text = mapped;
  let out = '';
  let i = 0;
  while (i < text.length) {
    if (!ALLOWED.test(text[i])) { out += text[i++]; continue; }
    let j = i + 1;
    while (j < text.length && ALLOWED.test(text[j])) j++;
    if (i > 0 && ARABIC.test(text[i - 1]) && /[0-9]/.test(text[i])) {
      // Pure numeric suffixes such as ص8, ص15–18 or و6 stay with the Arabic token;
      // mixed tokens such as و1D, و3^5=243 and و12.pdf are isolated as LTR.
      let k = i;
      while (k < text.length && ALLOWED.test(text[k]) && !/[ \t]/.test(text[k])) k++;
      if (/^[0-9]+(?:[–\-][0-9]+)*[:;,.!?]*$/.test(text.slice(i, k))) {
        out += text.slice(i, k);
        i = k;
        continue;
      }
    }
    out += isolateCore(text.slice(i, j), '<bdi dir="ltr" class="ltr-run">', '</bdi>');
    i = j;
  }
  return restoreEntities(out, entities);
}

export function isolateAttr(value) {
  if (!value || !STRONG.test(value)) return value;
  const { mapped, entities } = mapEntities(value);
  value = mapped;
  let out = '';
  let i = 0;
  while (i < value.length) {
    if (!ALLOWED.test(value[i])) { out += value[i++]; continue; }
    let j = i + 1;
    while (j < value.length && ALLOWED.test(value[j])) j++;
    out += isolateCore(value.slice(i, j), '\u2066', '\u2069');
    i = j;
  }
  return restoreEntities(out, entities);
}

export function isolateHtml(html) {
  const tokens = html.match(TOKEN_RE) || [html];
  const stack = [];
  let skipDepth = 0;
  let out = '';
  for (const token of tokens) {
    if (token.startsWith('<!--') || token.startsWith('<!') || token === '<') { out += token; continue; }
    if (token.startsWith('</')) {
      const m = token.match(/^<\/([a-zA-Z][a-zA-Z0-9:-]*)/);
      out += token;
      if (m) {
        const name = m[1].toLowerCase();
        let idx = stack.length - 1;
        while (idx >= 0 && stack[idx].name !== name) idx--;
        if (idx >= 0) {
          for (let k = stack.length - 1; k >= idx; k--) if (stack[k].skip) skipDepth--;
          stack.length = idx;
        }
      }
      continue;
    }
    if (token.startsWith('<') && /^<[a-zA-Z]/.test(token)) {
      const m = token.match(/^<([a-zA-Z][a-zA-Z0-9:-]*)/);
      const name = m ? m[1].toLowerCase() : '';
      const selfClosing = /\/\s*>$/.test(token) || VOID.has(name);
      const ltrDir = /\bdir\s*=\s*(?:"ltr"|'ltr'|ltr(?:\s|>))/i.test(token);
      const skip = SKIP_TAGS.has(name) || ltrDir;
      let outTag = token;
      if (!skip && token.indexOf('=') >= 0) {
        outTag = token.replace(ATTR_RE, (_, attr, value) => `${attr}="${isolateAttr(value)}"`);
      }
      out += outTag;
      if (!selfClosing) {
        stack.push({ name, skip });
        if (skip) skipDepth++;
      }
      continue;
    }
    out += skipDepth === 0 ? isolateText(token) : token;
  }
  return out;
}

export function bidiStats(html) {
  const bdi = (html.match(/<bdi dir="ltr" class="ltr-run(?: ltr-short)?">/g) || []).length;
  const attrs = (html.match(/\u2066/g) || []).length;
  return { islands: bdi, attributeIsolates: attrs };
}
