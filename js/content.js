/**
 * Everything the workspace shows. The editor buffers, terminal and command
 * palette all render from this file, so content changes happen here.
 *
 * The static copy in index.html (the no-JS page and the JSON-LD) repeats these
 * facts for crawlers. Keep both in step when something changes.
 */

export const profile = {
  name: "Sangam Adhikari",
  handle: "sawongam",
  role: "Flutter Full-Stack Developer",
  years: 3.5,
  usersShipped: 25000,
  base: "Nepal",
  email: "info@sangamadhikari.com",
  now: "Leading mobile development of Sizzbe at Black Tech",
};

export const links = {
  site: "https://sangamadhikari.com",
  projects: "https://sangamadhikari.com/projects",
  openSource: "https://sangamadhikari.com/open-source",
  contact: "https://sangamadhikari.com/contact",
  cv: "https://sangamadhikari.com/cv",
  blog: "https://sawongam.com",
  github: "https://github.com/sawongam",
  linkedin: "https://www.linkedin.com/in/sawongam",
  pub: "https://pub.dev/publishers/sangamadhikari.com/packages",
  play: "https://play.google.com/store/apps/developer?id=sawongam",
  hub: "https://sawongam.github.io",
  repo: "https://github.com/sawongam/sawongam.github.io",
  mail: `mailto:${profile.email}`,
};

/** pub.dev packages. Packages that share a `family` live in one repo. */
export const packages = [
  {
    name: "snoop",
    version: "1.0.0",
    family: "snoop",
    desc: "In-app debug inspector: network, live state, logs and routes in a floating overlay.",
    repo: "https://github.com/sawongam/snoop",
  },
  ...Object.entries({
    dio: "Dio",
    http: "package:http",
    chopper: "Chopper",
    bloc: "Bloc",
    riverpod: "Riverpod",
    provider: "Provider",
    getx: "GetX",
    mobx: "MobX",
    signals: "Signals",
  }).map(([id, label]) => ({
    name: `snoop_${id}`,
    version: "1.0.0",
    family: "snoop",
    desc: `${label} adapter for snoop, the in-app Flutter debug inspector.`,
    repo: "https://github.com/sawongam/snoop",
  })),
  {
    name: "droidkit",
    version: "1.0.1",
    desc: "The Android toolchain for Flutter without Android Studio. One command.",
    repo: "https://github.com/sawongam/droidkit",
    cli: true,
  },
  {
    name: "fts5_query",
    version: "1.0.0",
    family: "fts5",
    desc: "Search-box text to a safe SQLite FTS5 filter. No dependencies.",
    repo: "https://github.com/sawongam/fts5-query",
  },
  {
    name: "drift_fts5_query",
    version: "1.0.0",
    family: "fts5",
    desc: "Drift integration for fts5_query.",
    repo: "https://github.com/sawongam/fts5-query",
  },
  {
    name: "country_phone_kit",
    version: "1.0.1",
    desc: "Countries, flags, dial codes and phone validation, plus a ready phone field.",
    repo: "https://github.com/sawongam/country-phone-kit",
  },
  {
    name: "tournament_bracket_kit",
    version: "1.0.2",
    desc: "Single-elimination brackets with pan/zoom, round tabs and a mirrored layout.",
    repo: "https://github.com/sawongam/tournament-bracket-kit",
  },
  {
    name: "multi_tap_action",
    version: "2.1.1",
    desc: "Detect double, triple or any number of taps on a widget.",
    repo: "https://github.com/sawongam/multi-tap-action",
  },
].map((pkg) => ({ ...pkg, pub: `https://pub.dev/packages/${pkg.name}` }));

/** Shipped products, newest role first. Case studies live on the main site. */
export const apps = [
  {
    name: "Sizzbe",
    note: "Food delivery and dining for Nepal",
    stack: ["Flutter", "Bloc", "Socket.IO", "Shorebird"],
    url: "https://sizzbe.com",
  },
  {
    name: "RestroX",
    note: "Restaurant management, GetX to Bloc migration",
    dau: 5000,
    stack: ["Flutter", "Bloc", "WebSocket", "Payments"],
    url: "https://restrox.co",
  },
  {
    name: "Chablyy",
    note: "AI social automation and voice",
    stack: ["Flutter", "NestJS", "Next.js", "RAG", "SIP"],
    url: "https://chablyy.com",
  },
  {
    name: "Simple Patro",
    note: "Offline-first Nepali calendar with home screen widgets",
    users: 15000,
    stack: ["Flutter", "Hive", "Workmanager"],
    url: "https://play.google.com/store/apps/details?id=com.simplepatro.app",
  },
  {
    name: "Khulla Digital Library",
    note: "Open-source, local-first library management",
    stack: ["Flutter", "Drift", "SQLite", "WebAssembly"],
    url: "https://khulladigitallibrary.com",
  },
  {
    name: "Futsal Planner Hub",
    note: "Tournament management",
    stack: ["Flutter", "Brackets", "Scheduling"],
    url: "https://play.google.com/store/apps/details?id=com.nepalfutsalhub.futsalplannerhub",
  },
  {
    name: "Ukhan Tukka",
    note: "884 Nepali proverbs with English meanings",
    stack: ["Flutter", "Next.js"],
    url: "https://ukhantukka.com",
  },
];

/** Developer tools outside pub.dev. */
export const tools = [
  {
    name: "zed-flutter-run",
    desc: "Run and debug Flutter in Zed, with hot reload on save",
    stack: ["Dart", "Rust", "DAP"],
    repo: "https://github.com/sawongam/zed-flutter-run",
  },
  {
    name: "gnirehtet-gui",
    desc: "Share a computer's internet with an Android phone over USB",
    stack: ["Rust", "Tauri", "Svelte"],
    repo: "https://github.com/sawongam/gnirehtet-gui",
  },
  {
    name: "clevo-control-center-linux",
    desc: "Fan, power and keyboard control for Clevo laptops on Linux",
    stack: ["C#", "Avalonia", "C", "DKMS"],
    repo: "https://github.com/sawongam/clevo-control-center-linux",
  },
];

/** Work history, current role first. `end: null` means present. */
export const experience = [
  { company: "Black Tech", role: "Flutter Developer", start: "2026-08", end: null, work: ["Sizzbe"] },
  {
    company: "Miocache Technology",
    role: "Flutter Full-Stack Developer",
    start: "2025-08",
    end: "2026-07",
    work: ["Chablyy"],
  },
  {
    company: "Black Tech",
    role: "Flutter Developer",
    start: "2024-04",
    end: "2025-08",
    work: ["RestroX", "Simple Patro"],
  },
  { company: "Pine Softwares", role: "Flutter Developer", start: "2023-08", end: "2024-03", work: [] },
];

export const stack = {
  languages: ["Dart", "JavaScript"],
  frameworks: ["Flutter", "NestJS", "Next.js"],
  state: ["Bloc / Cubit", "Provider", "Zustand"],
  devops: ["Docker", "GitHub Actions", "Codemagic", "Shorebird", "Vercel"],
  ai: ["LLM APIs", "RAG", "Vector search", "Prompt chaining"],
};
