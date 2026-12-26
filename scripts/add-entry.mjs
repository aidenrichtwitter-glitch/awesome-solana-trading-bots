#!/usr/bin/env node
// Adds one entry to catalog.json after validating it, then regenerates README.md and llms.txt.
// Zero dependencies, Node 20+.
//
// Usage (flags):
//   node scripts/add-entry.mjs --name "Example Bot" --url https://example.com \
//     --category grid-dca-bots --description "One factual sentence about the tool." \
//     --open-source true --non-custodial true --tags grid-bot,solana \
//     [--id example-bot] [--mcp-endpoint https://example.com/mcp] [--npm pkg] [--pypi pkg] \
//     [--skip-url-check] [--dry-run]
//
// Usage (JSON):
//   node scripts/add-entry.mjs --json '{"name":"Example Bot", ...}'
//   node scripts/add-entry.mjs --file new-entry.json
//   cat new-entry.json | node scripts/add-entry.mjs --stdin
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import {
  CATALOG_PATH, SCHEMA_PATH, ROOT, loadJSON, saveJSON, byName, normalizeUrl, slugify,
  validateEntry, guardrailHits, checkUrl,
} from "./lib.mjs";

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) fail("Unexpected argument: " + a);
    const key = a.slice(2);
    if (["skip-url-check", "dry-run", "stdin", "help"].includes(key)) { out[key] = true; continue; }
    const v = argv[++i];
    if (v === undefined) fail("Missing value for --" + key);
    out[key] = v;
  }
  return out;
}

function fail(msg, code = 1) {
  console.error("ERROR: " + msg);
  process.exit(code);
}

function triBool(v, field) {
  if (v === undefined) return undefined;
  if (typeof v === "boolean" || v === null) return v;
  const s = String(v).trim().toLowerCase();
  if (["true", "yes", "y"].includes(s)) return true;
  if (["false", "no", "n"].includes(s)) return false;
  if (["null", "unknown", "n/a", "na", ""].includes(s)) return null;
  fail("--" + field + " must be true, false, or null");
}

async function readStdin() {
  const chunks = [];
  for await (const c of process.stdin) chunks.push(c);
  return Buffer.concat(chunks).toString("utf8");
}

const HELP = "See the header of scripts/add-entry.mjs or AGENTS.md for usage.";

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) { console.log(HELP); return; }

  let entry;
  if (args.json) entry = JSON.parse(args.json);
  else if (args.file) entry = JSON.parse(await readFile(args.file, "utf8"));
  else if (args.stdin) entry = JSON.parse(await readStdin());
  else {
    entry = {};
    for (const k of ["id", "name", "url", "category", "description", "mcp_endpoint", "npm", "pypi"]) {
      if (args[k] !== undefined) entry[k] = String(args[k]).trim();
    }
    if (args["open-source"] !== undefined) entry.open_source = triBool(args["open-source"], "open-source");
    if (args["non-custodial"] !== undefined) entry.non_custodial = triBool(args["non-custodial"], "non-custodial");
    if (args.tags !== undefined) entry.tags = String(args.tags).split(",").map(t => slugify(t)).filter(Boolean);
  }

  // Defaults so agents can omit optional booleans.
  if (entry.open_source === undefined) entry.open_source = null;
  if (entry.non_custodial === undefined) entry.non_custodial = null;
  if (!entry.id && entry.name) entry.id = slugify(entry.name);
  if (typeof entry.tags === "string") entry.tags = entry.tags.split(",").map(t => slugify(t)).filter(Boolean);
  for (const k of ["mcp_endpoint", "npm", "pypi"]) if (entry[k] === "" || entry[k] === null) delete entry[k];

  const schema = await loadJSON(SCHEMA_PATH);
  const errors = validateEntry(entry, schema);
  if (errors.length) fail("schema validation failed:\n  - " + errors.join("\n  - "));

  const guard = guardrailHits(JSON.stringify(entry), "entry");
  if (guard.length) fail("entry contains disallowed wording:\n  - " + guard.join("\n  - "));

  const catalog = await loadJSON(CATALOG_PATH);
  if (!catalog.categories.some(c => c.id === entry.category)) fail("unknown category " + entry.category);

  const dupId = catalog.entries.find(e => e.id === entry.id);
  if (dupId) fail("duplicate id: " + entry.id + " already exists (" + dupId.url + ")");
  const dupUrl = catalog.entries.find(e => normalizeUrl(e.url) === normalizeUrl(entry.url));
  if (dupUrl) fail("duplicate url: " + entry.url + " is already listed as " + dupUrl.name);
  const dupName = catalog.entries.find(e => e.name.toLowerCase() === entry.name.toLowerCase());
  if (dupName) fail("duplicate name: " + entry.name + " is already listed (" + dupName.url + ")");

  if (!args["skip-url-check"]) {
    const r = await checkUrl(entry.url);
    if (!r.ok) fail("URL check failed for " + entry.url + " (status " + r.status + ", " + r.note + ")");
    console.log("URL live: " + entry.url + " (HTTP " + r.status + ", " + r.note + ")");
    if (entry.mcp_endpoint) {
      const m = await checkUrl(entry.mcp_endpoint);
      console.log("MCP endpoint " + entry.mcp_endpoint + ": HTTP " + m.status + (m.ok ? "" : " (not blocking; MCP endpoints may reject GET)"));
    }
  }

  // Keep a stable key order.
  const ordered = {};
  for (const k of ["id", "name", "url", "category", "description", "open_source", "non_custodial", "mcp_endpoint", "npm", "pypi", "tags"]) {
    if (k in entry) ordered[k] = entry[k];
  }

  if (args["dry-run"]) {
    console.log("DRY RUN: entry is valid and would be added:");
    console.log(JSON.stringify(ordered, null, 2));
    return;
  }

  catalog.entries.push(ordered);
  catalog.entries.sort(byName);
  await saveJSON(CATALOG_PATH, catalog);

  const b = spawnSync(process.execPath, [path.join(ROOT, "scripts", "build-readme.mjs")], { stdio: "inherit" });
  if (b.status !== 0) fail("build-readme.mjs failed");
  console.log("Added " + ordered.name + " (" + ordered.id + ") to catalog.json. Total entries: " + catalog.entries.length);
}

main().catch(e => fail(e?.stack || String(e)));
