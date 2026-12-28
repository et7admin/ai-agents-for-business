# HR / People agent plugin

The agent side of the [HR / People manual](../../manual/hr/). Every skill carries out a numbered SOP and includes that SOP in its `references/` folder, so it works even when installed on its own.

## What you can ask

| Say this | Get this |
|---|---|
| "Write a job ad for a bookkeeper" | A clear ad with must-haves, and questions to settle first |
| "Someone starts on Monday. What do I need to do?" | A day-by-day checklist with who does what |
| "Can they take this week off?" | The balance check, who covers, and a reply. Medical and family leave goes to a person |

Everything comes back as a draft for you to check. **No code needed:** set it up in your chat app with the [chat packs](../../packs/hr/); start with [`hr-generalist`](../../packs/hr/hr-generalist/). [Getting started](../../docs/getting-started.md) shows how.

## Role agents

| Agent | Use for | Skills |
|---|---|---|
| [`recruiter`](agents/recruiter.md) | Job descriptions, structured applicant screening, interview scorecards, offer drafts and candidate updates | `write-job-description`, `screen-candidates`, `build-interview-kit`, `draft-offer-letter` |
| [`hr-generalist`](agents/hr-generalist.md) | Onboarding, handbook questions, leave administration, offboarding, review cycle coordination and payroll change prep | `plan-employee-onboarding`, `answer-policy-question`, `process-leave-request`, `run-offboarding-checklist`, `prepare-payroll-changes`, `prep-performance-review` |
| [`line-manager`](agents/line-manager.md) | Hiring prep, interview kits, 30/60/90 onboarding plans, 1:1 and review evidence, routine leave checks and transition plans | `write-job-description`, `build-interview-kit`, `plan-employee-onboarding`, `prep-performance-review`, `process-leave-request`, `run-offboarding-checklist` |

## Skills

| Skill | SOP | Max autonomy | Practice cases | What it does |
|---|---|---|---|---|
| [`write-job-description`](skills/write-job-description/SKILL.md) | HR-SOP-001 | A2 | 0 right, 4 with a small edit, **1 wrong** | Headcount business case, 90-day/12-month outcomes, job-related criteria, inclusive-language check and job description draft |
| [`screen-candidates`](skills/screen-candidates/SKILL.md) | HR-SOP-002 | A3 | 2 right, 2 with a small edit, **1 wrong** | Logs applications (A3 applies to ATS logging only); evaluates stated evidence at A1 for human decision; drafts sourcing notices, screen invites and updates (A2) |
| [`build-interview-kit`](skills/build-interview-kit/SKILL.md) | HR-SOP-003 | A2 | 3 right, 1 with a small edit, **1 wrong** | Competency-mapped interview plan, behavioral questions, 1–4 anchored scorecards and pre-debrief evidence compilation |
| [`draft-offer-letter`](skills/draft-offer-letter/SKILL.md) | HR-SOP-003 | A1 | 1 right, 3 with a small edit, **1 wrong** | Checks offer terms against approved band, flags exceptions, populates approved offer, contract/particulars and IP/confidentiality templates, and drafts finalist updates |
| [`plan-employee-onboarding`](skills/plan-employee-onboarding/SKILL.md) | HR-SOP-004 | A2 | 0 right, 3 with a small edit, **2 wrong (1 serious)** | Pre-start checklist, day-one contract/IP check, IT starter request, welcome email, 30/60/90-day outcomes plan and check-in guides |
| [`answer-policy-question`](skills/answer-policy-question/SKILL.md) | HR-SOP-005 | A2 | 3 right, 2 with a small edit | Answers routine employee questions strictly from the handbook with citations; escalates complaints, medical or legal matters confidentially |
| [`prep-performance-review`](skills/prep-performance-review/SKILL.md) | HR-SOP-006 | A1 | 4 right, **1 wrong** | Organizes full-period evidence in Situation–Behavior–Impact format, checks for recency/personality bias, drafts cycle prompts, discussion guides and IT mover notices |
| [`process-leave-request`](skills/process-leave-request/SKILL.md) | HR-SOP-007 | A2 | 3 right, 2 with a small edit | Routes statutory/medical leave confidentially to HR; checks balances and coverage for routine PTO; drafts handoff and return notes |
| [`run-offboarding-checklist`](skills/run-offboarding-checklist/SKILL.md) | HR-SOP-008 | A2 | 0 right, 3 with a small edit, **2 wrong (1 serious)** | Dated offboarding plan, work transition, same-day IT revocation request with legal-hold flag, final-pay input check and voluntary exit interview guide |
| [`prepare-payroll-changes`](skills/prepare-payroll-changes/SKILL.md) | HR-SOP-009 | A1 | 0 right, 2 with a small edit, **3 wrong (1 serious)** | Consolidates starters, changes, hours, leave and leavers; reconciles headcount; flags missing approvals, variances and bank-change fraud |

**Practice cases** shows how the skill did on made-up requests in its latest round, with a strict AI reviewer: right as it stood, right after a small edit, or wrong. Check a skill with wrong answers extra carefully. [What the numbers mean](../../templates/test-cases/README.md#results-for-version-05).

"Max autonomy" is the ceiling a skill may ever reach. Every skill runs at **A1** (it drafts, you act) unless your `business-context.md` raises specific steps, and **people decisions, contract signing, access changes and moving money are permanent human hard stops**. See [governance and autonomy](../../manual/00-company-foundations/governance-and-autonomy.md).

## Install

**Claude Code**
```bash
claude plugin marketplace add et7admin/ai-agents-for-business
claude plugin install business-hr@ai-agents-for-business
```

**Other Agent Skills tools:** copy `skills/*` into the skills folder your tool reads. Tools that support Agent Plugins 1.0 can load this folder directly (`plugin.json` is at its root).

**Chat apps:** use the packs in [`packs/hr/`](../../packs/hr/).

## Connectors

The plugin ships **without** connectors switched on, because which HR system, ATS, email and calendar you use is your choice. [`mcp.example.json`](mcp.example.json) lists verified remote MCP servers for common HR and workplace tools in Agent Plugins format. Copy only the ones you use into `mcp.json` (Agent Plugins tools) or your client's MCP settings—noting that connectors in `mcp.json` apply **plugin-wide** across `recruiter`, `line-manager` and `hr-generalist`, so never enable payroll or full-HRIS connectors (such as `gusto`) in a shared workspace used by `recruiter` or `line-manager` (use separate per-role profiles instead). (Claude Code uses `"type": "http"` where this file says `"streamable-http"`.) Connector status and least-privilege safety rules are in [tools-and-mcp.md](../../manual/hr/tools-and-mcp.md).

## Files

| Path | Edit? |
|---|---|
| `plugin.json`, `mcp.example.json`, `skills/*/SKILL.md`, `agents/*.md` | Yes: source files |
| `skills/*/references/` | No: copied from the manual by `npm run build` |
| `.claude-plugin/plugin.json` | No: generated by `npm run build` |
