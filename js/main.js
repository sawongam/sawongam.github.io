/**
 * Entry point. Each module owns one part of the workspace:
 *
 *   content.js            the facts (edit this to update the site)
 *   workspace/files.js    content rendered as source files
 *   workspace/editor.js   explorer, tabs, buffers, status bar
 *   workspace/sidebar.js  search and source-control panels
 *   terminal/             the terminal and its commands
 *   palette.js            the Ctrl/⌘K command palette
 */

import { initPalette } from "./palette.js";
import { initTerminal } from "./terminal/terminal.js";
import { initEditor } from "./workspace/editor.js";
import { initSidebar } from "./workspace/sidebar.js";

initEditor();
initSidebar();
initTerminal();
initPalette();

document.documentElement.classList.add("is-ready");
