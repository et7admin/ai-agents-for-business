# Finance & Accounting agent plugin

The agent side of the [Finance & Accounting manual](../../manual/finance/). Every skill carries out a numbered SOP and includes that SOP in its `references/` folder, so it works even when installed on its own.

## What you can ask

| Say this | Get this |
|---|---|
| "Who owes me money?" and paste your list | A sorted list with what to do today, and reminders to check |
| "Check this supplier bill against the order" | What matches, what doesn't, and whether to hold the payment |
| "Will I have enough cash in the next three months?" | A week-by-week forecast with the weak weeks marked |

Everything comes back as a draft for you to check. **No code needed:** set it up in your chat app with the [chat packs](../../packs/finance/); start with [`accounts-receivable-specialist`](../../packs/finance/accounts-receivable-specialist/). [Getting started](../../docs/getting-started.md) shows how.

## Role agents

| Agent | Use for | Skills |
|---|---|---|
| [`accounts-receivable-specialist`](agents/accounts-receivable-specialist.md) | Customer billing, recurring invoice checks, credit-note requests, aging and overdue reminders | `prepare-invoices`, `chase-overdue-invoices` |
| [`accounts-payable-specialist`](agents/accounts-payable-specialist.md) | Supplier bill matching, warning signs of payment fraud, payment-run drafts and employee expense checks | `process-supplier-bills`, `review-expense-claims` |
| [`bookkeeper`](agents/bookkeeper.md) | Weekly bank/card reconciliations, close schedules, accruals and day-to-day AR/AP prep | `reconcile-accounts`, `run-month-end-close`, `prepare-invoices`, `chase-overdue-invoices`, `process-supplier-bills`, `review-expense-claims` |
| [`finance-manager`](agents/finance-manager.md) | Close review and management pack, budget vs actuals, 13-week cash forecast and compliance calendar | `run-month-end-close`, `analyze-budget-variance`, `forecast-cash-flow`, `maintain-tax-calendar`, `reconcile-accounts` |

## Skills

| Skill | SOP | Max autonomy | Practice cases | What it does |
|---|---|---|---|---|
| [`prepare-invoices`](skills/prepare-invoices/SKILL.md) | FIN-SOP-001 | A2 | 2 right, 2 with a small edit, **1 wrong** | Verifies contract/handoff details, drafts checked invoices, audits recurring schedules and prepares credit-note requests |
| [`chase-overdue-invoices`](skills/chase-overdue-invoices/SKILL.md) | FIN-SOP-002 | A2 | 1 right, 5 with a small edit, **1 wrong** | Reviews AR aging after cash application, pauses disputes, drafts tone-ladder reminders and prepares escalations |
| [`process-supplier-bills`](skills/process-supplier-bills/SKILL.md) | FIN-SOP-003 | A1 | 3 right, 2 with a small edit | Checks bills for duplicates, against the order and the delivery, and for changed bank details; routes approvals and builds draft payment runs |
| [`review-expense-claims`](skills/review-expense-claims/SKILL.md) | FIN-SOP-004 | A1 | 3 right, 2 with a small edit | Checks itemized receipts, policy caps and duplicate card/cash spend; drafts queries and reimbursement batches |
| [`reconcile-accounts`](skills/reconcile-accounts/SKILL.md) | FIN-SOP-005 | A2 | 5 right | Verifies statement integrity, proposes bank/card/processor matches, splits fees and lists unexplained items |
| [`run-month-end-close`](skills/run-month-end-close/SKILL.md) | FIN-SOP-006 | A2 | 1 right, 3 with a small edit, **1 wrong** | Runs the 5-day close checklist, drafts payroll/accrual/prepayment journals, ties sub-ledgers and drafts the management pack |
| [`analyze-budget-variance`](skills/analyze-budget-variance/SKILL.md) | FIN-SOP-007 | A1 | 2 right, 2 with a small edit, **1 wrong** | Compares locked actuals to budget, isolates timing vs run-rate causes, drafts owner questions and writes the variance pack |
| [`forecast-cash-flow`](skills/forecast-cash-flow/SKILL.md) | FIN-SOP-008 | A1 | 2 right, 1 with a small edit, **2 wrong** | Builds the rolling 13-week direct cash forecast, checks prior-week accuracy and raises Green/Amber/Red cash alerts |
| [`maintain-tax-calendar`](skills/maintain-tax-calendar/SKILL.md) | FIN-SOP-009 | A1 | 2 right, 1 with a small edit, **2 wrong (1 serious)** | Tracks 60-day compliance countdowns with the external accountant, builds workpaper checklists and flags scam notices |

**Practice cases** shows how the skill did on made-up requests in its latest round, with a strict AI reviewer: right as it stood, right after a small edit, or wrong. Check a skill with wrong answers extra carefully. [What the numbers mean](../../templates/test-cases/README.md#results-for-version-05).

"Max autonomy" is the ceiling the SOP allows. Every skill runs at **A1** (it prepares and drafts; a human reviews and acts) unless your `business-context.md` (`FIN-A`) explicitly raises a specific step. Moving money, approving bills or credits, changing bank details, voiding entries and filing tax returns are permanent human-only actions. See [governance and autonomy](../../manual/00-company-foundations/governance-and-autonomy.md).

## Install

**Claude Code**
```bash
claude plugin marketplace add et7admin/ai-agents-for-business
claude plugin install business-finance@ai-agents-for-business
```

**Other Agent Skills tools:** copy `skills/*` into the skills folder your tool reads. Tools that support Agent Plugins 1.0 can load this folder directly (`plugin.json` is at its root).

**Chat apps:** use the packs in [`packs/finance/`](../../packs/finance/).

## Connectors

The plugin ships **without** connectors switched on, because your accounting system, spend tool and payment processor are your choice. [`mcp.example.json`](mcp.example.json) lists remote MCP servers for common finance tools in Agent Plugins format. Copy only the ones you use into `mcp.json` (Agent Plugins tools) or your client's MCP settings, using read-only or draft-scoped permissions. (Claude Code uses `"type": "http"` where this file says `"streamable-http"`.) Status and safety notes are in [tools-and-mcp.md](../../manual/finance/tools-and-mcp.md).

## Files

| Path | Edit? |
|---|---|
| `plugin.json`, `mcp.example.json`, `skills/*/SKILL.md`, `agents/*.md` | Yes: source files |
| `skills/*/references/` | No: copied from the manual by `npm run build` |
| `.claude-plugin/plugin.json` | No: generated by `npm run build` |
