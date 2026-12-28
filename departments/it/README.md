# IT agent plugin

The agent side of the [IT manual](../../manual/it/). Every skill carries out a numbered SOP and includes that SOP in its `references/` folder, so it works even when installed on its own, whether IT runs in-house or through an outsourced MSP.

## What you can ask

| Say this | Get this |
|---|---|
| "Is this email a scam?" and paste the text | What gives it away, what to do now, and a warning for your staff |
| "Somebody is leaving on Friday" | A list of every account to close and what to collect |
| "My laptop was stolen" | What to do in the first hour, in order, and who to call |

Everything comes back as a draft for you to check. **No code needed:** set it up in your chat app with the [chat packs](../../packs/it/); start with [`it-support-technician`](../../packs/it/it-support-technician/). [Getting started](../../docs/getting-started.md) shows how.

## Role agents

| Agent | Use for | Skills |
|---|---|---|
| [`it-support-technician`](agents/it-support-technician.md) | Ticket triage, user troubleshooting, joiner/routine access prep, laptop builds & returns, first-line phishing reports | `triage-it-request`, `troubleshoot-it-issue`, `prepare-access-change`, `plan-device-setup`, `analyze-phishing-report` |
| [`systems-administrator`](agents/systems-administrator.md) | Access & JML runbooks, patch compliance, backup & restore checks, SaaS onboarding/renewals, access-review exports, L2 escalations | `prepare-access-change`, `plan-device-setup`, `report-patch-compliance`, `check-backups`, `review-saas-vendor`, `run-access-review`, `troubleshoot-it-issue` |
| [`security-lead`](agents/security-lead.md) | Security incident response, phishing & awareness, SaaS security/privacy reviews, quarterly access audits, patch & backup risk oversight | `run-security-incident`, `analyze-phishing-report`, `review-saas-vendor`, `run-access-review`, `report-patch-compliance`, `check-backups` |

## Skills

| Skill | SOP | Max autonomy | Practice cases | What it does |
|---|---|---|---|---|
| [`triage-it-request`](skills/triage-it-request/SKILL.md) | IT-SOP-001 | A3 | 3 right, 1 with a small edit, **1 wrong** | Screens requests for security/social-engineering risk, sets priority P1–P4, routes specialized asks and drafts acknowledgments |
| [`troubleshoot-it-issue`](skills/troubleshoot-it-issue/SKILL.md) | IT-SOP-001 | A3 | 3 right, 2 with a small edit | Diagnoses symptoms from logs and runbooks, drafts user fix steps, L2/MSP escalations or P1 updates, sends resolution checks, and records confirmed closure notes |
| [`prepare-access-change`](skills/prepare-access-change/SKILL.md) | IT-SOP-002 | A1 | 1 right, 1 with a small edit, **3 wrong** | Prepares least-privilege access requests, joiner setups, mover add/remove diffs and same-day leaver revocation checklists |
| [`plan-device-setup`](skills/plan-device-setup/SKILL.md) | IT-SOP-003 | A2 | 2 right, 1 with a small edit, **2 wrong** | Drafts hardware specs, standard encrypted/MDM build checklists, asset register updates, handover notes and pre-wipe checks |
| [`report-patch-compliance`](skills/report-patch-compliance/SKILL.md) | IT-SOP-004 | A2 | 4 right, **1 wrong** | Reconciles inventory against severity patch windows, flags overdue devices and expired exceptions, and drafts rollout/compliance reports |
| [`check-backups`](skills/check-backups/SKILL.md) | IT-SOP-005 | A2 | 1 right, 4 with a small edit | Reviews backup job logs against 3-2-1 rules and RPO/RTO targets, flags failures, and plans/documents isolated restore tests |
| [`run-security-incident`](skills/run-security-incident/SKILL.md) | IT-SOP-006 | A1 | 1 right, 2 with a small edit, **2 wrong** | Structures incident timelines, severity S1–S4, containment/recovery checklists, legal review briefs and blameless post-incident reports |
| [`analyze-phishing-report`](skills/analyze-phishing-report/SKILL.md) | IT-SOP-007 | A2 | 4 right, **1 wrong** | Safely analyzes pasted email headers and defanged indicators, escalates clicks to incident response, and drafts block lists and user replies |
| [`review-saas-vendor`](skills/review-saas-vendor/SKILL.md) | IT-SOP-008 | A1 | 2 right, 2 with a small edit, **1 wrong** | Classifies data tier 1–4, checks duplicate tools, evaluates security/SSO/AI/DPA posture for IT clearance, and prepares renewal and shadow-IT reviews |
| [`run-access-review`](skills/run-access-review/SKILL.md) | IT-SOP-009 | A2 | 3 right, 2 with a small edit | Cross-checks user/admin exports against the HR roster, flags orphaned leavers and missing MFA, and builds owner attestation packs |

**Practice cases** shows how the skill did on made-up requests in its latest round, with a strict AI reviewer: right as it stood, right after a small edit, or wrong. Check a skill with wrong answers extra carefully. [What the numbers mean](../../templates/test-cases/README.md#results-for-version-05).

"Max autonomy" is the most the skill may ever do. Every skill runs at **A1** (it drafts, you act) unless your `business-context.md` (`IT-A`) raises a step, and **access, security-setting and destructive actions are permanent human-only hard stops**. See [governance and autonomy](../../manual/00-company-foundations/governance-and-autonomy.md).

## Install

**Claude Code**
```bash
claude plugin marketplace add et7admin/ai-agents-for-business
claude plugin install business-it@ai-agents-for-business
```

**Other Agent Skills tools:** copy `skills/*` into the skills folder your tool reads. Tools that support Agent Plugins 1.0 can load this folder directly (`plugin.json` is at its root).

**Chat apps:** use the packs in [`packs/it/`](../../packs/it/).

## Connectors

The plugin ships **without** connectors switched on, because which ticketing tool, email system and workspace your business uses is your choice. [`mcp.example.json`](mcp.example.json) lists verified remote MCP servers for common IT and workspace tools in Agent Plugins format. Copy only the ones you use into `mcp.json` (Agent Plugins tools) or your client's MCP settings, always using least-privilege accounts rather than global-admin accounts—connectors enabled in `mcp.json` apply plugin-wide across every role agent in this department. (Claude Code uses `"type": "http"` where this file says `"streamable-http"`.) Status and safety rules are in [tools-and-mcp.md](../../manual/it/tools-and-mcp.md).

## Files

| Path | Edit? |
|---|---|
| `plugin.json`, `mcp.example.json`, `skills/*/SKILL.md`, `agents/*.md` | Yes: source files |
| `skills/*/references/` | No: copied from the manual by `npm run build` |
| `.claude-plugin/plugin.json` | No: generated by `npm run build` |
