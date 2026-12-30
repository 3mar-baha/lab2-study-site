// Replace only Arabic-Indic (U+0660..U+0669) and Persian (U+06F0..U+06F9)
// digits with ASCII digits. HTML is treated as a string so markup, entities,
// whitespace, and every other character remain byte-for-byte unchanged.
const EASTERN_ARABIC_DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/g;

export function toWesternDigits(value) {
  if (typeof value !== "string") {
    throw new TypeError("toWesternDigits expects a string");
  }
  return value.replace(EASTERN_ARABIC_DIGITS, (digit) => {
    const code = digit.charCodeAt(0);
    const offset = code <= 0x0669 ? code - 0x0660 : code - 0x06F0;
    return String.fromCharCode(0x30 + offset);
  });
}

export function normalizeDigitsHtml(html) {
  if (typeof html !== "string") {
    throw new TypeError("normalizeDigitsHtml expects an HTML string");
  }
  return toWesternDigits(html);
}
