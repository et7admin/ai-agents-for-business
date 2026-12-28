# Customer Support & Success agent plugin

The agent side of the [Customer Support & Success manual](../../manual/customer-success/). Every skill carries out a numbered SOP and includes that SOP in its `references/` folder, so it works even when installed on its own.

## What you can ask

| Say this | Get this |
|---|---|
| "Answer this angry email" and paste it | A calm reply to check, and what to look into first |
| "This customer wants to cancel" | What their contract allows, a fair reply, and what billing must stop |
| "Which customers might leave?" | A list by risk, with the reason and the next step for each |

Everything comes back as a draft for you to check. **No code needed:** set it up in your chat app with the [chat packs](../../packs/customer-success/); start with [`support-agent`](../../packs/customer-success/support-agent/). [Getting started](../../docs/getting-started.md) shows how.

## Role agents

| Agent | Use for | Skills |
|---|---|---|
| [`support-agent`](agents/support-agent.md) | Inbound ticket triage, identity verification checks, KB-grounded replies, escalation briefs and KB drafts | `triage-ticket`, `draft-support-reply`, `escalate-issue`, `write-kb-article` |
| [`support-lead`](agents/support-lead.md) | Queue and SLA oversight, Tier 2 and major-incident communication, post-incident reviews, weekly QA sampling and KB/macro approvals | `triage-ticket`, `draft-support-reply`, `escalate-issue`, `write-kb-article` |
| [`customer-success-manager`](agents/customer-success-manager.md) | Post-sale onboarding to first value (covers `onboarding-specialist`), health scoring, QBRs, 90/60/30-day renewals, expansion handoffs and churn-save / cancellation handling | `plan-customer-onboarding`, `score-customer-health`, `prep-renewal`, `handle-cancellation-request` |

## Skills

| Skill | SOP | Max autonomy | Practice cases | What it does |
|---|---|---|---|---|
| [`triage-ticket`](skills/triage-ticket/SKILL.md) | CS-SOP-001 | A2 | 1 right, 2 with a small edit, **2 wrong** | Checks identity requirements, duplicates and fraud signals; classifies category, scores P1–P4 priority and drafts routing + first response |
| [`draft-support-reply`](skills/draft-support-reply/SKILL.md) | CS-SOP-002 | A3 | 4 right, 1 with a small edit | Troubleshoots against the knowledge base, drafts clear customer replies and internal notes, checks closing criteria and supports weekly QA |
| [`escalate-issue`](skills/escalate-issue/SKILL.md) | CS-SOP-003 | A2 | 1 right, 3 with a small edit, **1 wrong** | Builds structured escalation briefs, runs timed major-incident customer updates and drafts blameless post-incident reviews |
| [`write-kb-article`](skills/write-kb-article/SKILL.md) | CS-SOP-004 | A2 | 1 right, 3 with a small edit, **1 wrong** | Spots ticket gaps, checks for duplicates, drafts PII-free help articles and audits saved-reply macros |
| [`plan-customer-onboarding`](skills/plan-customer-onboarding/SKILL.md) | CS-SOP-005 | A3 | 1 right, 4 with a small edit | Audits the Sales handoff, prepares kickoff agendas, writes 1-page customer Success Plans and tracks milestones to first value |
| [`score-customer-health`](skills/score-customer-health/SKILL.md) | CS-SOP-006 | A3 | 2 right, 2 with a small edit, **1 wrong** | Computes 0–100 Green/Amber/Red health scores from cited signals, drafts Red/Amber recovery plans and prepares check-in / QBR briefs |
| [`prep-renewal`](skills/prep-renewal/SKILL.md) | CS-SOP-007 | A2 | 1 right, 2 with a small edit, **2 wrong** | Works the 90/60/30-day renewal calendar, builds value summaries and within-policy renewal proposals, flags exceptions and briefs Sales on expansions |
| [`handle-cancellation-request`](skills/handle-cancellation-request/SKILL.md) | CS-SOP-008 | A2 | 2 right, 3 with a small edit | Verifies cancellation authority, diagnoses churn drivers, prepares policy save options or clean offboarding, and builds human refund approval packets |

**Practice cases** shows how the skill did on made-up requests in its latest round, with a strict AI reviewer: right as it stood, right after a small edit, or wrong. Check a skill with wrong answers extra carefully. [What the numbers mean](../../templates/test-cases/README.md#results-for-version-05).

"Max autonomy" is the highest level any step in the skill may ever reach. Every skill runs at **A1** (it drafts, you review and act) unless your `business-context.md` (section 8 and CS-A) explicitly raises specific steps. Refunds, credits, out-of-policy pricing, contract signatures, access resets, legal responses and permanent deletions are always human actions. See [governance and autonomy](../../manual/00-company-foundations/governance-and-autonomy.md).

## Install

**Claude Code**
```bash
claude plugin marketplace add et7admin/ai-agents-for-business
claude plugin install business-customer-success@ai-agents-for-business
```

**Other Agent Skills tools:** copy `skills/*` into the skills folder your tool reads. Tools that support Agent Plugins 1.0 can load this folder directly (`plugin.json` is at its root).

**Chat apps:** use the generated packs in [`packs/customer-success/`](../../packs/customer-success/).

## Connectors

The plugin ships **without** connectors switched on, because every business chooses its own helpdesk, CRM, knowledge base and billing tools. [`mcp.example.json`](mcp.example.json) lists verified remote MCP servers in Agent Plugins format. Copy only the servers you use into `mcp.json` (Agent Plugins tools) or your client's MCP settings, connect billing tools with **read-only** permissions, and never enable billing (`stripe`, `intuit-quickbooks`, `xero`) or e-signature (`docusign`) connectors for frontline `support-agent` sessions. (Claude Code uses `"type": "http"` where this file says `"streamable-http"`.) Full details and safety notes are in [tools-and-mcp.md](../../manual/customer-success/tools-and-mcp.md).

## Files

| Path | Edit? |
|---|---|
| `plugin.json`, `mcp.example.json`, `skills/*/SKILL.md`, `agents/*.md` | Yes: source files |
| `skills/*/references/` | No: copied from the manual by `npm run build` |
| `.claude-plugin/plugin.json` | No: generated by `npm run build` |
