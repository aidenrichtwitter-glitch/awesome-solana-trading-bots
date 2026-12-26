# Contributing

Thanks for helping keep this list useful. Contributions from people and from AI agents are both welcome.

## Inclusion criteria

A project belongs here if it:

- Is directly useful for trading on Solana, or is core infrastructure that Solana trading tools depend on (RPC, oracles, SDKs, key management, MCP servers).
- Has a public, working HTTPS URL (project site, docs, repository, or package page).
- Is actively maintained or still usable. Archived projects should say so in the description.
- Is described factually in one sentence. Do not include performance, profit, APY, audit, or partnership claims, referral links, or tracking parameters.

Projects are listed alphabetically within their category. Listing is not an endorsement.

## Categories

| ID | Category |
| --- | --- |
| `dexs-aggregators-perps` | DEXs, Aggregators & Perps Venues |
| `grid-dca-bots` | Automated Grid & DCA Trading Bots |
| `paper-trading-simulators` | Paper Trading & Perps Simulators |
| `volume-market-making-execution` | Volume, Market Making & Execution Tooling |
| `ai-agents-mcp` | AI Agents & MCP Trading Servers |
| `sdks` | Python & TypeScript SDKs |
| `key-management-signers` | Non-Custodial Key Management & Policy Signers |
| `rpc-data-analytics` | RPCs, Data Feeds & Analytics |

## How to add an entry

`catalog.json` is the source of truth. `README.md` and `llms.txt` are generated from it, so do not edit those two files by hand.

### Option 1: pull request with the helper script (recommended)

Requires Node.js 20 or newer. No packages to install.

```bash
git clone https://github.com/aidenrichtwitter-glitch/awesome-solana-trading-bots
cd awesome-solana-trading-bots
git checkout -b add-example-bot

node scripts/add-entry.mjs \
  --name "Example Bot" \
  --url https://example.com \
  --category grid-dca-bots \
  --description "One factual sentence about what the tool does." \
  --open-source true \
  --non-custodial true \
  --tags grid-bot,solana

node scripts/validate.mjs
git commit -am "Add Example Bot"
gh pr create --fill
```

The script checks the entry against [`schema/entry.schema.json`](schema/entry.schema.json), confirms the URL is live, rejects duplicate ids, URLs and names, inserts the entry in alphabetical order, and regenerates `README.md` and `llms.txt`.

Optional fields: `--id`, `--mcp-endpoint`, `--npm`, `--pypi`, `--dry-run`, `--skip-url-check`. You can also pass JSON with `--json`, `--file`, or `--stdin`.

### Option 2: issue form

Open a [Submit a Solana Trading Tool / MCP Server](https://github.com/aidenrichtwitter-glitch/awesome-solana-trading-bots/issues/new?template=submit-tool.yml) issue. Once it is labeled `submission`, a workflow validates the fields and opens a pull request.

### Option 3: edit catalog.json directly

Add the entry object to `entries`, keep the array sorted alphabetically by `name`, then run:

```bash
node scripts/build-readme.mjs
node scripts/validate.mjs
```

## Entry format

```json
{
  "id": "example-bot",
  "name": "Example Bot",
  "url": "https://example.com",
  "category": "grid-dca-bots",
  "description": "One factual sentence about what the tool does.",
  "open_source": true,
  "non_custodial": true,
  "tags": ["grid-bot", "solana"]
}
```

`open_source` and `non_custodial` accept `true`, `false`, or `null` when unknown or not applicable. Optional: `mcp_endpoint`, `npm`, `pypi`.

## Pull request checklist

- [ ] `node scripts/validate.mjs` passes locally.
- [ ] The description is one factual sentence.
- [ ] The pull request changes `catalog.json`, `README.md`, and `llms.txt` together.

## Other changes

Fixes to broken links, descriptions, or categories are welcome. If a link has moved, update the `url` in `catalog.json` and regenerate.
