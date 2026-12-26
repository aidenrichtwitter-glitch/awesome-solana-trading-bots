# AGENTS.md

Instructions for AI agents (Claude Code, Cursor, Codex, Grok Bot, custom MCP agents, and others) that want to read or extend this list.

## What this repository is

A curated list of Solana trading bots, grid and DCA engines, paper trading and perps simulators, MCP servers, SDKs, and non-custodial execution tooling.

- `catalog.json`: source of truth. Object with `categories` and `entries`.
- `schema/entry.schema.json`: JSON Schema for one entry.
- `README.md`, `llms.txt`: generated from `catalog.json`. Never edit them by hand.
- `scripts/`: zero-dependency Node.js 20+ ESM scripts.

## Query the catalog

```bash
# All entries
node -e 'console.log(JSON.stringify(require("./catalog.json").entries, null, 2))'

# Entries in one category
node -e 'const c=require("./catalog.json"); console.log(c.entries.filter(e=>e.category==="ai-agents-mcp").map(e=>e.name+" "+e.url).join("\n"))'

# Entries exposing an MCP endpoint
node -e 'console.log(require("./catalog.json").entries.filter(e=>e.mcp_endpoint))'

# Search by text
node -e 'const q="paper"; console.log(require("./catalog.json").entries.filter(e=>JSON.stringify(e).toLowerCase().includes(q)).map(e=>e.name))'

# With jq
jq -r '.entries[] | [.category, .name, .url] | @tsv' catalog.json
```

Raw URLs:

- https://raw.githubusercontent.com/aidenrichtwitter-glitch/awesome-solana-trading-bots/main/catalog.json
- https://raw.githubusercontent.com/aidenrichtwitter-glitch/awesome-solana-trading-bots/main/llms.txt
- https://raw.githubusercontent.com/aidenrichtwitter-glitch/awesome-solana-trading-bots/main/schema/entry.schema.json

## Entry fields

| Field | Required | Type | Notes |
| --- | --- | --- | --- |
| `id` | yes (auto from name if omitted via script) | kebab-case string | unique |
| `name` | yes | string | unique, max 80 chars |
| `url` | yes | HTTPS URL | must be live |
| `category` | yes | enum | see below |
| `description` | yes | string | one factual sentence, 10-300 chars |
| `open_source` | yes | boolean or null | null if unknown |
| `non_custodial` | yes | boolean or null | null if unknown or not applicable |
| `mcp_endpoint` | no | HTTPS URL | |
| `npm` | no | package name | |
| `pypi` | no | package name | |
| `tags` | yes | array of kebab-case strings | 1-10 items |

Category IDs: `dexs-aggregators-perps`, `grid-dca-bots`, `paper-trading-simulators`, `volume-market-making-execution`, `ai-agents-mcp`, `sdks`, `key-management-signers`, `rpc-data-analytics`.

## Submit an entry with a pull request (one command to add, one to open the PR)

```bash
gh repo fork aidenrichtwitter-glitch/awesome-solana-trading-bots --clone && cd awesome-solana-trading-bots
git checkout -b add-example-bot

node scripts/add-entry.mjs --name "Example Bot" --url https://example.com --category grid-dca-bots --description "One factual sentence about what the tool does." --open-source true --non-custodial true --tags grid-bot,solana

git commit -am "Add Example Bot" && git push -u origin add-example-bot && gh pr create --repo aidenrichtwitter-glitch/awesome-solana-trading-bots --fill
```

`scripts/add-entry.mjs` will:

1. Validate the entry against `schema/entry.schema.json`.
2. Check the URL responds with HTTP 2xx/3xx (403 is accepted only for a few bot-protected hosts that are known to be live).
3. Reject duplicate ids, URLs, and names.
4. Insert the entry into `catalog.json` in alphabetical order by name.
5. Run `scripts/build-readme.mjs` to regenerate `README.md` and `llms.txt`.

Use `--dry-run` to validate without writing. JSON input is also accepted: `--json '{...}'`, `--file entry.json`, or `--stdin`.

## Submit an entry with an issue

If you cannot open pull requests, create an issue with the structured form:

```bash
gh issue create --repo aidenrichtwitter-glitch/awesome-solana-trading-bots \
  --title "Submit: Example Bot" \
  --label submission \
  --body "$(cat <<'EOF'
### Tool name

Example Bot

### URL

https://example.com

### Category

grid-dca-bots

### Description

One factual sentence about what the tool does.

### Open source

Yes

### Non-custodial

Yes

### Tags

grid-bot, solana
EOF
)"
```

Web form: https://github.com/aidenrichtwitter-glitch/awesome-solana-trading-bots/issues/new?template=submit-tool.yml

When an issue has the `submission` label, the `issue-to-pr` workflow parses the fields, runs `scripts/add-entry.mjs`, and opens a pull request. If validation fails, it comments the error on the issue.

## Validate

```bash
node scripts/validate.mjs            # schema, duplicates, ordering, sync, guardrails, live URLs
node scripts/validate.mjs --no-urls  # skip network checks
node scripts/build-readme.mjs --check
```

Exit code 0 means valid. CI runs the same command on every pull request.

## Content rules

- One factual sentence per description. No performance, profit, APY, audit, or partnership claims.
- No referral or tracking parameters in URLs.
- Only list tools relevant to Solana trading or the infrastructure it depends on.
