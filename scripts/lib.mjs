// Shared helpers for the catalog scripts. Zero dependencies, Node 20+.
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { spawnSync } from "node:child_process";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const CATALOG_PATH = path.join(ROOT, "catalog.json");
export const SCHEMA_PATH = path.join(ROOT, "schema", "entry.schema.json");
export const README_PATH = path.join(ROOT, "README.md");
export const LLMS_PATH = path.join(ROOT, "llms.txt");

// Hosts that answer automated GET requests with 403 (bot protection) but are live.
export const BOT_PROTECTED_HOSTS = new Set(["www.npmjs.com", "npmjs.com", "dexscreener.com", "www.dexscreener.com", "3commas.io", "www.3commas.io", "pypi.org", "cryptohopper.com", "www.cryptohopper.com", "pionex.com", "www.pionex.com"]);

export const GUARDRAIL_PATTERNS = [
  "dri" + "ft", "policy " + "vault", "open" + "mev", "launch" + "pad", "nft " + "access",
  "grid " + "token", "ios " + "app", "/inv" + "est", "reward " + "bucket", "fee " + "return",
].map(w => new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"));

export async function loadJSON(p) { return JSON.parse(await readFile(p, "utf8")); }
export async function saveJSON(p, v) { await writeFile(p, JSON.stringify(v, null, 2) + "\n"); }

export function byName(a, b) {
  const x = a.name.toLowerCase(), y = b.name.toLowerCase();
  return x < y ? -1 : x > y ? 1 : 0;
}

export function normalizeUrl(u) {
  try {
    const url = new URL(u);
    url.hash = "";
    let s = url.toString();
    s = s.replace(/\/+$/, "");
    return s.toLowerCase();
  } catch { return String(u).toLowerCase(); }
}

export function slugify(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// Minimal JSON Schema validator covering the keywords used in entry.schema.json.
export function validateEntry(entry, schema) {
  const errors = [];
  if (entry === null || typeof entry !== "object" || Array.isArray(entry)) return ["entry must be a JSON object"];
  const props = schema.properties;
  for (const k of schema.required) if (!(k in entry)) errors.push(`missing required field "${k}"`);
  if (schema.additionalProperties === false) {
    for (const k of Object.keys(entry)) if (!(k in props)) errors.push(`unknown field "${k}"`);
  }
  for (const [k, v] of Object.entries(entry)) {
    const p = props[k];
    if (!p) continue;
    const types = Array.isArray(p.type) ? p.type : [p.type];
    const actual = v === null ? "null" : Array.isArray(v) ? "array" : typeof v;
    if (!types.includes(actual)) { errors.push(`"${k}" must be ${types.join(" or ")}, got ${actual}`); continue; }
    if (actual === "string") {
      if (p.minLength !== undefined && v.length < p.minLength) errors.push(`"${k}" is shorter than ${p.minLength} characters`);
      if (p.maxLength !== undefined && v.length > p.maxLength) errors.push(`"${k}" is longer than ${p.maxLength} characters`);
      if (p.pattern && !new RegExp(p.pattern).test(v)) errors.push(`"${k}" does not match ${p.pattern}: ${JSON.stringify(v)}`);
      if (p.enum && !p.enum.includes(v)) errors.push(`"${k}" must be one of: ${p.enum.join(", ")}`);
    }
    if (actual === "array") {
      if (p.minItems !== undefined && v.length < p.minItems) errors.push(`"${k}" needs at least ${p.minItems} item(s)`);
      if (p.maxItems !== undefined && v.length > p.maxItems) errors.push(`"${k}" allows at most ${p.maxItems} items`);
      if (p.uniqueItems && new Set(v).size !== v.length) errors.push(`"${k}" has duplicate items`);
      for (const item of v) {
        if (typeof item !== "string") { errors.push(`"${k}" items must be strings`); continue; }
        if (p.items?.pattern && !new RegExp(p.items.pattern).test(item)) errors.push(`"${k}" item ${JSON.stringify(item)} does not match ${p.items.pattern}`);
      }
    }
  }
  return errors;
}

export function guardrailHits(text, label) {
  const hits = [];
  for (const re of GUARDRAIL_PATTERNS) {
    const m = text.match(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g"));
    if (m) hits.push(`${label}: ${m.length} hit(s) for /${re.source}/${re.flags}`);
  }
  return hits;
}

// Fallback for hosts that fingerprint Node's fetch and answer 403: ask curl, if installed.
function curlStatus(u, timeoutMs) {
  const secs = String(Math.ceil(timeoutMs / 1000));
  for (const method of ["GET", "HEAD"]) {
    const args = ["-s", "-o", "/dev/null", "-L", "--max-time", secs, "-A", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36", "-w", "%{http_code}"];
    if (method === "HEAD") args.push("-I");
    const r = spawnSync("curl", [...args, u], { encoding: "utf8" });
    if (r.error) return null;
    const status = Number((r.stdout || "").trim()) || 0;
    if (status >= 200 && status < 400) return status;
  }
  return 0;
}

export async function checkUrl(u, { timeoutMs = 20000, retries = 2 } = {}) {
  let host = "";
  try { host = new URL(u).hostname; } catch { return { ok: false, status: 0, note: "invalid URL" }; }
  let last = { ok: false, status: 0, note: "not checked" };
  for (let attempt = 0; attempt <= retries; attempt++) {
    for (const method of ["GET", "HEAD"]) {
      try {
        const res = await fetch(u, {
          method, redirect: "follow",
          signal: AbortSignal.timeout(timeoutMs),
          headers: { "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36", accept: "text/html,application/json;q=0.9,*/*;q=0.8" },
        });
        const status = res.status;
        try { await res.body?.cancel(); } catch {}
        if (status >= 200 && status < 400) return { ok: true, status, note: method };
        if (status === 403 && BOT_PROTECTED_HOSTS.has(host)) return { ok: true, status, note: "403 from bot-protected host, treated as live" };
        if (status === 403) {
          const c = curlStatus(u, timeoutMs);
          if (c && c >= 200 && c < 400) return { ok: true, status: c, note: "curl fallback after fetch 403" };
        }
        last = { ok: false, status, note: method };
        if (status === 429 || status >= 500) continue;
        if (method === "GET" && (status === 405 || status === 403)) continue;
        return last;
      } catch (e) {
        last = { ok: false, status: 0, note: `${method} failed: ${e?.cause?.code || e?.name || e}` };
      }
    }
    if (attempt < retries) await new Promise(r => setTimeout(r, 2000 * (attempt + 1)));
  }
  return last;
}

export async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) { const idx = i++; out[idx] = await fn(items[idx], idx); }
  }));
  return out;
}
