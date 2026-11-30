<div align="center">

<a href="https://sawongam.github.io"><img src="assets/favicon.svg" width="72" height="72" alt="SA monogram" /></a>

# sawongam.github.io

**The developer hub of [Sangam Adhikari](https://sangamadhikari.com), built as a code editor in the browser.**

Open-source Flutter packages, shipped apps and developer tools, in one tab.

[**Open the site →**](https://sawongam.github.io)
&nbsp;·&nbsp; [Portfolio](https://sangamadhikari.com)
&nbsp;·&nbsp; [pub.dev](https://pub.dev/publishers/sangamadhikari.com/packages)
&nbsp;·&nbsp; [Blog](https://sawongam.com)

![No build step](https://img.shields.io/badge/build_step-none-61afef?style=flat-square)
![Dependencies](https://img.shields.io/badge/dependencies-0-98c379?style=flat-square)
![Vanilla JS](https://img.shields.io/badge/JavaScript-ES_modules-e5c07b?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/hosted_on-GitHub_Pages-c678dd?style=flat-square)

<br />

<a href="https://sawongam.github.io"><img src="docs/screenshot.png" alt="The site: an editor with an explorer, packages.dart open, and a terminal running whoami and install snoop" /></a>

</div>

## Things to try

| | |
| --- | --- |
| **Explorer** | Open `packages.dart`, `apps.json`, `experience.yaml` and the rest. Each one is real content, written as code. |
| **<kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>K</kbd>** | Command palette: jump to any file or link, or copy an install command. |
| **Terminal** | Type `help`. Try `whoami`, `packages`, `install snoop`, `neofetch`. <kbd>Tab</kbd> completes, <kbd>↑</kbd> recalls. |
| **Search** | Searches every file and jumps to the matching line. |
| **Source control** | This repo's real commit history, fetched live from GitHub. |

## Under the hood

- **No framework, no build, no dependencies.** HTML, CSS and native ES modules. GitHub Pages
  serves the repo exactly as it is.
- **One source of content.** Every fact lives in [`js/content.js`](js/content.js).
  The editor's "files" aren't stored anywhere: [`files.js`](js/workspace/files.js) writes
  each one from that data, and a [small regex highlighter](js/lib/highlight.js) colours it.
- **Works without JavaScript.** With JS off you get a plain, readable page with the same
  content, which is also what search engines and screen readers read.
- **SEO.** Structured data (Person, ProfilePage, and every package and tool as
  SoftwareSourceCode), a
  social share card, a sitemap and [`llms.txt`](llms.txt).
- **One Dark everywhere.** Every colour is a token in [`css/base.css`](css/base.css).
  Swap that block to re-theme the whole site.

## Project structure

```
├── index.html              page shell, no-JS content, SEO meta and JSON-LD
├── 404.html
├── css/
│   ├── base.css            theme tokens and reset
│   ├── shell.css           title bar, activity rail, sidebar, status bar
│   ├── editor.css          tabs, buffers, syntax colours
│   ├── terminal.css
│   ├── palette.css
│   └── page.css            the no-JS page
├── js/
│   ├── main.js             entry point
│   ├── content.js          ← edit this to update the site
│   ├── palette.js          command palette
│   ├── lib/                DOM helpers, syntax highlighter
│   ├── workspace/          explorer, tabs, buffers, search, git panel
│   └── terminal/           terminal UI and command registry
├── assets/                 favicon.svg (icon source), og.svg (share card source)
├── scripts/icons.sh        renders every icon size from favicon.svg
├── site.webmanifest  llms.txt  robots.txt  sitemap.xml
```

## Run it locally

ES modules need a web server, so opening `index.html` directly won't work:

```sh
git clone https://github.com/sawongam/sawongam.github.io
cd sawongam.github.io
python3 -m http.server 8000     # or: npx serve .
```

Then open <http://localhost:8000>.

## Updating

<details>
<summary><b>Content</b></summary>

1. Edit [`js/content.js`](js/content.js). The editor, terminal and palette update from it.
2. Copy the change to the static versions that crawlers read:
   - `index.html`: the `<main class="page">` section and the JSON-LD in `<head>`
   - `llms.txt`
   - `assets/og.svg`, if a number on the share card changed
3. Bump `<lastmod>` in `sitemap.xml` and `dateModified` in the JSON-LD.

</details>

<details>
<summary><b>Terminal commands</b></summary>

Add an entry to `COMMANDS` in [`js/terminal/commands.js`](js/terminal/commands.js).
`help` and <kbd>Tab</kbd> completion pick it up automatically.

```js
{
  name: "hello",
  desc: "say hi",
  run: (args, io) => io.print("hi there", "ok"),
},
```

</details>

<details>
<summary><b>Icons and share card</b></summary>

Every icon is rendered from `assets/favicon.svg`. After editing it, run:

```sh
./scripts/icons.sh   # needs librsvg and ImageMagick
```

`assets/og.png` uses web fonts, so render `assets/og.svg` in a browser at 1200×630 and save a
screenshot over it (Chrome DevTools → Run command → "Capture full size screenshot").

</details>

---

<div align="center">
<sub>Built by <a href="https://sangamadhikari.com">Sangam Adhikari</a> in Nepal 🇳🇵</sub>
</div>
