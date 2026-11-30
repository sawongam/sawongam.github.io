# sawongam.github.io

The developer hub of [Sangam Adhikari](https://sangamadhikari.com) (sawongam): open-source
Flutter packages, shipped apps and developer tools, presented as a small code editor in the
browser. Open files from the explorer, search the workspace, press <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd>
for the command palette, or type `help` in the terminal.

**Live:** <https://sawongam.github.io> · **Portfolio:** <https://sangamadhikari.com>

## How it works

Plain HTML, CSS and native ES modules. There is no framework, no dependencies and no build
step: GitHub Pages serves the repository as it is.

```
index.html               page shell, plain-HTML copy of the content, JSON-LD
404.html                 not-found page
css/
  base.css               design tokens, reset
  shell.css              title bar, activity rail, sidebar, status bar
  editor.css             tabs, buffers, syntax colours
  terminal.css           terminal panel
  palette.css            command palette
  page.css               the plain page shown without JavaScript
js/
  main.js                entry point
  content.js             every fact on the site: profile, packages, apps, experience
  palette.js             Ctrl/⌘K command palette
  lib/
    dom.js               small DOM helpers
    highlight.js         tiny regex syntax highlighter (Markdown, Dart, JSON, YAML, shell)
  workspace/
    files.js             renders content.js as README.md, packages.dart, apps.json, …
    editor.js            explorer, tabs, buffers, status bar
    sidebar.js           search and source-control panels
    icons.js             file-type icons
  terminal/
    terminal.js          input, history, Tab completion
    commands.js          the command registry
assets/                  favicon, social card, signature
```

The editor's files aren't stored anywhere as text. `workspace/files.js` writes each one from
`content.js`, and `lib/highlight.js` colours it, so the facts live in one place.

The source-control panel lists this repository's real recent commits from the public
GitHub API.

## Updating content

1. Edit `js/content.js`.
2. Make the same change in `index.html`: the `<main class="page">` copy and the JSON-LD in
   `<head>`. Search engines read those, and they are the whole site with JavaScript off.
3. Bump `<lastmod>` in `sitemap.xml` and `dateModified` in the JSON-LD.

To add a terminal command, add an entry to `COMMANDS` in `js/terminal/commands.js`. `help`
and Tab completion pick it up automatically.

## Running locally

ES modules need a web server (opening the file directly won't work):

```sh
python3 -m http.server 8000
# or
npx serve .
```

Then open <http://localhost:8000>.
