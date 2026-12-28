# AI Agents for Business

## Start here: chase your late invoices in ten minutes

See who owes you money, what to do about each one today, and polite reminders ready for you to check. You need an AI chat app, such as Claude, ChatGPT, Gemini or Copilot. There is nothing to install.

**[Open the ten-minute guide →](start-here/late-invoices.md)**

You copy one text, paste it into a new chat and type `SAMPLE` to try it on a made-up list. The AI only writes drafts. You check them and send them yourself.

## What this project is

**A plain-English operations manual for small and mid-sized businesses, paired with AI skills that follow those written procedures step by step.**

If you run a business of 1 to 200 people, this repository gives you two things that work together or on their own:
- **A written operations manual** for seven core departments—clear procedures (SOPs), who owns each step (RACI), handoffs between teams, and spreadsheet-ready KPIs. You can use the manual without any AI at all.
- **On-demand AI skills and role assistants** built directly from those procedures. They run **interactively when you ask them** inside your chat app or AI tool (for example, *"draft a quote from these discovery notes"* or *"check this supplier bill against the PO"*). They are **not** unattended 24/7 background bots watching your inbox or bank account on their own.

**Draft by default, human on every high-stakes step.** Every skill starts at **A1 (draft only)**: the agent prepares the email, checklist, report or form update, and a person reviews and sends or applies it. Eight **hard stops** are never automated under any setting: signing contracts, moving money, pricing outside policy, people decisions (hiring, firing, pay, ratings), legal or regulatory commitments, irreversible deletion, changing access or security settings, and first contact with executives, press, investors or regulators. See [governance and autonomy](manual/00-company-foundations/governance-and-autonomy.md).

**These rules are written instructions, not locks.** An AI model can misread them or be tricked into ignoring them. What truly blocks an action is the access you give: connect read-only or draft-only accounts where you can, never connect an agent to a login that can release payments, and answer every connector's own confirmation yourself.

> **Status:** v0.5. Seven core departments are live: **60 SOPs, 101 KPIs, 66 skills and 23 role agents**. An eight-panel domain and safety audit with independent file-by-file verification was completed for v0.2 (see [CHANGELOG.md](CHANGELOG.md)). Flagged legal and technical claims were checked against primary sources where that was possible; where it was not, the text uses general wording and says so. Live MCP endpoints are drawn from documented vendor configs and have not been end-to-end integration-tested across every tenant, and nothing here is legal, tax or employment advice—have a qualified professional in your jurisdiction review regulated procedures before adopting them. See the [roadmap](ROADMAP.md).

---

## Why this exists

Most "AI agents for business" collections are lists of prompts. They tell a model to *act like* a sales rep or an HR manager, without saying what the process is, who approves exceptions, where one department hands work to the next, or how results are measured.

This repo starts from how a well-run small business actually operates:

| Layer | What it gives you | Where it lives |
|---|---|---|
| **Operations manual** | Department charters, roles and RACI, numbered SOPs, workflows, KPIs, tool stacks | [`manual/`](manual/) |
| **Agent plugins** | Skills mapped to exact SOP steps, role agents that coordinate them, optional connector configs | [`departments/`](departments/) |
| **Chat-app packs** | Ready-to-paste role instructions and knowledge bundles for non-technical chat tools | [`packs/`](packs/) |
| **Governance** | Autonomy levels (`A0`–`A3`), eight hard stops, kill switch, [agent-incident playbook](manual/00-company-foundations/agent-incidents.md), and [Adopting an agent](manual/00-company-foundations/adopting-agents.md): test it on real cases and run it in the shadow before you rely on it | [`manual/00-company-foundations/`](manual/00-company-foundations/) |
| **Vertical overlays** | Industry-specific SOPs, compliance rules and KPIs layered on top of the departments | [`verticals/`](verticals/) *(planned)* |

Every skill names the exact SOP steps it carries out (`metadata.sop_steps`), and its autonomy ceiling cannot exceed those steps.

**Tool skills vs. process skills.** Software vendors ship skills inside their connectors that teach an agent *how to click or call their product*. This repo ships the layer above: *how to run the department*—which work comes first, what checks prevent fraud or mistakes, and who signs off. Our skills name capabilities ("the CRM", "the accounting system") so they work whether you use HubSpot, Xero, Microsoft 365 or a spreadsheet.

## Departments

| Department | Manual | Agent plugin | SOPs | Skills | Agents | Tried | Status |
|---|---|---|---|---|---|---|---|
| Company foundations | [manual](manual/00-company-foundations/) | — | — | — | — | — | ✅ v0.2 |
| Sales | [manual](manual/sales/) | [`business-sales`](departments/sales/) | 8 | 10 | 4 | 10 of 10 | ✅ v0.2 (reference) |
| Marketing | [manual](manual/marketing/) | [`business-marketing`](departments/marketing/) | 8 | 9 | 3 | 9 of 9 | ✅ v0.2 |
| Customer Support & Success | [manual](manual/customer-success/) | [`business-customer-success`](departments/customer-success/) | 8 | 8 | 3 | 8 of 8 | ✅ v0.2 |
| HR / People | [manual](manual/hr/) | [`business-hr`](departments/hr/) | 9 | 10 | 3 | 10 of 10 | ✅ v0.2 |
| IT | [manual](manual/it/) | [`business-it`](departments/it/) | 9 | 10 | 3 | 10 of 10 | ✅ v0.2 |
| Finance & Accounting | [manual](manual/finance/) | [`business-finance`](departments/finance/) | 9 | 9 | 4 | 9 of 9 | ✅ v0.2 |
| Operations | [manual](manual/operations/) | [`business-operations`](departments/operations/) | 9 | 10 | 3 | 10 of 10 | ✅ v0.2 |
| Legal & Compliance, Procurement, Product, Executive | — | — | — | — | — | — | Later |

**Tried** counts the skills that were run on made-up [practice cases](templates/test-cases/README.md) with their present wording. "Changed since" means that the skill, its procedure or its cases were edited after its last try. Each department page shows how well every skill did. No real business has tested any of them yet, as far as we know, so check every draft yourself. In the [latest results](templates/test-cases/README.md#results-for-version-05), about 4 in 10 answers were right as they stood, 4 in 10 needed a small edit and 2 in 10 failed.

Departments connect where work crosses teams: Sales' closed-deal handoff feeds Customer Success onboarding, Operations delivery planning and Finance invoicing; Operations purchase requests flow through IT security review (for software or data) to supplier setup and Finance bill matching; and HR joiner, mover and leaver notices drive IT access changes.

## Three ways to use it today

New here? Try the [ten-minute guide](start-here/late-invoices.md) first. These three are the next step.

**1. As a plain operations manual (no AI or code needed).** Read the procedures right here on GitHub, or click **Code → Download ZIP** and copy the SOPs, RACI charts and KPI tables into your company wiki or handbook. Start with [company foundations](manual/00-company-foundations/), then pick the department that hurts most today.

**2. In a chat app — no code needed** (Claude Projects, ChatGPT custom GPTs, Microsoft Copilot agents). Open [`packs/`](packs/) and choose a role folder: paste `INSTRUCTIONS.md` into the project or GPT instructions, and upload `KNOWLEDGE.md` plus your filled-in `business-context.md` as knowledge files.

**3. In an AI agent tool** (Claude Code, Codex, Cursor, GitHub Copilot, VS Code, Gemini CLI and others supporting [Agent Skills](https://agentskills.io) and [Agent Plugins](https://agent-plugins.org)).

Claude Code:

```bash
claude plugin marketplace add et7admin/ai-agents-for-business
claude plugin install business-sales@ai-agents-for-business
# plus any of: business-marketing, business-customer-success, business-hr,
#              business-it, business-finance, business-operations
```

Other tools: copy `departments/<department>/skills/` into your tool's skills folder (such as `.agents/skills/` or `.claude/skills/`). Full macOS/Linux and Windows PowerShell commands are in [getting started](docs/getting-started.md).

**One connector URL (preview):** A read-only MCP server in [`servers/skills-mcp/`](servers/skills-mcp/) serves all department skills through the [Skills over MCP](https://modelcontextprotocol.io/extensions/skills/overview) extension (`io.modelcontextprotocol/skills`) over Streamable HTTP or stdio, so teams can subscribe to every skill from a single endpoint. Client and SDK support for the extension is still rolling out; see [`servers/skills-mcp/README.md`](servers/skills-mcp/README.md) for local and self-hosted setup.

### Tell the agents about your business

Copy [`templates/business-context.md`](templates/business-context.md) to a private file named `business-context.md` outside any public repo, fill in what you sell, your roles, tools and approval limits, and paste in the `templates/business-context/<dept>.md` sections you use. Keep confidential details (pay bands, break-glass accounts, bank details and cash floors) in a separate role-restricted `business-context.restricted.md`—never in shared chat projects. Every skill reads `business-context.md` first, so the same procedures fit a 3-person agency and a 150-person distributor.

## Design principles

1. **Manual first.** Agents carry out documented procedures. They don't invent a process on the fly.
2. **Humans approve what matters.** Every SOP step has an autonomy ceiling (`A0`–`A3`), starting at `A1` by default, with connector confirmations for `A2`, rate caps and system-log review for `A3`, a kill switch, and eight non-negotiable [hard stops](manual/00-company-foundations/governance-and-autonomy.md#hard-stops).
3. **Vendor-neutral.** Written once in open formats (Agent Skills `SKILL.md` and Agent Plugins `plugin.json`/`mcp.example.json`), then built for specific tools.
4. **Works without connectors.** Every skill works from pasted text or uploaded files when no MCP connector is attached.
5. **Measurable.** Every SOP links to KPIs with spreadsheet-ready formulas, data sources, starter-target caveats and anti-gaming notes.

## Repository layout

```
start-here/                 One-page guide for a first try in a chat app
manual/                     Business operations manual (plain Markdown)
  00-company-foundations/   Governance, agent incidents, roles directory, company map, operating rhythm
  <dept>/                   Charter, roles & RACI, SOPs, workflows, KPIs, map, tools & MCP
departments/                One Agent Plugin per department
  <dept>/
    plugin.json             Agent Plugins 1.0 manifest
    mcp.example.json        Connector options to copy (none are switched on by default)
    skills/<skill>/SKILL.md Agent Skills, each mapped to SOP steps
    agents/<role>.md        Role agents that coordinate the skills
    .claude-plugin/         Generated Claude Code adapter (do not edit)
packs/                      Generated copy-paste packs for chat apps (do not edit)
templates/                  Templates for SOPs, KPIs, skills, agents and business context, plus starter test cases
schemas/                    Closed JSON Schemas for SOP, KPI, role, skill and agent files
scripts/                    validate.mjs, build.mjs, maps.mjs, lib.mjs
servers/skills-mcp/         Read-only Skills over MCP server (stdio and Streamable HTTP)
docs/                       Architecture, getting started, authoring guide
```

## Contributing

Contributions are welcome, especially from people who have run these functions in a real business. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/authoring-guide.md](docs/authoring-guide.md). Every pull request runs `npm run check`.

## Disclaimer

This repo gives general operational guidance, not legal, tax, financial or employment advice. Check SOPs that touch regulated areas (employment law, privacy, marketing consent, workplace safety, payments, contracts) with a qualified professional in your jurisdiction before you adopt them. You are responsible for what your agents do. Start at `A1` and raise autonomy only when the results earn it.

## License

[MIT](LICENSE). Use it, adapt it, sell services built on it.
