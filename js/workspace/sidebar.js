import { links } from "../content.js";
import { $, $$, escapeHtml } from "../lib/dom.js";
import { openFile } from "./editor.js";
import { FILES } from "./files.js";
import { icon } from "./icons.js";

/** Activity rail panels: explorer, full-text search and source control. */

const MAX_HITS = 40;

// ---------- Panels ----------

export const showPanel = (panel) => {
  $$(".activity__btn[data-panel]").forEach((btn) => {
    const on = btn.dataset.panel === panel;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", on);
  });
  $$(".sidebar__panel").forEach((view) => {
    view.hidden = view.dataset.panelView !== panel;
  });
  if (panel === "search") $("#sidebar-search")?.focus();
  if (panel === "git") loadCommits();
};

// ---------- Search ----------

const searchInput = $("#sidebar-search");
const searchHits = $("#search-hits");

const mark = (text, query) => {
  const at = text.toLowerCase().indexOf(query);
  if (at < 0) return escapeHtml(text);
  return (
    escapeHtml(text.slice(0, at)) +
    `<mark>${escapeHtml(text.slice(at, at + query.length))}</mark>` +
    escapeHtml(text.slice(at + query.length))
  );
};

const renderSearch = () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    searchHits.innerHTML = `<li class="sidebar__empty">Search every file in the workspace.</li>`;
    return;
  }

  const hits = FILES.flatMap((file) =>
    file.text
      .split("\n")
      .map((text, i) => ({ file, line: i + 1, text: text.trim() }))
      .filter(({ text }) => text.toLowerCase().includes(query)),
  );

  searchHits.innerHTML = hits.length
    ? hits
        .slice(0, MAX_HITS)
        .map(
          ({ file, line, text }) => `<li>
            <button type="button" data-file="${file.id}" data-line="${line}">
              <span class="hit__file">${icon(file.icon)}${escapeHtml(file.name)}<span class="hit__ln">:${line}</span></span>
              <span class="hit__text">${mark(text, query)}</span>
            </button>
          </li>`,
        )
        .join("")
    : `<li class="sidebar__empty">No results for “${escapeHtml(query)}”.</li>`;
};

// ---------- Source control ----------

const gitLog = $("#git-log");
let commitsLoaded = false;

/** Shows the real recent commits of this repository, from the public GitHub API. */
const loadCommits = async () => {
  if (commitsLoaded) return;
  commitsLoaded = true;
  gitLog.innerHTML = `<li class="sidebar__empty">Fetching commits…</li>`;

  try {
    const api = links.repo.replace("https://github.com/", "https://api.github.com/repos/");
    const res = await fetch(`${api}/commits?per_page=12`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const commits = await res.json();

    gitLog.innerHTML = commits
      .map(({ sha, html_url, commit }) => {
        const subject = commit.message.split("\n")[0];
        const date = new Date(commit.author.date).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" });
        return `<li>
          <a href="${escapeHtml(html_url)}" target="_blank" rel="noopener noreferrer">
            <span class="commit__msg">${escapeHtml(subject)}</span>
            <span class="commit__meta">${sha.slice(0, 7)} · ${date}</span>
          </a>
        </li>`;
      })
      .join("");
  } catch {
    commitsLoaded = false; // allow a retry next time the panel opens
    gitLog.innerHTML = `<li class="sidebar__empty">Couldn't reach GitHub. <a href="${links.repo}/commits" target="_blank" rel="noopener noreferrer">See the history on GitHub</a>.</li>`;
  }
};

export const initSidebar = () => {
  $$(".activity__btn[data-panel]").forEach((btn) => {
    btn.addEventListener("click", () => showPanel(btn.dataset.panel));
  });

  searchInput.addEventListener("input", renderSearch);
  searchHits.addEventListener("click", (e) => {
    const hit = e.target.closest("[data-file]");
    if (hit) openFile(hit.dataset.file, { line: Number(hit.dataset.line) });
  });
  renderSearch();
};
