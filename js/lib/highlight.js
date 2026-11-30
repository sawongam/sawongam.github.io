import { escapeHtml } from "./dom.js";

/**
 * A tiny syntax highlighter for the editor buffers. Each language is an
 * ordered list of [token class, pattern]; at every position the first pattern
 * that matches wins, and anything unmatched is copied through as plain text.
 * URLs anywhere in the output become links.
 */

const WORD = [null, /[A-Za-z_$][\w$]*/];
const NUMBER = ["num", /\b\d[\d_.]*\b/];
const DQ_STRING = ["str", /"(?:[^"\\\n]|\\.)*"/];
const SQ_STRING = ["str", /'(?:[^'\\\n]|\\.)*'/];
// `#` starts a comment only at line start or after whitespace, so `C#` stays a word.
const HASH_COMMENT = ["cmt", /(?<!\S)#.*/];
const PUNCT = ["p", /[{}()[\],;]/];

const LANGUAGES = {
  markdown: [
    ["h1", /^# .*/],
    ["h2", /^#{2,6} .*/],
    ["cmt", /^> .*/],
    ["p", /^\s*[-*] /],
    ["kw", /\*\*[^*\n]+\*\*/],
    ["str", /`[^`\n]+`/],
  ],
  dart: [
    ["cmt", /\/\/.*/],
    DQ_STRING,
    SQ_STRING,
    ["kw", /\b(?:import|class|final|const|var|get|return|static|enum|extends|new)\b/],
    ["type", /\b[A-Z]\w*\b/],
    ["fn", /\b[a-z_]\w*(?=\()/],
    NUMBER,
    PUNCT,
    WORD,
  ],
  json: [
    ["key", /"(?:[^"\\\n]|\\.)*"(?=\s*:)/],
    DQ_STRING,
    ["kw", /\b(?:true|false|null)\b/],
    NUMBER,
    PUNCT,
  ],
  yaml: [
    HASH_COMMENT,
    ["p", /^\s*- |[[\]]/],
    ["key", /(?<=^\s*(?:- )?)[\w.-]+(?=:(?:\s|$))/],
    DQ_STRING,
    ["kw", /\b(?:null|true|false|present)\b/],
    NUMBER,
    WORD,
  ],
  shell: [
    HASH_COMMENT,
    DQ_STRING,
    SQ_STRING,
    ["key", /\b[A-Z][A-Z0-9_]*(?==)|\$\{?\w+\}?/],
    ["kw", /\b(?:export|if|then|else|fi|for|in|do|done|exit)\b/],
    ["fn", /\b(?:open|echo|printf|cd|ls)\b/],
    WORD,
  ],
};

const URL = /(?:https?:\/\/|mailto:|tel:)[^\s"'`<>)\]]+/g;

// A bare URL is one token in every language, so `KEY=https://…` stays whole.
// Sticky + multiline, so `^` means "start of a line" and matches only at lastIndex.
const compiled = Object.fromEntries(
  Object.entries(LANGUAGES).map(([lang, rules]) => [
    lang,
    [["url", URL], ...rules].map(([cls, re]) => [cls, new RegExp(re.source, "my")]),
  ]),
);

/** Escapes text and turns any URLs inside it into links. */
const linkify = (text) => {
  let html = "";
  let last = 0;
  for (const match of text.matchAll(URL)) {
    const url = match[0];
    html += escapeHtml(text.slice(last, match.index));
    html += `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(url)}</a>`;
    last = match.index + url.length;
  }
  return html + escapeHtml(text.slice(last));
};

const span = (cls, text) => (cls ? `<span class="tok-${cls}">${linkify(text)}</span>` : linkify(text));

/** Returns highlighted HTML for `source` in `lang` (plain text if the language is unknown). */
export const highlight = (source, lang) => {
  const rules = compiled[lang];
  if (!rules) return linkify(source);

  let html = "";
  let plain = "";
  let i = 0;

  while (i < source.length) {
    let matched = false;
    for (const [cls, re] of rules) {
      re.lastIndex = i;
      const m = re.exec(source);
      if (!m || !m[0]) continue;
      html += linkify(plain) + span(cls, m[0]);
      plain = "";
      i += m[0].length;
      matched = true;
      break;
    }
    if (!matched) plain += source[i++];
  }
  return html + linkify(plain);
};
