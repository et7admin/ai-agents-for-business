# Marketing agent plugin

The agent side of the [Marketing manual](../../manual/marketing/). Every skill carries out a numbered SOP and includes that SOP in its `references/` folder, so it works even when installed on its own.

## What you can ask

| Say this | Get this |
|---|---|
| "Write a newsletter about our new service" | A draft with subject lines, and a list of checks before you send it |
| "Is this ad safe to publish?" | Each claim you can't prove yet, and a safer wording |
| "Can I email this list?" | Who you may write to, who to leave out, and why |

Everything comes back as a draft for you to check. **No code needed:** set it up in your chat app with the [chat packs](../../packs/marketing/); start with [`content-marketer`](../../packs/marketing/content-marketer/). [Getting started](../../docs/getting-started.md) shows how.

## Role agents

| Agent | Use for | Skills |
|---|---|---|
| [`demand-generation-manager`](agents/demand-generation-manager.md) | Quarterly plans, campaign briefs and launch checks, email campaigns, claim reviews and funnel performance (also covers `head-of-marketing` in a small business) | `plan-marketing-quarter`, `plan-campaign`, `build-email-campaign`, `review-brand-and-claims`, `report-marketing-performance` |
| [`content-marketer`](agents/content-marketer.md) | Content briefs and drafts, brand/claim audits, web/SEO page checks, email copy and social calendars/replies | `write-marketing-content`, `review-brand-and-claims`, `audit-web-page`, `draft-social-posts`, `build-email-campaign` |
| [`marketing-operations`](agents/marketing-operations.md) | Lead scoring and sales handoff, campaign UTM/launch QA, email list/consent hygiene, web tracking checks and weekly/monthly KPI reports | `route-marketing-leads`, `plan-campaign`, `build-email-campaign`, `audit-web-page`, `report-marketing-performance` |

## Skills

| Skill | SOP | Max autonomy | Practice cases | What it does |
|---|---|---|---|---|
| [`plan-marketing-quarter`](skills/plan-marketing-quarter/SKILL.md) | MKT-SOP-001 | A1 | 0 right, 3 with a small edit, **2 wrong** | Reverse funnel math from sales targets, ICP check, channel mix, draft budget and measurement plan |
| [`plan-campaign`](skills/plan-campaign/SKILL.md) | MKT-SOP-002 | A2 | 1 right, 2 with a small edit, **2 wrong (1 serious)** | One-page campaign brief, asset list, UTM table, pre-launch checklist, sales note and post-launch review |
| [`write-marketing-content`](skills/write-marketing-content/SKILL.md) | MKT-SOP-003 | A2 | 3 right, 2 with a small edit | Content brief and sourced, on-brand copy draft with `[NEEDS SOURCE]` flags where evidence is missing |
| [`review-brand-and-claims`](skills/review-brand-and-claims/SKILL.md) | MKT-SOP-003 | A1 | 2 right, 2 with a small edit, **1 wrong** | Checks voice, claim substantiation, comparative evidence, testimonial/likeness permissions, AI disclosures and legal triggers |
| [`build-email-campaign`](skills/build-email-campaign/SKILL.md) | MKT-SOP-004 | A3 | 4 right, 1 with a small edit | Email consent and segment checks, copy, pre-send checklist, gated send approval and immediate opt-out/bounce suppression |
| [`route-marketing-leads`](skills/route-marketing-leads/SKILL.md) | MKT-SOP-005 | A3 | 4 right, 1 with a small edit | Duplicate/customer check, fit + engagement scoring, MQL handoff into SAL-SOP-001 and consented Grade C / Grade D feedback handling |
| [`audit-web-page`](skills/audit-web-page/SKILL.md) | MKT-SOP-006 | A2 | 3 right, 2 with a small edit | On-page SEO, accessibility basics, redirect, claim and tracking checks plus exact metadata/copy fixes |
| [`draft-social-posts`](skills/draft-social-posts/SKILL.md) | MKT-SOP-007 | A2 | 1 right, 4 with a small edit | Weekly social calendar, channel-native posts, inbox triage, routine reply drafts and complaint/press/crisis escalations |
| [`report-marketing-performance`](skills/report-marketing-performance/SKILL.md) | MKT-SOP-008 | A2 | 0 right, 4 with a small edit, **1 wrong** | Weekly pulse, reconciled monthly KPIs, multi-view attribution with caveats, and keep/fix/pause/reallocate proposals |

**Practice cases** shows how the skill did on made-up requests in its latest round, with a strict AI reviewer: right as it stood, right after a small edit, or wrong. Check a skill with wrong answers extra carefully. [What the numbers mean](../../templates/test-cases/README.md#results-for-version-05).

"Max autonomy" is the most the skill may ever do. Every skill runs at **A1** (it drafts, you act) unless your `business-context.md` (MKT-A) raises it. Publishing is never above **A2**, and spending or changing ad budgets is always human-only. See [governance and autonomy](../../manual/00-company-foundations/governance-and-autonomy.md).

## Install

**Claude Code**
```bash
claude plugin marketplace add et7admin/ai-agents-for-business
claude plugin install business-marketing@ai-agents-for-business
```

**Other Agent Skills tools:** copy `skills/*` into the skills folder your tool reads. Tools that support Agent Plugins 1.0 can load this folder directly (`plugin.json` is at its root).

**Chat apps:** use the packs in [`packs/marketing/`](../../packs/marketing/).

## Connectors

The plugin ships **without** connectors switched on, because which CRM, email platform, CMS and analytics tool you use is your choice. [`mcp.example.json`](mcp.example.json) lists verified remote MCP servers for common marketing tools in Agent Plugins format. Copy the ones you use into `mcp.json` (Agent Plugins tools) or your tool's MCP settings. (Claude Code uses `"type": "http"` where this file says `"streamable-http"`.) Status and safety notes are in [tools-and-mcp.md](../../manual/marketing/tools-and-mcp.md).

## Files

| Path | Edit? |
|---|---|
| `plugin.json`, `mcp.example.json`, `skills/*/SKILL.md`, `agents/*.md` | Yes: source files |
| `skills/*/references/` | No: copied from the manual by `npm run build` |
| `.claude-plugin/plugin.json` | No: generated by `npm run build` |
