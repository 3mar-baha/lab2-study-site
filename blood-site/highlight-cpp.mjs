const KEYWORDS = new Set((
  "alignas alignof and and_eq asm atomic_cancel atomic_commit atomic_noexcept auto " +
  "bitand bitor break case catch char char8_t char16_t char32_t class compl concept " +
  "const consteval constexpr constinit const_cast continue co_await co_return co_yield " +
  "decltype default delete do double dynamic_cast else enum explicit export extern " +
  "false float for friend goto if inline int long mutable namespace new noexcept not " +
  "not_eq nullptr operator or or_eq private protected public reflexpr register " +
  "reinterpret_cast requires return short signed sizeof static static_assert static_cast " +
  "struct switch synchronized template this thread_local throw true try typedef typeid " +
  "typename union unsigned using virtual void volatile wchar_t while xor xor_eq"
).split(" "));

const TYPES = new Set("bool char char8_t char16_t char32_t double float int long short signed unsigned void wchar_t".split(" "));
const IO = new Set(["cin", "cout", "cerr", "endl", "clog"]);
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

const WS = /[ \t]+/y;
const LINE_COMMENT = /\/\/[^\r\n]*/y;
const BLOCK_COMMENT = /\/\*[\s\S]*?(?:\*\/|$)/y;
const RAW_STRING = /(?:u8|u|U|L)?R"([^\s()\\]{0,16})\([\s\S]*?\)\1"/y;
const STRING = /(?:u8|u|U|L)?"(?:\\\r?\n|\\[\s\S]|[^"\\\r\n])*"/y;
const CHAR = /(?:u8|u|U|L)?'(?:\\\r?\n|\\[\s\S]|[^'\\\r\n])*'/y;
const IDENT = /[A-Za-z_][A-Za-z0-9_]*/y;
const NUMBER = /(?:0[xX][0-9a-fA-F']+(?:\.[0-9a-fA-F']*)?(?:[pP][+-]?[0-9']+)?|0[bB][01']+|(?:\d[\d']*\.?[\d']*|\.\d[\d']*)(?:[eE][+-]?[\d']+)?)[uUlLfFzZ]*/y;

const CODE_BLOCK = /(<pre class="code" dir="ltr"><code>)([\s\S]*?)(<\/code><\/pre>)/g;

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function decodeEntities(text) {
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[A-Za-z]+);/g, (match, name) => {
    if (name[0] !== "#") return Object.hasOwn(NAMED, name) ? NAMED[name] : match;
    const hex = name[1] === "x" || name[1] === "X";
    const code = Number.parseInt(name.slice(hex ? 2 : 1), hex ? 16 : 10);
    return Number.isInteger(code) && code >= 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)
      ? String.fromCodePoint(code)
      : match;
  });
}

function highlight(code) {
  const out = [];
  const span = (cls, text) => `<span class="${cls}">${escapeHtml(text)}</span>`;
  const at = (re) => {
    re.lastIndex = pos;
    return re.exec(code);
  };
  let pos = 0;

  while (pos < code.length) {
    let m;
    if (pos === 0 || code[pos - 1] === "\n") {
      let hash = pos;
      while (code[hash] === " " || code[hash] === "\t") hash++;
      if (code[hash] === "#") {
        let end = hash;
        while (end < code.length) {
          const nl = code.indexOf("\n", end);
          if (nl === -1) {
            end = code.length;
            break;
          }
          const cr = nl > 0 && code[nl - 1] === "\r";
          const last = cr ? nl - 1 : nl;
          if (code[last - 1] === "\\") {
            end = nl + 1;
            continue;
          }
          end = cr ? nl - 1 : nl;
          break;
        }
        out.push(escapeHtml(code.slice(pos, hash)), span("tok-pre", code.slice(hash, end)));
        pos = end;
        continue;
      }
    }

    if ((m = at(WS))) {
      out.push(escapeHtml(m[0]));
      pos += m[0].length;
    } else if ((m = at(LINE_COMMENT)) || (m = at(BLOCK_COMMENT))) {
      out.push(span("tok-com", m[0]));
      pos += m[0].length;
    } else if ((m = at(RAW_STRING)) || (m = at(STRING)) || (m = at(CHAR))) {
      out.push(span("tok-str", m[0]));
      pos += m[0].length;
    } else if ((m = at(IDENT))) {
      const word = m[0];
      const cls = IO.has(word) ? "tok-io"
        : TYPES.has(word) ? "tok-type"
        : KEYWORDS.has(word) ? "tok-kw"
        : code[pos + word.length] === "(" ? "tok-fn"
        : null;
      out.push(cls ? span(cls, word) : escapeHtml(word));
      pos += word.length;
    } else if ((m = at(NUMBER))) {
      out.push(span("tok-num", m[0]));
      pos += m[0].length;
    } else {
      out.push(escapeHtml(code[pos]));
      pos++;
    }
  }

  return out.join("");
}

export function highlightCppHtml(html) {
  if (typeof html !== "string") throw new TypeError("highlightCppHtml expects a string");
  return html.replace(CODE_BLOCK, (_, open, code, close) => open + highlight(decodeEntities(code)) + close);
}
