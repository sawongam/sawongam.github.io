import { $, $$, escapeHtml } from "../lib/dom.js";
import { highlight } from "../lib/highlight.js";
import { FILES } from "./files.js";
import { icon } from "./icons.js";

/**
 * Explorer, tabs, editor buffers and the status bar. Buffers are rendered once
 * up front; opening a file only toggles which one is visible.
 */

const tree = $("#explorer-files");
const tabs = $("#tabs");
const editor = $("#editor");
const statusFile = $("#status-file");
const statusLang = $("#status-lang");
const statusLine = $("#status-ln");

const listeners = new Set();
let openTabs = [FILES[0].id];
let active = FILES[0].id;

const byId = (id) => FILES.find((file) => file.id === id);

const renderExplorer = () => {
  tree.innerHTML = FILES.map(
    (file) =>
      `<button type="button" class="tree__file" data-file="${file.id}">${icon(file.icon)}${escapeHtml(file.name)}</button>`,
  ).join("");
};

const renderBuffers = () => {
  editor.innerHTML = FILES.map((file) => {
    const lines = file.text.replace(/\n$/, "").split("\n").length;
    const gutter = Array.from({ length: lines }, (_, i) => `<span>${i + 1}</span>`).join("");
    return `<article class="buf" data-buf="${file.id}" role="tabpanel" aria-label="${escapeHtml(file.name)}" hidden>
      <div class="buf__gutter" aria-hidden="true">${gutter}</div>
      <pre class="buf__code"><code>${highlight(file.text.replace(/\n$/, ""), file.lang)}</code></pre>
    </article>`;
  }).join("");
};

const renderTabs = () => {
  tabs.innerHTML = openTabs
    .map((id) => {
      const file = byId(id);
      const selected = id === active;
      return `<div class="tab${selected ? " is-active" : ""}">
        <button type="button" class="tab__open" role="tab" aria-selected="${selected}" data-file="${id}">${icon(file.icon)}${escapeHtml(file.name)}</button>
        <button type="button" class="tab__close" data-close="${id}" aria-label="Close ${escapeHtml(file.name)}">×</button>
      </div>`;
    })
    .join("");
};

/** Shows a file in the editor, adding a tab for it if needed. */
export const openFile = (id, { line } = {}) => {
  const file = byId(id);
  if (!file) return false;
  if (!openTabs.includes(id)) openTabs.push(id);
  active = id;

  $$(".tree__file", tree).forEach((btn) => btn.classList.toggle("is-active", btn.dataset.file === id));
  $$(".buf", editor).forEach((buf) => {
    const on = buf.dataset.buf === id;
    buf.hidden = !on;
    buf.classList.remove("has-mark");
  });
  renderTabs();

  statusFile.textContent = file.name;
  statusLang.textContent = file.label;
  statusLine.textContent = line ?? 1;

  const buf = $(`[data-buf="${id}"]`, editor);
  if (line) {
    const mark = buf.querySelector(`.buf__gutter span:nth-child(${line})`);
    buf.style.setProperty("--mark-line", line - 1);
    buf.classList.add("has-mark");
    mark?.scrollIntoView({ block: "center" });
  } else {
    editor.scrollTop = 0;
  }

  listeners.forEach((fn) => fn(file));
  return true;
};

const closeTab = (id) => {
  openTabs = openTabs.filter((tab) => tab !== id);
  if (!openTabs.length) openTabs = [FILES[0].id];
  openFile(openTabs.includes(active) ? active : openTabs.at(-1));
};

/** Calls `fn(file)` whenever a file is opened. */
export const onOpen = (fn) => listeners.add(fn);

export const initEditor = () => {
  renderExplorer();
  renderBuffers();

  tree.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-file]");
    if (btn) openFile(btn.dataset.file);
  });

  tabs.addEventListener("click", (e) => {
    const close = e.target.closest("[data-close]");
    if (close) return closeTab(close.dataset.close);
    const tab = e.target.closest("[data-file]");
    if (tab) openFile(tab.dataset.file);
  });

  // Middle-click closes a tab, like in a real editor.
  tabs.addEventListener("auxclick", (e) => {
    const tab = e.target.closest(".tab")?.querySelector("[data-file]");
    if (e.button === 1 && tab) closeTab(tab.dataset.file);
  });

  openFile(active);
};
