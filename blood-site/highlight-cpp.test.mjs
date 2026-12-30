import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { highlightCppHtml } from "./highlight-cpp.mjs";

const normalSite = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "normal-site");
const BLOCK = /(<pre class="code" dir="ltr"><code>)([\s\S]*?)(<\/code><\/pre>)/g;
const TOKEN = /<span class="(tok-[a-z]+)">/g;
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? htmlFiles(full) : entry.name.endsWith(".html") ? [full] : [];
    })
    .sort();
}

function decodeEntities(text) {
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[A-Za-z]+);/g, (match, name) => {
    if (name[0] !== "#") return NAMED[name] ?? match;
    const hex = name[1] === "x" || name[1] === "X";
    const code = Number.parseInt(name.slice(hex ? 2 : 1), hex ? 16 : 10);
    return Number.isInteger(code) && code >= 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)
      ? String.fromCodePoint(code)
      : match;
  });
}

const encodeCode = (text) => text
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

const wrap = (encoded) => `<p>before &amp; after</p><pre class="code" dir="ltr"><code>${encoded}</code></pre><p>tail</p>`;
const codeBlocks = (html) => [...html.matchAll(BLOCK)].map((match) => match[2]);
const stripHighlight = (inner) => inner.replace(/<span class="tok-[a-z]+">/g, "").replace(/<\/span>/g, "");
const innerText = (inner) => decodeEntities(
  inner.replace(/<\/span>/g, "").replace(/<span class="tok-[a-z]+">/g, ""),
);

test("71 pages and 210 blocks retain exact C++ text and expected token coverage", () => {
  const pages = htmlFiles(normalSite)
    .map((file) => ({ file, html: fs.readFileSync(file, "utf8") }))
    .filter(({ html }) => html.includes('class="codeblock"'));
  assert.equal(pages.length, 71);

  const classes = new Set();
  let total = 0;
  for (const { file, html } of pages) {
    // normal-site is already highlighted after conversion; recover the raw code first.
    const rawHtml = html.replace(BLOCK, (_, open, inner, close) => open + stripHighlight(inner) + close);
    const before = codeBlocks(rawHtml);
    assert.ok(before.length > 0, file);
    assert.ok(html.includes('<span class="tok-'), `${file} is not highlighted in normal-site`);
    const output = highlightCppHtml(rawHtml);
    const after = codeBlocks(output);
    const label = path.relative(normalSite, file);
    assert.equal(after.length, before.length, `block count changed in ${label}`);
    assert.equal(
      output.replace(BLOCK, "$1$3"),
      rawHtml.replace(BLOCK, "$1$3"),
      `markup outside code changed in ${label}`,
    );

    before.forEach((original, index) => {
      const rendered = after[index];
      const plain = rendered.replace(/<\/span>/g, "").replace(/<span class="tok-[a-z]+">/g, "");
      assert.ok(rendered.includes('<span class="tok-'), `${label} block ${index + 1} has no tokens`);
      assert.doesNotMatch(plain, /[<>]/, `${label} block ${index + 1} has a raw angle bracket`);
      assert.equal(decodeEntities(plain), decodeEntities(original), `${label} block ${index + 1} text changed`);
      for (const match of rendered.matchAll(TOKEN)) classes.add(match[1]);
    });
    total += after.length;
  }

  assert.equal(total, 210);
  for (const cls of ["tok-pre", "tok-kw", "tok-str", "tok-num", "tok-com", "tok-fn", "tok-type"]) {
    assert.ok(classes.has(cls), `missing ${cls} across corpus`);
  }
});

test("comments, escapes, literals, templates and operators tokenize cleanly", () => {
  const code = [
    "#include <iostream>",
    "#define TWICE(x) ((x) * 2)",
    "// real comment",
    "/* block",
    "   still comment */",
    "template <typename T>",
    "T max(T a, T b) { return a > b ? a : b; }",
    "int main() {",
    '  std::cout << "quote: \\" // not a comment\\t" << \'\\n\';',
    "  int n = 0x1F + 42; // trailing comment",
    "  std::vector<std::pair<int, int>> pairs;",
    "  return max(n, 7) > 0;",
    "}",
    "  #define INDENTED 1",
  ].join("\n");
  const inner = codeBlocks(highlightCppHtml(wrap(encodeCode(code))))[0];
  const plain = inner.replace(/<\/span>/g, "").replace(/<span class="tok-[a-z]+">/g, "");

  assert.doesNotMatch(plain, /[<>]/);
  assert.equal(innerText(inner), code);
  assert.ok(inner.includes('<span class="tok-pre">#include &lt;iostream&gt;</span>'));
  assert.ok(inner.includes('<span class="tok-pre">#define TWICE(x) ((x) * 2)</span>'));
  assert.ok(inner.includes('<span class="tok-com">// real comment</span>'));
  assert.ok(inner.includes('<span class="tok-com">/* block\n   still comment */</span>'));
  assert.ok(inner.includes('<span class="tok-kw">template</span> &lt;<span class="tok-kw">typename</span> T&gt;'));
  assert.ok(inner.includes('<span class="tok-fn">max</span>('));
  assert.ok(inner.includes('<span class="tok-kw">return</span> a &gt; b ? a : b;'));
  assert.ok(inner.includes('<span class="tok-type">int</span> <span class="tok-fn">main</span>()'));
  assert.ok(inner.includes('std::<span class="tok-io">cout</span> &lt;&lt; '));
  assert.ok(inner.includes('<span class="tok-str">"quote: \\" // not a comment\\t"</span>'));
  assert.ok(inner.includes('<span class="tok-str">\'\\n\'</span>'));
  assert.ok(inner.includes('<span class="tok-num">0x1F</span>'));
  assert.ok(inner.includes('<span class="tok-num">42</span>'));
  assert.ok(inner.includes('std::vector&lt;std::pair&lt;<span class="tok-type">int</span>, <span class="tok-type">int</span>&gt;&gt; pairs;'));
  assert.ok(inner.includes('<span class="tok-num">7</span>) &gt; <span class="tok-num">0</span>;'));
  assert.ok(inner.includes('  <span class="tok-pre">#define INDENTED 1</span>'));
});

test("numeric entities decode once and output re-escapes code characters", () => {
  const encoded = [
    "int x = &#55;;",
    "char c = &#39;q&#39;;",
    "const char* s = &quot;s &amp; t&quot;;",
    "&#x2F;&#x2F; comment &#x1F600; &lt;tag&gt;",
  ].join("&#10;");
  const decoded = "int x = 7;\nchar c = 'q';\nconst char* s = \"s & t\";\n// comment 😀 <tag>";
  const inner = codeBlocks(highlightCppHtml(wrap(encoded)))[0];

  assert.equal(innerText(inner), decoded);
  assert.ok(inner.includes('<span class="tok-num">7</span>'));
  assert.ok(inner.includes('<span class="tok-str">\'q\'</span>'));
  assert.ok(inner.includes('<span class="tok-str">"s &amp; t"</span>'));
  assert.ok(inner.includes('<span class="tok-com">// comment 😀 &lt;tag&gt;</span>'));
});

test("only the exact code pre/code sequence is rewritten", () => {
  const untouched = '<pre class="code" dir="ltr"><code class="x">int n = 1;</code></pre>';
  assert.equal(highlightCppHtml(untouched), untouched);

  const output = highlightCppHtml(wrap(encodeCode("int n = 1;")));
  assert.ok(output.startsWith('<p>before &amp; after</p><pre class="code" dir="ltr"><code>'));
  assert.ok(output.includes('<span class="tok-type">int</span> n = <span class="tok-num">1</span>;'));
  assert.ok(output.endsWith("</code></pre><p>tail</p>"));
});
