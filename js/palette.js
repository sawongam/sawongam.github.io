import { links, packages } from "./content.js";
import { $, escapeHtml, isMac, openExternal } from "./lib/dom.js";
import { run } from "./terminal/terminal.js";
import { openFile } from "./workspace/editor.js";
import { FILES } from "./workspace/files.js";
import { showPanel } from "./workspace/sidebar.js";

/** Command palette (Ctrl/⌘K): fuzzy-ish filtering over files, links and actions. */

const ACTIONS = [
  ...FILES.map((file) => ({ label: `Open ${file.name}`, hint: "file", run: () => openFile(file.id) })),
  { label: "Search workspace", hint: "view", run: () => showPanel("search") },
  { label: "Show recent commits", hint: "view", run: () => showPanel("git") },
  { label: "Go to sangamadhikari.com", hint: "link", run: () => openExternal(links.site) },
  { label: "Go to the blog (sawongam.com)", hint: "link", run: () => openExternal(links.blog) },
  { label: "Go to GitHub", hint: "link", run: () => openExternal(links.github) },
  { label: "Go to pub.dev publisher", hint: "link", run: () => openExternal(links.pub) },
  { label: "Go to LinkedIn", hint: "link", run: () => openExternal(links.linkedin) },
  { label: "View this site's source", hint: "link", run: () => openExternal(links.repo) },
  { label: "Terminal: help", hint: "$", run: () => run("help") },
  ...packages.map((pkg) => ({ label: `Copy install: ${pkg.name}`, hint: "$", run: () => run(`install ${pkg.name}`) })),
];

const palette = $("#pal");
const input = $("#pal-input");
const list = $("#pal-list");

let matches = ACTIONS;
let selected = 0;

/** Every word typed must appear somewhere in the label, in any order. */
const filter = (query) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return ACTIONS.filter((action) => words.every((word) => action.label.toLowerCase().includes(word)));
};

const render = () => {
  list.innerHTML = matches.length
    ? matches
        .map(
          (action, i) => `<li id="pal-opt-${i}" role="option" aria-selected="${i === selected}" data-i="${i}">
            <span>${escapeHtml(action.label)}</span><span class="pal__kind">${action.hint}</span>
          </li>`,
        )
        .join("")
    : `<li class="pal__empty">No matching commands</li>`;
  input.setAttribute("aria-activedescendant", matches.length ? `pal-opt-${selected}` : "");
  list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
};

let returnFocus = null;

const open = () => {
  returnFocus = document.activeElement;
  palette.hidden = false;
  input.value = "";
  matches = ACTIONS;
  selected = 0;
  render();
  input.focus();
};

const close = () => {
  palette.hidden = true;
  returnFocus?.focus?.();
};

const choose = (i) => {
  const action = matches[i];
  if (!action) return;
  close();
  action.run();
};

const onKeydown = (e) => {
  const count = Math.max(matches.length, 1);
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    selected = (selected + (e.key === "ArrowDown" ? 1 : -1) + count) % count;
    render();
  } else if (e.key === "Enter") {
    e.preventDefault();
    choose(selected);
  }
};

export const initPalette = () => {
  $("#cmd-key").textContent = isMac ? "⌘K" : "Ctrl K";

  $("#cmd-open").addEventListener("click", open);
  $("[data-close-pal]", palette).addEventListener("click", close);
  input.addEventListener("keydown", onKeydown);
  input.addEventListener("input", () => {
    matches = filter(input.value);
    selected = 0;
    render();
  });
  list.addEventListener("click", (e) => {
    const item = e.target.closest("[data-i]");
    if (item) choose(Number(item.dataset.i));
  });

  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      palette.hidden ? open() : close();
    } else if (e.key === "Escape" && !palette.hidden) {
      close();
    }
  });
};
