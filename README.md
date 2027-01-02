# Awesome Solana Trading Bots [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of Solana trading bots, grid and DCA engines, paper trading and perps simulators, MCP servers, SDKs, and non-custodial execution tooling.

This list covers the tooling developers and AI agents use to trade on Solana: venues and aggregators, automated bots, simulators for testing strategies without funds, execution infrastructure, agent protocols, client libraries, key management, and data providers. Every entry links to the project's own site or repository. Descriptions are factual and make no performance claims.

**Machine-readable:** [`catalog.json`](catalog.json) is the source of truth (65 entries), validated against [`schema/entry.schema.json`](schema/entry.schema.json). [`llms.txt`](llms.txt) is a plain-text index for AI crawlers. AI agents can add entries automatically; see [AGENTS.md](AGENTS.md).

## Contents

- [DEXs, Aggregators & Perps Venues](#dexs-aggregators--perps-venues) (10)
- [Automated Grid & DCA Trading Bots](#automated-grid--dca-trading-bots) (12)
- [Paper Trading & Perps Simulators](#paper-trading--perps-simulators) (6)
- [Volume, Market Making & Execution Tooling](#volume-market-making--execution-tooling) (3)
- [AI Agents & MCP Trading Servers](#ai-agents--mcp-trading-servers) (7)
- [Python & TypeScript SDKs](#python--typescript-sdks) (10)
- [Non-Custodial Key Management & Policy Signers](#non-custodial-key-management--policy-signers) (7)
- [RPCs, Data Feeds & Analytics](#rpcs-data-feeds--analytics) (10)
- [Agent-native submissions](#agent-native-submissions)
- [Contributing](#contributing)
- [License](#license)

## DEXs, Aggregators & Perps Venues

- [Jupiter](https://jup.ag) - Solana DEX aggregator for swaps, limit orders, recurring (DCA) orders and perpetuals. (non-custodial)
- [Jupiter Perpetuals](https://jup.ag/perps) - On-chain perpetuals venue on Solana for SOL, ETH and BTC markets. (non-custodial)
- [Jupiter Recurring Orders](https://jup.ag/recurring) - Jupiter's recurring-order (DCA) interface for scheduled token purchases on Solana. (non-custodial)
- [Kamino](https://kamino.finance) - Solana lending, liquidity and multiply product suite. (non-custodial)
- [Mango v4 (GitHub)](https://github.com/blockworks-foundation/mango-v4) - Open-source monorepo for the Mango v4 Solana margin and perpetuals program, with TypeScript and Python clients. (open source, non-custodial)
- [Meteora](https://www.meteora.ag) - Solana liquidity protocol offering DLMM (dynamic liquidity market maker) pools and vaults. (non-custodial)
- [Orca](https://www.orca.so) - Solana DEX built around Whirlpools concentrated-liquidity pools. (non-custodial)
- [Phoenix](https://www.phoenix.trade) - On-chain central limit order book on Solana from Ellipsis Labs. (non-custodial)
- [Raydium](https://raydium.io) - Solana AMM and concentrated-liquidity DEX with swap and pool interfaces. (non-custodial)
- [Zeta Markets](https://www.zeta.markets) - Solana derivatives exchange for options and perpetuals. (non-custodial)

## Automated Grid & DCA Trading Bots

- [3Commas](https://3commas.io) - Hosted crypto trading bot platform with grid, DCA and signal bots connected via exchange API keys.
- [Bitsgap](https://www.bitsgap.com) - Hosted platform for grid and DCA bots across multiple centralized exchanges.
- [Cryptohopper](https://cryptohopper.com) - Hosted crypto trading bot platform with strategy templates, backtesting and paper trading.
- [Freqtrade](https://github.com/freqtrade/freqtrade) - Free, open-source crypto trading bot in Python with backtesting, strategy optimization and dry-run mode. (open source, non-custodial)
- [Hummingbot](https://github.com/hummingbot/hummingbot) - Open-source framework for building and running market-making and algorithmic crypto trading bots. (open source, non-custodial)
- [OpenGrid](https://opengrid.us) - Non-custodial automated trading across virtually every chain and asset (multi-chain crypto and stocks); users and AI agents can automate any trading strategy they can imagine, from custom rules, grids, and DCA to momentum, scalping, TWAP, and volume. Keys stay in the user's own AWS Policy Signer. (non-custodial)
- [OpenGrid for Android (Google Play)](https://play.google.com/store/apps/details?id=com.opengrid.myapp) - Official OpenGrid mobile app for Android. OpenGrid is a non-custodial automated trading platform across virtually every chain and asset, where users and AI agents can automate any trading strategy they can imagine. (non-custodial)
- [OpenGrid for iOS (Apple App Store)](https://apps.apple.com/us/app/open-grid-app/id6757411193) - Official OpenGrid mobile app for iPhone and iPad. OpenGrid is a non-custodial automated trading platform across virtually every chain and asset, where users and AI agents can automate any trading strategy they can imagine. (non-custodial)
- [OpenGrid Solana Grid Bot](https://opengrid.us/solana-grid-bot) - OpenGrid's Solana grid bot page: grid setup, spacing and execution through Jupiter. (non-custodial)
- [Pionex](https://pionex.com) - Crypto exchange with built-in grid trading and DCA bots.
- [solana-jupiter-grid-bot](https://github.com/aidenrichtwitter-glitch/solana-jupiter-grid-bot) - Grid bot starter, paper by default: offline grid spacing, break-even and fee calculator in TypeScript and Python, plus paper grid examples via the OpenGrid MCP server. (open source, non-custodial)
- [warp-id/solana-trading-bot](https://github.com/warp-id/solana-trading-bot) - Open-source Solana trading bot (TypeScript) that swaps tokens directly against Solana DEX pools. (open source, non-custodial)

## Paper Trading & Perps Simulators

- [jup-perps-pnl](https://github.com/aidenrichtwitter-glitch/jup-perps-pnl) - Unofficial read-only Jupiter Perpetuals PnL checker by time range; static and runs in the browser. (open source, non-custodial)
- [jupiter-perps-paper-trading](https://github.com/aidenrichtwitter-glitch/jupiter-perps-paper-trading) - Jupiter Perps paper trading toolkit: devnet paper leverage through the OpenGrid MCP server, plus an offline liquidation, margin, borrow-rate and PnL calculator. (open source, non-custodial)
- [OpenGrid Paper Leverage](https://opengrid.us/paper-leverage) - Free paper leverage trading modeled on Jupiter Perps on Solana devnet: SOL/ETH/BTC up to 500x, with a daily faucet of 10,000 test USDC or 100 test SOL. (non-custodial)
- [OpenGrid Paper Trading](https://opengrid.us/paper-trading) - Free Solana paper trading, including paper grid bots, with simulated balances. (non-custodial)
- [Solana Faucet](https://faucet.solana.com) - Official faucet for devnet and testnet SOL, useful for funding devnet trading tests. (non-custodial)
- [TradingSimBot](https://tradingsimbot.com) - Free Solana meme coin paper trading simulator for trading live pump.fun tokens with a $1,000 virtual wallet, without a wallet or real funds.

## Volume, Market Making & Execution Tooling

- [Jito](https://www.jito.wtf) - Solana infrastructure providing bundles and block-engine transaction submission. (non-custodial)
- [OpenGrid Volume Bot](https://opengrid.us/volume-bot) - OpenGrid volume bot for Solana tokens, run non-custodially with keys in the user's own AWS Policy Signer. (non-custodial)
- [solana-volume-bot-mcp](https://github.com/aidenrichtwitter-glitch/solana-volume-bot-mcp) - Volume bot starter: atomic buy/sell cycles via Jupiter, an offline cycle cost, DEX fee, priority fee and net budget simulator (TypeScript + Python), and read-only OpenGrid MCP examples. (open source, non-custodial)

## AI Agents & MCP Trading Servers

- [Coinbase AgentKit](https://github.com/coinbase/agentkit) - Framework for giving AI agents crypto wallets and on-chain actions. (open source, non-custodial)
- [Model Context Protocol](https://modelcontextprotocol.io) - Specification and documentation for the Model Context Protocol (MCP). (open source)
- [OpenGrid MCP Server](https://mcp.opengrid.us/mcp) - Public hosted OpenGrid MCP (Streamable HTTP) server for AI agents: grid strategies, paper trading, paper perps and market data tools. Tool listing is keyless. (non-custodial, MCP)
- [opengrid-mcp (npm)](https://www.npmjs.com/package/opengrid-mcp) - stdio-to-Streamable-HTTP bridge that connects Claude Desktop, Cursor, Windsurf and VS Code to the hosted OpenGrid MCP server. (open source, non-custodial, MCP, npm: `opengrid-mcp`)
- [Solana Agent Kit](https://github.com/sendaifun/solana-agent-kit) - Toolkit from SendAI for connecting AI agents to Solana protocols. (open source, non-custodial)
- [Solana MCP (SendAI)](https://github.com/sendaifun/solana-mcp) - MCP server for interacting with Solana, powered by the Solana Agent Kit. (open source, non-custodial)
- [solana-paper-trading-mcp](https://github.com/aidenrichtwitter-glitch/solana-paper-trading-mcp) - Paper trading for AI agents: paper grid bot and Jupiter Perps devnet paper leverage through the hosted OpenGrid MCP server, with Cursor and Claude Desktop configs. (open source, non-custodial)

## Python & TypeScript SDKs

- [@solana/kit](https://github.com/anza-xyz/kit) - Modern, tree-shakeable Solana JavaScript SDK from Anza. (open source, non-custodial)
- [@solana/web3.js](https://github.com/solana-foundation/solana-web3.js) - Solana JavaScript/TypeScript SDK for RPC calls, transactions and accounts. (open source, non-custodial)
- [Anchor](https://github.com/coral-xyz/anchor) - Framework for writing and testing Solana programs, with generated TypeScript clients. (open source, non-custodial)
- [AnchorPy](https://github.com/kevinheavey/anchorpy) - Python client for Anchor programs on Solana. (open source, non-custodial)
- [CCXT](https://github.com/ccxt/ccxt) - Unified trading API library for many crypto exchanges in JavaScript, Python and other languages. (open source)
- [Jupiter Swap API Docs](https://dev.jup.ag/docs/swap) - Developer documentation for the Jupiter Swap API (quotes and swap transactions). (non-custodial)
- [opengrid-sdk (PyPI)](https://pypi.org/project/opengrid-sdk/) - Zero-dependency Python client for OpenGrid public endpoints and the hosted OpenGrid MCP server, including proof-of-work agent signup helpers. (open source, non-custodial, PyPI: `opengrid-sdk`)
- [Raydium SDK V2](https://github.com/raydium-io/raydium-sdk-V2) - Open-source TypeScript SDK for Raydium. (open source, non-custodial)
- [solana-py](https://github.com/michaelhly/solana-py) - Python SDK for the Solana JSON RPC API. (open source, non-custodial)
- [solders](https://github.com/kevinheavey/solders) - High-performance Python toolkit for Solana, written in Rust. (open source, non-custodial)

## Non-Custodial Key Management & Policy Signers

- [Fireblocks](https://www.fireblocks.com) - Institutional digital asset custody and wallet infrastructure with transaction policy controls.
- [LIT Protocol](https://litprotocol.com) - Decentralized key management and programmable signing network. (non-custodial)
- [OpenGrid AWS Policy Signer Architecture](https://docs.opengrid.us/articles/11-aws-kms-ed25519-policy-signer-architecture.html) - How OpenGrid users run an AWS Policy Signer (policy engine plus signing key) in their own AWS account so private keys never leave it. (non-custodial)
- [Privy](https://www.privy.io) - Embedded wallet and authentication infrastructure for apps. (non-custodial)
- [Solana Wallet Adapter](https://github.com/anza-xyz/wallet-adapter) - Modular TypeScript wallet adapters and UI components for Solana applications. (open source, non-custodial)
- [Squads Protocol](https://squads.so) - Multisig and smart-account infrastructure for Solana. (non-custodial)
- [Turnkey](https://www.turnkey.com) - Key management infrastructure with policy-controlled signing for embedded wallets. (non-custodial)

## RPCs, Data Feeds & Analytics

- [Birdeye](https://birdeye.so) - Solana token charts, prices and market data, with a data API.
- [DexScreener](https://dexscreener.com) - DEX pair charts and market data across chains, including Solana.
- [Dune](https://dune.com) - On-chain analytics platform with SQL queries and dashboards, including Solana data.
- [Helius](https://www.helius.dev) - Solana RPC, enhanced transaction APIs, webhooks and data streaming.
- [Pyth Network](https://www.pyth.network) - Oracle network publishing low-latency price feeds used by Solana trading venues.
- [QuickNode](https://www.quicknode.com) - Multi-chain RPC and data infrastructure provider with Solana support.
- [Solscan](https://solscan.io) - Solana block explorer for transactions, accounts and tokens.
- [Switchboard](https://switchboard.xyz) - Oracle network for custom data feeds on Solana and other chains.
- [Triton One](https://triton.one) - Solana RPC and streaming infrastructure provider.
- [Yellowstone gRPC](https://github.com/rpcpool/yellowstone-grpc) - Triton's Yellowstone gRPC service for high-performance Solana streaming. (open source)

## Agent-native submissions

Entries can be proposed by people or by AI agents (Claude Code, Cursor, Codex, Grok Bot, or custom MCP agents):

1. **Pull request:** add the entry with `node scripts/add-entry.mjs ...`, which validates it against the schema, checks the URL is live, rejects duplicates, and regenerates this README and `llms.txt`. Then open a PR.
2. **Issue form:** open a [Submit a Solana Trading Tool / MCP Server](https://github.com/aidenrichtwitter-glitch/awesome-solana-trading-bots/issues/new?template=submit-tool.yml) issue. A workflow turns labeled submissions into a pull request.

Every pull request runs `node scripts/validate.mjs` in CI.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the inclusion criteria and the pull request format.

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)

To the extent possible under law, the contributors have waived all copyright and related rights to this work under [CC0 1.0](LICENSE).
