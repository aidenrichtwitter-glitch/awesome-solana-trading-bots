#!/usr/bin/env node
// Converts a GitHub issue-form body (from the "Submit a Solana Trading Tool / MCP Server" form)
// into an entry JSON object on stdout. Reads the body from $ISSUE_BODY or stdin.
import { slugify } from "./lib.mjs";

async function readStdin() {
  const chunks = [];
  for await (const c of process.stdin) chunks.push(c);
  return Buffer.concat(chunks).toString("utf8");
}

const LABELS = {
  "tool name": "name",
  "url": "url",
  "category": "category",
  "description": "description",
  "open source": "open_source",
  "non-custodial": "non_custodial",
  "tags": "tags",
  "mcp endpoint (optional)": "mcp_endpoint",
  "npm package (optional)": "npm",
  "pypi package (optional)": "pypi",
};

function parse(body) {
  const fields = {};
  const parts = body.replace(/\r/g, "").split(/^### /m).slice(1);
  for (const part of parts) {
    const nl = part.indexOf("\n");
    const label = (nl === -1 ? part : part.slice(0, nl)).trim().toLowerCase();
    let value = nl === -1 ? "" : part.slice(nl + 1).trim();
    if (value === "_No response_") value = "";
    const key = LABELS[label];
    if (key) fields[key] = value;
  }
  return fields;
}

function tri(v) {
  const s = (v || "").trim().toLowerCase();
  if (s.startsWith("yes")) return true;
  if (s.startsWith("no") && !s.startsWith("not")) return false;
  return null;
}

const body = process.env.ISSUE_BODY ?? (await readStdin());
const f = parse(body);
if (!f.name || !f.url || !f.category || !f.description) {
  console.error("ERROR: issue body is missing required fields (Tool name, URL, Category, Description).");
  process.exit(1);
}
const entry = {
  id: slugify(f.name),
  name: f.name,
  url: f.url.trim(),
  category: f.category.trim(),
  description: f.description.replace(/\s+/g, " ").trim(),
  open_source: tri(f.open_source),
  non_custodial: tri(f.non_custodial),
  tags: (f.tags || "").split(",").map(t => slugify(t)).filter(Boolean),
};
for (const k of ["mcp_endpoint", "npm", "pypi"]) if (f[k]) entry[k] = f[k].trim();
process.stdout.write(JSON.stringify(entry, null, 2) + "\n");
