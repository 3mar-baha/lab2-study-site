import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeDigitsHtml, toWesternDigits } from "./normalize-digits.mjs";

const normalSite = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "normal-site");
const TARGET_DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/g;
const ALL_DIGITS = /[0-9\u0660-\u0669\u06F0-\u06F9]/g;

const countTargetDigits = (text) => text.match(TARGET_DIGITS)?.length ?? 0;
const stripAllDigits = (text) => text.replace(ALL_DIGITS, "");

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? htmlFiles(full) : entry.name.endsWith(".html") ? [full] : [];
    })
    .sort();
}

test("toWesternDigits maps Arabic-Indic and Persian digits to ASCII", () => {
  const arabicIndic = "٠١٢٣٤٥٦٧٨٩";
  const persian = "۰۱۲۳۴۵۶۷۸۹";

  assert.equal(toWesternDigits(arabicIndic), "0123456789");
  assert.equal(toWesternDigits(persian), "0123456789");
  assert.equal(toWesternDigits(`${arabicIndic}${persian}`), "01234567890123456789");
  for (let i = 0; i <= 9; i++) {
    assert.equal(toWesternDigits(arabicIndic[i]), String(i));
    assert.equal(toWesternDigits(persian[i]), String(i));
  }

  const untouched = "مرحبا بالعالم — hello, world! ASCII 0123456789 ²³ ०१२३ ?!";
  assert.equal(toWesternDigits(untouched), untouched);
  assert.equal(toWesternDigits(""), "");
});

test("normalizeDigitsHtml rewrites digits everywhere and changes nothing else", () => {
  const html = [
    "<!doctype html>",
    '<html lang="ar" dir="rtl" data-lesson="الدرس ٣">',
    "<head>",
    '  <meta charset="utf-8">',
    "  <title>تمرين ٢: المصفوفات</title>",
    '  <script>const page = "صفحة ١٢"; const zero = ۰; const offset = ٤ + ۵; /* ٦ */</script>',
    "</head>",
    '<body data-search="حل تمرين ٣ الصفحة ۱۲" data-id="q-٤">',
    "  <h1>المثال ١ — Arrays</h1>",
    "  <p>اكتب برنامجاً يطبع ٢٠ ثم ۳۵ ثم ٤٧. Keep ASCII 123 &amp; &lt;tag&gt;.</p>",
    "  <pre><code>int x = ٣; // value ٢</code></pre>",
    "  <pre><code>for (int i = ٠; i &lt; ١٠; i++) { cout &lt;&lt; i + ١; } // مثال ٤</code></pre>",
    '  <a href="#صفحة-٣" title="الصفحة ٤">الرابط ٥</a>',
    '  <input placeholder="اكتب ٦" value="۷">',
    '  <button onclick="go(٨)">التالي ۹</button>',
    "</body>",
    "</html>",
  ].join("\n");

  const output = normalizeDigitsHtml(html);

  assert.equal(stripAllDigits(output), stripAllDigits(html));
  assert.equal(countTargetDigits(output), 0);
  assert.equal(output, toWesternDigits(html));
  assert.ok(output.includes('data-lesson="الدرس 3"'));
  assert.ok(output.includes('data-search="حل تمرين 3 الصفحة 12"'));
  assert.ok(output.includes("<title>تمرين 2: المصفوفات</title>"));
  assert.ok(output.includes('<script>const page = "صفحة 12"; const zero = 0; const offset = 4 + 5; /* 6 */</script>'));
  assert.ok(output.includes("<pre><code>int x = 3; // value 2</code></pre>"));
  assert.ok(output.includes("<pre><code>for (int i = 0; i &lt; 10; i++) { cout &lt;&lt; i + 1; } // مثال 4</code></pre>"));
  assert.ok(output.includes('<a href="#صفحة-3" title="الصفحة 4">الرابط 5</a>'));
  assert.ok(output.includes('<input placeholder="اكتب 6" value="7">'));
  assert.ok(output.includes('<button onclick="go(8)">التالي 9</button>'));
  assert.ok(output.includes("Keep ASCII 123 &amp; &lt;tag&gt;."));
  assert.ok(output.startsWith("<!doctype html>\n<html lang=\"ar\" dir=\"rtl\""));
});

test("all 72 published pages use Western digits only and normalization is idempotent", (t) => {
  const files = htmlFiles(normalSite);
  assert.equal(files.length, 72);

  let pagesWithWesternDigits = 0;
  let westernDigitOccurrences = 0;
  for (const file of files) {
    const html = fs.readFileSync(file, "utf8");
    const label = path.relative(normalSite, file);
    const remaining = countTargetDigits(html);
    assert.equal(remaining, 0, `${label} still has ${remaining} Arabic-Indic/Persian digit(s)`);
    assert.equal(normalizeDigitsHtml(html), html, `${label} should already be normalized`);
    const asciiCount = (html.match(/[0-9]/g) || []).length;
    if (asciiCount > 0) pagesWithWesternDigits++;
    westernDigitOccurrences += asciiCount;
  }

  assert.ok(pagesWithWesternDigits > 0, "corpus must include pages with Western digits");
  t.diagnostic(
    `pages scanned=${files.length}; pages with Western digits=${pagesWithWesternDigits}; ` +
    `Western digit occurrences=${westernDigitOccurrences}; Arabic-Indic/Persian remaining=0`,
  );
});

test("ASCII digits pass through and non-string inputs throw TypeError", () => {
  assert.equal(toWesternDigits("0123456789"), "0123456789");

  const asciiHtml = "<p data-id=\"q-0123456789\">ASCII 0123456789</p>";
  assert.equal(normalizeDigitsHtml(asciiHtml), asciiHtml);

  for (const bad of [null, undefined, 0, 123, true, {}, [], () => {}]) {
    assert.throws(() => toWesternDigits(bad), TypeError);
    assert.throws(() => normalizeDigitsHtml(bad), TypeError);
  }
});
