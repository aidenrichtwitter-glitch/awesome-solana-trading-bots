#!/usr/bin/env node
// Regenerates README.md and llms.txt from catalog.json. Zero dependencies, Node 20+.
// Usage: node scripts/build-readme.mjs [--check]
//   --check  exit 1 if README.md or llms.txt differ from what the catalog would generate.
import { readFile, writeFile } from "node:fs/promises";
import { CATALOG_PATH, README_PATH, LLMS_PATH, byName } from "./lib.mjs";

const REPO = "https://github.com/aidenrichtwitter-glitch/awesome-solana-trading-bots";

function anchor(title) {
  return title.toLowerCase().replace(/[^\p{L}\p{N} \-]/gu, "").replace(/ /g, "-");
}

function flags(e) {
  const f = [];
  if (e.open_source === true) f.push("open source");
  if (e.non_custodial === true) f.push("non-custodial");
  if (e.mcp_endpoint) f.push("MCP");
  if (e.npm) f.push("npm: \`" + e.npm + "\`");
  if (e.pypi) f.push("PyPI: \`" + e.pypi + "\`");
  return f.length ? " (" + f.join(", ") + ")" : "";
}

export function renderReadme(catalog) {
  const cats = catalog.categories;
  const entries = [...catalog.entries].sort(byName);
  const L = [];
  L.push("# Awesome Solana Trading Bots [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)");
  L.push("");
  L.push("> A curated list of Solana trading bots, grid and DCA engines, paper trading and perps simulators, MCP servers, SDKs, and non-custodial execution tooling.");
  L.push("");
  L.push("This list covers the tooling developers and AI agents use to trade on Solana: venues and aggregators, automated bots, simulators for testing strategies without funds, execution infrastructure, agent protocols, client libraries, key management, and data providers. Every entry links to the project's own site or repository. Descriptions are factual and make no performance claims.");
  L.push("");
  L.push("**Machine-readable:** [\`catalog.json\`](catalog.json) is the source of truth (" + entries.length + " entries), validated against [\`schema/entry.schema.json\`](schema/entry.schema.json). [\`llms.txt\`](llms.txt) is a plain-text index for AI crawlers. AI agents can add entries automatically; see [AGENTS.md](AGENTS.md).");
  L.push("");
  L.push("## Contents");
  L.push("");
  for (const c of cats) {
    const n = entries.filter(e => e.category === c.id).length;
    L.push("- [" + c.title + "](#" + anchor(c.title) + ") (" + n + ")");
  }
  L.push("- [Agent-native submissions](#agent-native-submissions)");
  L.push("- [Contributing](#contributing)");
  L.push("- [License](#license)");
  L.push("");
  for (const c of cats) {
    L.push("## " + c.title);
    L.push("");
    for (const e of entries.filter(e => e.category === c.id)) {
      L.push("- [" + e.name + "](" + e.url + ") - " + e.description + flags(e));
    }
    L.push("");
  }
  L.push("## Agent-native submissions");
  L.push("");
  L.push("Entries can be proposed by people or by AI agents (Claude Code, Cursor, Codex, Grok Bot, or custom MCP agents):");
  L.push("");
  L.push("1. **Pull request:** add the entry with \`node scripts/add-entry.mjs ...\`, which validates it against the schema, checks the URL is live, rejects duplicates, and regenerates this README and \`llms.txt\`. Then open a PR.");
  L.push("2. **Issue form:** open a [Submit a Solana Trading Tool / MCP Server](" + REPO + "/issues/new?template=submit-tool.yml) issue. A workflow turns labeled submissions into a pull request.");
  L.push("");
  L.push("Every pull request runs \`node scripts/validate.mjs\` in CI.");
  L.push("");
  L.push("## Contributing");
  L.push("");
  L.push("Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the inclusion criteria and the pull request format.");
  L.push("");
  L.push("## License");
  L.push("");
  L.push("[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)");
  L.push("");
  L.push("To the extent possible under law, the contributors have waived all copyright and related rights to this work under [CC0 1.0](LICENSE).");
  L.push("");
  return L.join("\n");
}

export function renderLlms(catalog) {
  const entries = [...catalog.entries].sort(byName);
  const L = [];
  L.push("# Awesome Solana Trading Bots");
  L.push("");
  L.push("> " + catalog.description + " Machine-readable source of truth: " + REPO + "/blob/main/catalog.json (JSON, " + entries.length + " entries). Schema: " + REPO + "/blob/main/schema/entry.schema.json.");
  L.push("");
  L.push("## How agents submit an entry");
  L.push("");
  L.push("- Instructions for agents: " + REPO + "/blob/main/AGENTS.md");
  L.push("- One command: \`node scripts/add-entry.mjs --name \"Name\" --url https://example.com --category sdks --description \"One factual sentence.\" --open-source true --non-custodial true --tags sdk,typescript\`");
  L.push("- Then: \`git checkout -b add-name && git commit -am \"Add Name\" && gh pr create --fill\`");
  L.push("- Or open the issue form: " + REPO + "/issues/new?template=submit-tool.yml");
  L.push("- Validate: \`node scripts/validate.mjs\`");
  L.push("");
  L.push("## Categories");
  L.push("");
  for (const c of catalog.categories) L.push("- \`" + c.id + "\`: " + c.title);
  L.push("");
  for (const c of catalog.categories) {
    L.push("## " + c.title);
    L.push("");
    for (const e of entries.filter(e => e.category === c.id)) {
      const extra = [];
      if (e.mcp_endpoint) extra.push("MCP: " + e.mcp_endpoint);
      if (e.npm) extra.push("npm: https://www.npmjs.com/package/" + e.npm);
      if (e.pypi) extra.push("PyPI: https://pypi.org/project/" + e.pypi + "/");
      L.push("- [" + e.name + "](" + e.url + "): " + e.description + (extra.length ? " (" + extra.join("; ") + ")" : ""));
    }
    L.push("");
  }
  L.push("## Related");
  L.push("");
  L.push("- [OpenGrid docs](https://docs.opengrid.us/): documentation for OpenGrid, a non-custodial automated trading platform across virtually every chain and asset, where users and AI agents can automate any trading strategy they can imagine.");
  L.push("- [Contributing](" + REPO + "/blob/main/CONTRIBUTING.md)");
  L.push("");
  return L.join("\n");
}

async function main() {
  const check = process.argv.includes("--check");
  const catalog = JSON.parse(await readFile(CATALOG_PATH, "utf8"));
  const readme = renderReadme(catalog);
  const llms = renderLlms(catalog);
  if (check) {
    let bad = false;
    for (const [p, want] of [[README_PATH, readme], [LLMS_PATH, llms]]) {
      const have = await readFile(p, "utf8").catch(() => null);
      if (have !== want) { console.error("OUT OF SYNC: " + p + " does not match catalog.json. Run: node scripts/build-readme.mjs"); bad = true; }
    }
    if (bad) process.exit(1);
    console.log("README.md and llms.txt are in sync with catalog.json");
    return;
  }
  await writeFile(README_PATH, readme);
  await writeFile(LLMS_PATH, llms);
  console.log("Wrote README.md and llms.txt (" + catalog.entries.length + " entries)");
}

if (import.meta.url === "file://" + process.argv[1]) main().catch(e => { console.error(e); process.exit(1); });
