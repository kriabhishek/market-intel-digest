# Market Intelligence Digest

A daily/weekly market intelligence digest for investors, powered by Claude Code. Aggregates news, deals, policy, tech, and podcasts across your configured sectors and delivers a PDF digest.

Built for VC associates, search fund operators, and anyone who needs to stay on top of 15+ information sources without drowning.

## What It Does

Run `/market-intel` in Claude Code and get a PDF digest with:

- **3 Headlines of the Day** — the biggest stories in your sectors
- **Public/Capital Market Highlights** — earnings, analyst commentary, market signals
- **Policy & Regulation** — government actions that affect your thesis
- **Private Market / M&A** — fundraises, acquisitions, exits
- **Tech & Product** — new products, breakthroughs, competitive shifts
- **Podcast & Blog Roundup** — latest episodes and posts from sources you follow

Everything is scored against your investor profile so you only see what matters to you.

## Quick Start

### Prerequisites

- [Claude Code](https://claude.ai/claude-code) installed with an active subscription
- [Node.js](https://nodejs.org) v18+

### Install

```bash
# Clone the repo
git clone https://github.com/kriabhishek/market-intel-digest.git
cd market-intel-digest

# macOS / Linux
./install.sh

# Windows (PowerShell)
.\install.ps1
```

The installer will:
1. Check for optional tools (Firecrawl, Exa, Playwright, Whisper)
2. Install Playwright for PDF generation (if not already installed)
3. Copy the skill to `~/.claude/skills/market-intel-digest/`
4. Walk you through an onboarding questionnaire to build your investor profile

### Run Your First Digest

Open Claude Code and type:

```
/market-intel
```

That's it. The skill runs a 9-phase research pipeline and generates a PDF digest.

## Commands

| Command | What it does |
|---|---|
| `/market-intel` | Run the full digest pipeline |
| `/market-intel setup` | Re-run onboarding / edit your profile |
| `/market-intel sources` | Show configured sources and their health status |
| `/market-intel feedback` | Rate items from your last digest (improves future relevance) |
| `/market-intel add-source <url>` | Add a new source to your config |
| `/market-intel cost` | Show cumulative tool usage and costs |

## Optional Tools

The digest works with zero additional tools (using Claude's built-in web search), but quality improves significantly with:

| Tool | What it adds | Install |
|---|---|---|
| **Exa MCP** | Semantic web search — better discovery | Add to `~/.claude.json`: `"exa": {"type": "http", "url": "https://mcp.exa.ai/mcp"}` |
| **Firecrawl CLI** | Full article scraping — deeper research | `npm install -g firecrawl-cli && firecrawl login --browser` |
| **Playwright** | PDF output generation | Auto-installed by the installer |
| **Whisper CLI** | Podcast transcription (optional, heavy) | `brew install whisper-cpp` (macOS) |

If a tool is missing, the skill degrades gracefully — it never crashes.

## Sector Presets

The installer offers sector presets during onboarding:

| Preset | Sectors | Best for |
|---|---|---|
| **Climate & Energy** | Energy storage, industrial decarb, grid, physical AI, climate software | VC investors in climate tech |
| **India B2B Services** | TIC, facilities management, staffing, vertical SaaS, healthcare B2B | Search fund operators in India |
| **Custom** | You specify | Any investor |

You can also edit your profile directly at `~/.claude/data/market-intel-digest/knowledge-base/profile.json`.

## How It Works

The skill runs a 9-phase pipeline:

1. **Load State** — reads your profile, past digests (for dedup), and tool availability
2. **Headline Discovery** — searches for top stories using rotating query sets
3. **Public Markets** — earnings, analyst commentary, market signals
4. **Private Markets** — fundraises, M&A, exits
5. **Policy** — regulation, government actions, subsidies
6. **Tech** — product launches, breakthroughs
7. **Podcasts & Blogs** — new episodes and posts from tracked sources
8. **Synthesis** — cross-cutting themes, "so what" for you as an investor
9. **State Update** — saves dedup registry, rotates queries for next run

Every item is scored 1-5 against your profile. Only items scoring 4+ make the digest.

## Paywalled Sources

| Tier | Sources | How handled |
|---|---|---|
| **Open** | Canary Media, Latitude, Heatmap, Axios, SEC EDGAR | Full article scraping |
| **Snippet** | Bloomberg, S&P Global, Reuters | Exa returns title + snippet. Link to full article. |
| **Manual** | Wood Mackenzie, PitchBook, internal reports | Drop files in a local directory. The skill reads them. |

The skill never bypasses paywalls.

## Cost

Typical daily run: ~$0.05 in Exa credits + 10 Firecrawl credits. Costs are tracked and shown in the digest appendix.

## File Structure

```
~/.claude/skills/market-intel-digest/SKILL.md     ← The skill definition
~/.claude/data/market-intel-digest/
├── knowledge-base/
│   ├── profile.json                               ← Your investor profile
│   ├── taxonomies/climate-energy.md               ← Sector vocabulary
│   ├── sources/climate-energy-sources.json        ← Source config
│   └── query-banks/climate-energy-queries.json    ← Search query rotation
├── state.json                                     ← Run state (dedup, rotation, costs)
└── digests/
    └── YYYY-MM-DD/
        ├── digest.pdf                             ← Primary output
        ├── digest.html                            ← HTML version
        ├── digest.md                              ← Markdown version
        └── digest.json                            ← Structured data
```

## Contributing

To add a new sector preset:
1. Create `knowledge-base/taxonomies/your-sector.md` (follow climate-energy.md as a template)
2. Create `knowledge-base/sources/your-sector-sources.json`
3. Create `knowledge-base/query-banks/your-sector-queries.json`
4. Add the preset to the onboarding flow in `install.js`

## License

MIT
