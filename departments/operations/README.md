# Operations agent plugin

The agent side of the [Operations manual](../../manual/operations/). Every skill carries out a numbered SOP and includes that SOP in its `references/` folder, so it works even when installed on its own.

## What you can ask

| Say this | Get this |
|---|---|
| "What should I reorder?" and paste your stock list | What runs out first, how much to order, and what to check |
| "The customer wants one more thing" | Whether it is in the agreement, what it costs, and a reply |
| "Plan next week for my crew" | A schedule with who is overbooked and what could move |

Everything comes back as a draft for you to check. **No code needed:** set it up in your chat app with the [chat packs](../../packs/operations/); start with [`operations-coordinator`](../../packs/operations/operations-coordinator/). [Getting started](../../docs/getting-started.md) shows how.

## Role agents

| Agent | Use for | Skills |
|---|---|---|
| [`operations-coordinator`](agents/operations-coordinator.md) | Weekly capacity & crew schedules, stock/reorder checks, workplace & safety requests, quality logs, SOP improvements | `plan-capacity`, `check-reorder-levels`, `log-quality-issue`, `handle-facilities-request`, `propose-sop-change`, `prepare-purchase-request` |
| [`project-manager`](agents/project-manager.md) | Project intake & kickoffs, weekly RAG & RAID reports, scope/date change requests, pre-delivery quality gates, closures | `kick-off-project`, `report-project-status`, `assess-change-request`, `log-quality-issue`, `plan-capacity` |
| [`procurement-specialist`](agents/procurement-specialist.md) | Purchase requests, quote comparisons, PO drafts, supplier due diligence, periodic scorecards and renewals | `prepare-purchase-request`, `review-supplier`, `check-reorder-levels`, `log-quality-issue` |

## Skills

| Skill | SOP | Max autonomy | Practice cases | What it does |
|---|---|---|---|---|
| [`prepare-purchase-request`](skills/prepare-purchase-request/SKILL.md) | OPS-SOP-001 | A2 | 2 right, 2 with a small edit, **1 wrong** | Checks budget and quote thresholds, compares supplier quotes, drafts approval requests, POs and AP handoffs |
| [`review-supplier`](skills/review-supplier/SKILL.md) | OPS-SOP-002 | A1 | 2 right, 3 with a small edit | Tiers supplier risk, builds due diligence packs, flags contract/security/bank-fraud risks and scores renewals |
| [`kick-off-project`](skills/kick-off-project/SKILL.md) | OPS-SOP-003 | A2 | 2 right, 1 with a small edit, **2 wrong** | Checks closed-won handoffs for gaps, builds delivery milestones and RAID logs, and prepares the delivery brief for the CS kickoff (`CS-SOP-005`) |
| [`report-project-status`](skills/report-project-status/SKILL.md) | OPS-SOP-004 | A3 | 3 right, 1 with a small edit, **1 wrong** | Calculates burn vs baseline, suggests RAG status with evidence, updates RAID logs and drafts weekly or closure reports |
| [`assess-change-request`](skills/assess-change-request/SKILL.md) | OPS-SOP-004 | A1 | 2 right, 3 with a small edit | Evaluates scope, timeline or deliverable asks against the baseline, quantifies impact and routes commercial changes to sales |
| [`plan-capacity`](skills/plan-capacity/SKILL.md) | OPS-SOP-005 | A2 | 1 right, 2 with a small edit, **2 wrong** | Builds a 4–8 week capacity and utilization view, flags overloads and travel/skill conflicts, proposes rebalancing |
| [`check-reorder-levels`](skills/check-reorder-levels/SKILL.md) | OPS-SOP-006 | A2 | 2 right, 2 with a small edit, **1 wrong** | *(For businesses that hold stock)* Checks reorder points, generates blind cycle-count sheets and investigates variances |
| [`log-quality-issue`](skills/log-quality-issue/SKILL.md) | OPS-SOP-007 | A3 | 1 right, 2 with a small edit, **2 wrong** | Runs pre-delivery checklists, logs non-conformances, guides blame-free 5-Whys analysis and drafts CAPA plans |
| [`handle-facilities-request`](skills/handle-facilities-request/SKILL.md) | OPS-SOP-008 | A3 | 0 right, 4 with a small edit, **1 wrong** | Screens for immediate danger first, triages workplace/maintenance requests and routes factual safety reports |
| [`propose-sop-change`](skills/propose-sop-change/SKILL.md) | OPS-SOP-009 | A1 | 1 right, 4 with a small edit | Checks change evidence and hard-stop/RACI traceability, picks Patch/Minor/Major version bump and drafts SOP redlines |

**Practice cases** shows how the skill did on made-up requests in its latest round, with a strict AI reviewer: right as it stood, right after a small edit, or wrong. Check a skill with wrong answers extra carefully. [What the numbers mean](../../templates/test-cases/README.md#results-for-version-05).

"Max autonomy" is the ceiling the skill may ever reach. Every skill runs at **A1** (it drafts, you act) unless your `business-context.md` (`OPS-A`) raises specific steps—and hard stops (approving spend, placing orders, signing supplier contracts, committing customer scope/dates/price, approving write-offs, regulatory safety filings) always remain human. See [governance and autonomy](../../manual/00-company-foundations/governance-and-autonomy.md).

## Install

**Claude Code**
```bash
claude plugin marketplace add et7admin/ai-agents-for-business
claude plugin install business-operations@ai-agents-for-business
```

**Other Agent Skills tools:** copy `skills/*` into the skills folder your tool reads. Tools that support Agent Plugins 1.0 can load this folder directly (`plugin.json` is at its root).

**Chat apps:** use the packs in [`packs/operations/`](../../packs/operations/).

## Connectors

The plugin ships **without** connectors enabled, because project, purchasing and inventory tools vary by business. [`mcp.example.json`](mcp.example.json) lists verified remote MCP servers for common operations tools in Agent Plugins format. Copy only the ones you use into `mcp.json` (Agent Plugins tools) or your client's MCP settings. (Claude Code uses `"type": "http"` where this file says `"streamable-http"`.) Details and safety notes are in [tools-and-mcp.md](../../manual/operations/tools-and-mcp.md).

## Files

| Path | Edit? |
|---|---|
| `plugin.json`, `mcp.example.json`, `skills/*/SKILL.md`, `agents/*.md` | Yes: source files |
| `skills/*/references/` | No: copied from the manual by `npm run build` |
| `.claude-plugin/plugin.json` | No: generated by `npm run build` |
