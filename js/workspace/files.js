import { apps, experience, links, packages, profile, stack, tools } from "../content.js";

/**
 * The files in the explorer. Each one renders `content.js` as source code in
 * its own language; the editor highlights it and counts the lines.
 */

const camelCase = (name) => name.replace(/_(\w)/g, (_, ch) => ch.toUpperCase());
const yamlList = (items) => `[${items.join(", ")}]`;
const period = ({ start, end }) => `${start} → ${end ?? "present"}`;
const pad = (text, width) => text.padEnd(width);

const readme = () => `# sawongam

Developer hub for **${profile.name}**, ${profile.role} in ${profile.base}.
${profile.years}+ years of production apps, used by ${profile.usersShipped.toLocaleString("en")}+ people.

> ${profile.now}.

## What's here

- \`packages.dart\`    ${packages.length} open-source packages on pub.dev
- \`apps.json\`        products I've shipped
- \`tools.yaml\`       developer tools outside pub.dev
- \`experience.yaml\`  where I've worked
- \`stack.yaml\`       what I build with
- \`links.env\`        everywhere else I am online
- \`contact.sh\`       how to reach me

## Elsewhere

Portfolio and case studies: ${links.site}
Blog: ${links.blog}

Press Ctrl+K (⌘K on a Mac) for commands, or type \`help\` in the terminal.
`;

const profileDart = () => `/// ${profile.name}, as a Dart class.
/// Full portfolio: ${links.site}

class Sawongam extends Developer {
  final name = "${profile.name}";
  final handle = "${profile.handle}";
  final role = "${profile.role}";
  final base = "${profile.base}";
  final years = ${profile.years};
  final usersShipped = ${profile.usersShipped};
  final now = "${profile.now}";

  Uri get portfolio => Uri.parse("${links.site}");
  Uri get github => Uri.parse("${links.github}");
  Uri get pub => Uri.parse("${links.pub}");
}
`;

const packageEntry = (pkg) => `  Package("${pkg.name}", "${pkg.version}"),`;

const packagesDart = () => {
  const families = new Map();
  for (const pkg of packages) {
    const key = pkg.family ?? pkg.name;
    families.set(key, [...(families.get(key) ?? []), pkg]);
  }
  const blocks = [...families.values()].map((group) => {
    const [lead] = group;
    if (group.length === 1) {
      const install = lead.cli ? `dart pub global activate ${lead.name}` : `flutter pub add ${lead.name}`;
      return `/// ${lead.desc}
/// ${lead.repo}
const ${camelCase(lead.name)} = Package(
  "${lead.name}",
  "${lead.version}",
  install: "${install}",
);`;
    }
    return `/// ${lead.desc}
/// ${lead.repo}
const ${camelCase(lead.family)} = Family([
${group.map(packageEntry).join("\n")}
]);`;
  });

  return `import 'package:pub/publisher.dart';

/// Publisher: sangamadhikari.com (${packages.length} packages)
/// ${links.pub}

${blocks.join("\n\n")}

// Type \`install <package>\` in the terminal to copy its install command.
`;
};

const appsJson = () => {
  const entry = ({ name, note, users, dau, stack: tech, url }) =>
    [
      `    {`,
      `      "name": "${name}",`,
      `      "note": "${note}",`,
      users && `      "users": ${users},`,
      dau && `      "dailyActiveUsers": ${dau},`,
      `      "stack": [${tech.map((t) => `"${t}"`).join(", ")}],`,
      `      "url": "${url}"`,
      `    }`,
    ]
      .filter(Boolean)
      .join("\n");

  return `{
  "caseStudies": "${links.projects}",
  "apps": [
${apps.map(entry).join(",\n")}
  ]
}
`;
};

const toolsYaml = () => `# Developer tools that don't live on pub.dev

${tools
  .map(
    (tool) => `- name: ${tool.name}
  what: ${tool.desc}
  stack: ${yamlList(tool.stack)}
  repo: ${tool.repo}`,
  )
  .join("\n\n")}
`;

const experienceYaml = () => `# Current role first. Details: ${links.site}/experience

${experience
  .map(
    (job) => `- company: ${job.company}
  role: ${job.role}
  period: ${period(job)}${job.work.length ? `\n  work: ${yamlList(job.work)}` : ""}`,
  )
  .join("\n\n")}
`;

const stackYaml = () => `${Object.entries(stack)
  .map(([group, items]) => `${group}:\n${items.map((item) => `  - ${item}`).join("\n")}`)
  .join("\n\n")}

# Owned end to end: architecture, shipping and maintenance
`;

const LINK_ROWS = [
  ["PORTFOLIO", links.site, "case studies, CV, contact"],
  ["BLOG", links.blog, "writing since 2019"],
  ["GITHUB", links.github],
  ["PUB", links.pub],
  ["PLAY", links.play],
  ["LINKEDIN", links.linkedin],
  ["HUB", links.hub, "you are here"],
];

const linksEnv = () => `# One person, a few places on the internet

${LINK_ROWS.map(([key, url, note]) => `${pad(`${key}=${url}`, 64)}${note ? `# ${note}` : ""}`.trimEnd()).join("\n")}
`;

const contactSh = () => `#!/usr/bin/env bash
# contact.sh: reach ${profile.name}

export NAME="${profile.name}"
export ROLE="${profile.role}"

open "${links.mail}"
open "${links.contact}"
open "${links.linkedin}"

echo "Build something that ships."
`;

export const FILES = [
  { id: "readme", name: "README.md", lang: "markdown", label: "Markdown", icon: "md", source: readme },
  { id: "profile", name: "profile.dart", lang: "dart", label: "Dart", icon: "dart", source: profileDart },
  { id: "packages", name: "packages.dart", lang: "dart", label: "Dart", icon: "dart", source: packagesDart },
  { id: "apps", name: "apps.json", lang: "json", label: "JSON", icon: "json", source: appsJson },
  { id: "tools", name: "tools.yaml", lang: "yaml", label: "YAML", icon: "yaml", source: toolsYaml },
  { id: "experience", name: "experience.yaml", lang: "yaml", label: "YAML", icon: "yaml", source: experienceYaml },
  { id: "stack", name: "stack.yaml", lang: "yaml", label: "YAML", icon: "yaml", source: stackYaml },
  { id: "links", name: "links.env", lang: "shell", label: "Properties", icon: "link", source: linksEnv },
  { id: "contact", name: "contact.sh", lang: "shell", label: "Shell", icon: "sh", source: contactSh },
].map((file) => ({ ...file, text: file.source() }));

/** Finds a file by id or file name, case-insensitively. */
export const findFile = (query = "") => {
  const q = query.toLowerCase();
  return FILES.find((file) => file.id === q || file.name.toLowerCase() === q);
};
