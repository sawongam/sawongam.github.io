import { $, copyText, escapeHtml, openExternal } from "../lib/dom.js";
import { openFile } from "../workspace/editor.js";
import { COMMANDS, EASTER_EGGS, findCommand } from "./commands.js";

/**
 * The terminal panel: input, history, Tab completion and output. Clicking or
 * typing anywhere on the panel focuses the prompt, like VS Code.
 */

const term = $("#term");
const body = $("#term-body");
const out = $("#term-out");
const form = $("#term-form");
const input = $("#term-input");

const history = [];
let historyIndex = -1;

const scrollToEnd = () => {
  body.scrollTop = body.scrollHeight;
};

const focus = () => {
  input.focus({ preventScroll: true });
  scrollToEnd();
};

const io = {
  print(html, tone = "") {
    const line = document.createElement("div");
    if (tone) line.className = tone;
    line.innerHTML = html;
    out.append(line);
    scrollToEnd();
  },
  clear: () => out.replaceChildren(),
  open: (id) => openFile(id),
  visit: openExternal,
  copy: copyText,
};

/** Runs one line of input as if it were typed at the prompt. */
export const run = async (raw) => {
  const line = raw.trim();
  if (!line) return;

  io.print(`<span class="cmd">$ ${escapeHtml(line)}</span>`);
  history.unshift(line);
  historyIndex = -1;

  const [name, ...args] = line.split(/\s+/);
  const key = name.toLowerCase();
  const command = findCommand(key);

  if (command) await command.run(args, io, { history });
  else if (EASTER_EGGS[key]) io.print(EASTER_EGGS[key], "dim");
  else io.print(`command not found: ${escapeHtml(name)}. try <span class="cmd">help</span>`, "err");
};

/** Completes a command name, or the argument of a command that offers completions. */
const complete = () => {
  const value = input.value;
  const parts = value.split(/\s+/);
  const options =
    parts.length === 1
      ? COMMANDS.flatMap((cmd) => [cmd.name, ...(cmd.aliases ?? [])])
      : (findCommand(parts[0].toLowerCase())?.complete?.() ?? []);
  const word = parts.at(-1).toLowerCase();
  const matches = options.filter((option) => option.toLowerCase().startsWith(word));

  if (matches.length === 1) {
    parts[parts.length - 1] = matches[0];
    input.value = `${parts.join(" ")} `;
  } else if (matches.length > 1) {
    io.print(`<span class="cmd">$ ${escapeHtml(value)}</span>`);
    io.print(matches.map(escapeHtml).join("  "), "dim");
  }
};

const onKeydown = (e) => {
  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    const step = e.key === "ArrowUp" ? 1 : -1;
    historyIndex = Math.max(-1, Math.min(historyIndex + step, history.length - 1));
    input.value = historyIndex >= 0 ? history[historyIndex] : "";
  } else if (e.key === "Tab" && input.value.trim()) {
    e.preventDefault();
    complete();
  } else if (e.key === "l" && e.ctrlKey) {
    e.preventDefault();
    io.clear();
  }
};

export const initTerminal = () => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value;
    input.value = "";
    run(value);
  });

  input.addEventListener("keydown", onKeydown);

  // Click anywhere on the panel to type, unless the user is selecting text or following a link.
  term.addEventListener("click", (e) => {
    if (e.target.closest("a, input") || window.getSelection()?.toString()) return;
    focus();
  });

  io.print(`workspace ready. type <span class="cmd">help</span> or press Tab to complete`, "ok");
};
