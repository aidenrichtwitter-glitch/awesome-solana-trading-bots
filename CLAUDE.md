# CLAUDE.md

Claude Code and other coding agents: follow [AGENTS.md](AGENTS.md). It explains how to query `catalog.json`, add an entry with `node scripts/add-entry.mjs`, validate with `node scripts/validate.mjs`, and open a pull request or submission issue.

Key rules:

- `catalog.json` is the source of truth. Do not hand-edit `README.md` or `llms.txt`; run `node scripts/build-readme.mjs`.
- Descriptions are one factual sentence with no performance, profit, APY, audit, or partnership claims.
- Run `node scripts/validate.mjs` before committing.
