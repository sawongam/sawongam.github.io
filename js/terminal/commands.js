import { apps, experience, links, packages, profile } from "../content.js";
import { escapeHtml } from "../lib/dom.js";
import { FILES, findFile } from "../workspace/files.js";

/**
 * Terminal commands. Each `run(args, io)` prints through `io` instead of
 * touching the DOM, so commands stay small and the terminal owns the output.
 *
 *   io.print(html, tone?)   tone: "ok" | "dim" | "err"
 *   io.clear()
 *   io.open(fileId)         show a file in the editor
 *   io.visit(url)           open a link
 *   io.copy(text)           copy to the clipboard, resolves to true/false
 */

const link = (url, label = url) =>
  `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;

const installLine = (pkg) => (pkg.cli ? `dart pub global activate ${pkg.name}` : `flutter pub add ${pkg.name}`);

const findPackage = (query = "") =>
  packages.find((pkg) => pkg.name === query) ??
  packages.find((pkg) => pkg.name.startsWith(query) && query.length >= 3);

/** Commands that just open a link: name → [url, description, aliases]. */
const LINK_COMMANDS = {
  site: [links.site, "open the portfolio", ["web", "portfolio"]],
  blog: [links.blog, "open the blog"],
  github: [links.github, "open GitHub", ["gh"]],
  pub: [links.pub, "open the pub.dev publisher"],
  linkedin: [links.linkedin, "open LinkedIn"],
  cv: [links.cv, "open the CV"],
  source: [links.repo, "view this site's source", ["src"]],
};

export const COMMANDS = [
  {
    name: "help",
    aliases: ["?"],
    desc: "list commands",
    run: (_, io) => {
      const width = Math.max(...COMMANDS.map((cmd) => (cmd.usage ?? cmd.name).length));
      COMMANDS.forEach((cmd) => {
        const usage = escapeHtml((cmd.usage ?? cmd.name).padEnd(width));
        io.print(`  <span class="ok">${usage}</span>  <span class="dim">${cmd.desc}</span>`);
      });
    },
  },
  {
    name: "ls",
    desc: "list workspace files",
    run: (_, io) => io.print(FILES.map((file) => escapeHtml(file.name)).join("  "), "dim"),
  },
  {
    name: "open",
    aliases: ["cat", "code"],
    usage: "open <file>",
    desc: "open a file in the editor",
    complete: () => FILES.map((file) => file.name),
    run: ([name], io) => {
      const file = findFile(name);
      if (!file) return io.print(`no such file: ${escapeHtml(name ?? "")}. try <span class="cmd">ls</span>`, "err");
      io.open(file.id);
      io.print(`opened ${escapeHtml(file.name)}`, "dim");
    },
  },
  {
    name: "whoami",
    desc: "print identity",
    run: (_, io) =>
      io.print(
        `${escapeHtml(profile.name)} &lt;${profile.handle}&gt; · ${profile.role} · ${profile.years}+ years · ${(profile.usersShipped / 1000).toFixed(0)}k+ users`,
        "ok",
      ),
  },
  {
    name: "now",
    desc: "what I'm working on",
    run: (_, io) => {
      const [job] = experience;
      io.print(`${escapeHtml(profile.now)}.`, "ok");
      io.print(`${job.role} at ${job.company}, since ${job.start}`, "dim");
    },
  },
  {
    name: "packages",
    aliases: ["pkgs"],
    desc: "list pub.dev packages",
    run: (_, io) => {
      const width = Math.max(...packages.map((pkg) => pkg.name.length));
      packages.forEach((pkg) =>
        io.print(`  ${link(pkg.pub, pkg.name)}${" ".repeat(width - pkg.name.length)}  <span class="dim">${pkg.version}</span>`),
      );
      io.print(`${packages.length} packages · ${link(links.pub, "all on pub.dev")}`, "dim");
    },
  },
  {
    name: "apps",
    desc: "list shipped apps",
    run: (_, io) => {
      apps.forEach((app) => io.print(`  ${link(app.url, app.name)}  <span class="dim">${escapeHtml(app.note)}</span>`));
      io.print(`case studies: ${link(links.projects)}`, "dim");
    },
  },
  {
    name: "install",
    usage: "install <package>",
    desc: "copy a package's install command",
    complete: () => packages.map((pkg) => pkg.name),
    run: async ([name], io) => {
      const pkg = findPackage(name);
      if (!pkg) return io.print(`unknown package: ${escapeHtml(name ?? "")}. try <span class="cmd">packages</span>`, "err");
      const line = installLine(pkg);
      io.print((await io.copy(line)) ? `copied: ${line}` : line, "ok");
    },
  },
  ...Object.entries(LINK_COMMANDS).map(([name, [url, desc, aliases = []]]) => ({
    name,
    aliases,
    desc,
    run: (_, io) => {
      io.print(`→ ${link(url)}`);
      io.visit(url);
    },
  })),
  {
    name: "mail",
    aliases: ["email"],
    desc: "write me an email",
    run: (_, io) => {
      io.print(`→ ${escapeHtml(profile.email)}`);
      io.visit(links.mail);
    },
  },
  {
    name: "neofetch",
    aliases: ["fetch"],
    desc: "system info, sort of",
    run: (_, io) =>
      io.print(
        [
          `<span class="ok">${profile.handle}@github.io</span>`,
          "-------------------",
          `Role:     ${profile.role}`,
          `Base:     ${profile.base}`,
          `Uptime:   ${profile.years}+ years`,
          `Users:    ${profile.usersShipped.toLocaleString("en")}+`,
          `Packages: ${packages.length} (pub)`,
          `Shell:    ${link(links.site, "sangamadhikari.com")}`,
        ].join("<br>"),
      ),
  },
  {
    name: "echo",
    usage: "echo <text>",
    desc: "print text",
    run: (args, io) => io.print(escapeHtml(args.join(" "))),
  },
  {
    name: "history",
    desc: "show past commands",
    run: (_, io, { history }) =>
      [...history].reverse().forEach((line, i) => io.print(`  ${String(i + 1).padStart(3)}  ${escapeHtml(line)}`, "dim")),
  },
  {
    name: "clear",
    aliases: ["cls"],
    desc: "clear the terminal",
    run: (_, io) => io.clear(),
  },
];

/** Small jokes for things people type into any terminal. */
export const EASTER_EGGS = {
  sudo: "nice try.",
  rm: "this workspace is read-only. and loved.",
  exit: "there's no leaving. try closing the tab.",
  vim: "you'd never get out. try <span class=\"cmd\">open README.md</span>",
  cd: "already home: ~/sawongam",
  pwd: "/home/sawongam",
  flutter: `flutter is installed in my head. ${profile.years} years and counting.`,
};

export const findCommand = (name) =>
  COMMANDS.find((cmd) => cmd.name === name || cmd.aliases?.includes(name));
