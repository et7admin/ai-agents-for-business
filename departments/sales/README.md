# Sales agent plugin

The agent side of the [Sales manual](../../manual/sales/). Every skill carries out a numbered SOP and includes that SOP in its `references/` folder, so it works even when installed on its own.

## What you can ask

| Say this | Get this |
|---|---|
| "Is this lead worth my time?" and paste the message | A grade with the reasons, what to find out next, and a reply to check |
| "Turn my call notes into a follow-up email" | A short email, the notes for your customer list, and the promises to watch |
| "Draft a quote from these notes" | A proposal at your list price, with what is still missing |

Everything comes back as a draft for you to check. **No code needed:** set it up in your chat app with the [chat packs](../../packs/sales/); start with [`account-executive`](../../packs/sales/account-executive/). [Getting started](../../docs/getting-started.md) shows how.

## Role agents

| Agent | Use for | Skills |
|---|---|---|
| [`sales-development-rep`](agents/sales-development-rep.md) | New leads, prospect research, outreach and replies | `qualify-lead`, `research-prospect`, `draft-outreach` |
| [`account-executive`](agents/account-executive.md) | Call prep and summaries, proposals, follow-ups, handoffs | `research-prospect`, `prep-discovery-call`, `summarize-sales-call`, `build-proposal`, `draft-outreach`, `handoff-closed-deal` |
| [`sales-manager`](agents/sales-manager.md) | Pipeline review and forecast, win/loss, deal risk | `review-pipeline`, `analyze-win-loss`, `audit-crm-hygiene` |
| [`sales-operations`](agents/sales-operations.md) | CRM hygiene, reports, KPI calculations | `audit-crm-hygiene`, `review-pipeline` |

## Skills

| Skill | SOP | Max autonomy | Practice cases | What it does |
|---|---|---|---|---|
| [`qualify-lead`](skills/qualify-lead/SKILL.md) | SAL-SOP-001 | A3 | 4 right, 1 with a small edit | Grades an inbound lead A–D, picks the route, drafts the reply and CRM update |
| [`research-prospect`](skills/research-prospect/SKILL.md) | SAL-SOP-002 | A1 | 5 right | Exclusion check, company snapshot, trigger events, contacts, angle and sequence |
| [`draft-outreach`](skills/draft-outreach/SKILL.md) | SAL-SOP-002 | A3 | 3 right, 1 with a small edit, **1 wrong** | Personalized emails and sequences; replies to interest, objections, referrals and opt-outs |
| [`prep-discovery-call`](skills/prep-discovery-call/SKILL.md) | SAL-SOP-003 | A2 | 3 right, 2 with a small edit | Call plan: context, attendees, hypotheses, scorecard gaps, questions, objections |
| [`summarize-sales-call`](skills/summarize-sales-call/SKILL.md) | SAL-SOP-003, 007 | A3 | 2 right, 1 with a small edit, **2 wrong** | Transcript → summary, scorecard, stage recommendation, CRM update, follow-up |
| [`build-proposal`](skills/build-proposal/SKILL.md) | SAL-SOP-004 | A2 | 3 right, 1 with a small edit, **1 wrong** | Readiness check, price build within policy, approval requests, proposal draft, error check |
| [`review-pipeline`](skills/review-pipeline/SKILL.md) | SAL-SOP-005 | A3 | 0 right, 5 with a small edit | Snapshot, coverage, changes, risk flags, suggested forecast categories, meeting agenda |
| [`handoff-closed-deal`](skills/handoff-closed-deal/SKILL.md) | SAL-SOP-006 | A3 | 1 right, 4 with a small edit | Paperwork check, cited handoff package, billing request, intro and welcome drafts |
| [`audit-crm-hygiene`](skills/audit-crm-hygiene/SKILL.md) | SAL-SOP-007 | A1 | 2 right, 3 with a small edit | Data-quality checks, per-owner fix lists, duplicates, stale deals, completeness score |
| [`analyze-win-loss`](skills/analyze-win-loss/SKILL.md) | SAL-SOP-008 | A1 | 2 right, 2 with a small edit, **1 wrong** | Evidence packs, reason classification, themes, recommendations |

**Practice cases** shows how the skill did on made-up requests in its latest round, with a strict AI reviewer: right as it stood, right after a small edit, or wrong. Check a skill with wrong answers extra carefully. [What the numbers mean](../../templates/test-cases/README.md#results-for-version-05).

"Max autonomy" is the most the skill may ever do. Every skill runs at **A1** (it drafts, you act) unless your `business-context.md` (section 8 / SAL-A) raises it. See [governance and autonomy](../../manual/00-company-foundations/governance-and-autonomy.md).

## Install

**Claude Code**
```bash
claude plugin marketplace add et7admin/ai-agents-for-business
claude plugin install business-sales@ai-agents-for-business
```

**Other Agent Skills tools:** copy `skills/*` into the skills folder your tool reads. Tools that support Agent Plugins 1.0 can load this folder directly (`plugin.json` is at its root).

**Chat apps:** use the packs in [`packs/sales/`](../../packs/sales/).

## Connectors

The plugin ships **without** connectors switched on, because which CRM, email and calendar you use is your choice. [`mcp.example.json`](mcp.example.json) lists remote MCP servers for common sales tools in Agent Plugins format. Copy the ones you use into `mcp.json` (Agent Plugins tools) or your tool's MCP settings. (Claude Code uses `"type": "http"` where this file says `"streamable-http"`.) Status and notes are in [tools-and-mcp.md](../../manual/sales/tools-and-mcp.md).

## Files

| Path | Edit? |
|---|---|
| `plugin.json`, `mcp.example.json`, `skills/*/SKILL.md`, `agents/*.md` | Yes: source files |
| `skills/*/references/` | No: copied from the manual by `npm run build` |
| `.claude-plugin/plugin.json` | No: generated by `npm run build` |
