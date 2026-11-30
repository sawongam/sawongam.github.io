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
assets/
  favicon.svg            the icon; every other icon size is rendered from it
  og.svg                 source of og.png, the social share card
site.webmanifest         name, colours and icons for "Add to home screen"
llms.txt                 plain-text summary for AI search tools
robots.txt, sitemap.xml  crawler instructions
```

The editor's files aren't stored anywhere as text. `workspace/files.js` writes each one from
`content.js`, and `lib/highlight.js` colours it, so the facts live in one place.

The source-control panel lists this repository's real recent commits from the public
GitHub API.

## Updating content

1. Edit `js/content.js`.
2. Make the same change in the static copies that search engines read:
   - `index.html`: the `<main class="page">` copy (the whole site with JavaScript off) and
     the JSON-LD in `<head>`
   - `llms.txt`
   - `assets/og.svg` if a number on the share card changed (then re-render it, below)
3. Bump `<lastmod>` in `sitemap.xml` and `dateModified` in the JSON-LD.

To add a terminal command, add an entry to `COMMANDS` in `js/terminal/commands.js`. `help`
and Tab completion pick it up automatically.

## Icons and share card

Every icon comes from `assets/favicon.svg`. After changing it, regenerate the rest with
[librsvg](https://wiki.gnome.org/Projects/LibRsvg) and [ImageMagick](https://imagemagick.org):

```sh
cd assets
sed 's/ rx="14"//' favicon.svg > /tmp/square.svg   # iOS rounds the corners itself
sed -e 's/ rx="14"//' -e 's|<g fill="none"|<g transform="translate(6.4 6.4) scale(0.8)" fill="none"|' \
  favicon.svg > /tmp/maskable.svg                    # Android crops to a circle; keep a safe zone
for s in 16 32 48; do rsvg-convert -w $s -h $s favicon.svg -o /tmp/ico$s.png; done
magick /tmp/ico16.png /tmp/ico32.png /tmp/ico48.png ../favicon.ico
rsvg-convert -w 180 -h 180 /tmp/square.svg  -o apple-touch-icon.png
rsvg-convert -w 192 -h 192 favicon.svg      -o icon-192.png
rsvg-convert -w 512 -h 512 favicon.svg      -o icon-512.png
rsvg-convert -w 512 -h 512 /tmp/maskable.svg -o icon-maskable-512.png
```

`og.png` uses web fonts, so render it in a browser instead: open `assets/og.svg` in Chrome
with the window at 1200×630 and take a screenshot (DevTools → Run command →
"Capture full size screenshot"), or use any headless-browser screenshot tool.

## Running locally

ES modules need a web server (opening the file directly won't work):

```sh
python3 -m http.server 8000
# or
npx serve .
```

Then open <http://localhost:8000>.
