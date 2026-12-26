#!/usr/bin/env node
// Validates catalog.json, schema conformance, duplicates, guardrails, generated-file sync,
// and (unless --no-urls) that every entry URL is live. Zero dependencies, Node 20+.
// Usage: node scripts/validate.mjs [--no-urls]
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import {
  ROOT, CATALOG_PATH, SCHEMA_PATH, README_PATH, LLMS_PATH, loadJSON, byName, normalizeUrl,
  validateEntry, guardrailHits, checkUrl, mapLimit,
} from "./lib.mjs";
import { renderReadme, renderLlms } from "./build-readme.mjs";

const errors = [];
const warnings = [];

async function main() {
  const checkUrls = !process.argv.includes("--no-urls");
  const catalog = await loadJSON(CATALOG_PATH);
  const schema = await loadJSON(SCHEMA_PATH);

  if (!Array.isArray(catalog.entries)) errors.push("catalog.json: entries must be an array");
  if (!Array.isArray(catalog.categories)) errors.push("catalog.json: categories must be an array");
  const catIds = new Set((catalog.categories || []).map(c => c.id));

  const ids = new Map(), urls = new Map(), names = new Map();
  for (const [i, e] of (catalog.entries || []).entries()) {
    const label = "entry[" + i + "] " + (e?.name ?? "?");
    for (const err of validateEntry(e, schema)) errors.push(label + ": " + err);
    if (!e || typeof e !== "object") continue;
    if (e.category && !catIds.has(e.category)) errors.push(label + ": unknown category " + e.category);
    if (e.id) { if (ids.has(e.id)) errors.push(label + ": duplicate id " + e.id); ids.set(e.id, true); }
    if (e.url) { const n = normalizeUrl(e.url); if (urls.has(n)) errors.push(label + ": duplicate url " + e.url + " (also " + urls.get(n) + ")"); urls.set(n, e.name); }
    if (e.name) { const n = e.name.toLowerCase(); if (names.has(n)) errors.push(label + ": duplicate name " + e.name); names.set(n, true); }
    for (const h of guardrailHits(JSON.stringify(e), label)) errors.push(h);
  }

  const sorted = [...(catalog.entries || [])].sort(byName).map(e => e.id).join(",");
  if ((catalog.entries || []).map(e => e.id).join(",") !== sorted) errors.push("catalog.json: entries are not in alphabetical order by name");

  for (const c of catalog.categories || []) {
    if (!(catalog.entries || []).some(e => e.category === c.id)) warnings.push("category " + c.id + " has no entries");
  }

  const readme = await readFile(README_PATH, "utf8").catch(() => null);
  const llms = await readFile(LLMS_PATH, "utf8").catch(() => null);
  if (readme !== renderReadme(catalog)) errors.push("README.md is out of sync with catalog.json (run node scripts/build-readme.mjs)");
  if (llms !== renderLlms(catalog)) errors.push("llms.txt is out of sync with catalog.json (run node scripts/build-readme.mjs)");

  // Every catalog URL must appear in README.md.
  for (const e of catalog.entries || []) {
    if (readme !== null && !readme.includes("](" + e.url + ")")) errors.push("README.md is missing link " + e.url);
  }

  // Guardrails across all text files in the repo.
  async function walk(dir) {
    const out = [];
    for (const d of await readdir(dir, { withFileTypes: true })) {
      if ([".git", "node_modules"].includes(d.name)) continue;
      const p = path.join(dir, d.name);
      if (d.isDirectory()) out.push(...await walk(p));
      else if (/\.(md|txt|json|mjs|yml|yaml)$/.test(d.name) || d.name === "LICENSE") out.push(p);
    }
    return out;
  }
  for (const f of await walk(ROOT)) {
    const text = await readFile(f, "utf8");
    for (const h of guardrailHits(text, path.relative(ROOT, f))) errors.push("guardrail " + h);
  }

  let urlResults = [];
  if (checkUrls) {
    const targets = [];
    for (const e of catalog.entries || []) if (e.url) targets.push({ name: e.name, url: e.url });
    urlResults = await mapLimit(targets, 8, async t => ({ ...t, ...(await checkUrl(t.url)) }));
    for (const r of urlResults) {
      const line = (r.ok ? "OK  " : "FAIL") + " HTTP " + r.status + " " + r.url + (r.note && !r.ok ? " (" + r.note + ")" : r.status === 403 ? " (" + r.note + ")" : "");
      console.log(line);
      if (!r.ok) errors.push("broken URL: " + r.url + " (HTTP " + r.status + ", " + r.note + ")");
    }
  }

  for (const w of warnings) console.warn("WARN: " + w);
  if (errors.length) {
    console.error("\n" + errors.length + " error(s):");
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }
  console.log("\nValidation passed: " + catalog.entries.length + " entries, 0 errors" + (checkUrls ? ", " + urlResults.filter(r => r.ok).length + "/" + urlResults.length + " URLs live" : "") + ", README.md and llms.txt in sync, 0 guardrail hits.");
}

main().catch(e => { console.error(e); process.exit(1); });
