---
id: SAL-SOP-007
title: CRM data hygiene
department: sales
version: 0.2.0
status: active
owner: head-of-sales
raci:
  responsible: [sales-operations]
  accountable: head-of-sales
  consulted: [account-executive, sales-development-rep]
  informed: [sales-manager]
trigger: Every sales interaction (logging), and a weekly audit before the pipeline review.
frequency: continuous logging, weekly audit, quarterly field review
inputs:
  - CRM records (leads, contacts, companies, opportunities, activities)
  - Stage mapping and standard offer prices (business-context.md, sections 2 and 7)
  - Required-field rules and standard picklists (below)
outputs:
  - Activities logged within 24 hours
  - Weekly audit with fixes assigned to record owners
  - Duplicates resolved, stale deals decided
  - Monthly completeness score (SAL-KPI-012)
kpis: [SAL-KPI-012, SAL-KPI-008, SAL-KPI-004]
skills: [audit-crm-hygiene, summarize-sales-call]
related_sops: [SAL-SOP-005, SAL-SOP-001]
max_autonomy: A3
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# SAL-SOP-007 CRM data hygiene

## Purpose
Keep the CRM accurate enough to run the business on. Every forecast, KPI and agent in this department is only as good as the CRM data underneath it.

## Scope
**In:** sales records in the CRM: leads, contacts, companies, opportunities and activities.
**Out:** marketing automation data and customer support tickets (they have their own owners), CRM configuration changes beyond picklists and fields (an IT/CRM-admin change).

## Trigger
Logging happens after every interaction. The audit runs weekly, the working day before the pipeline review ([SAL-SOP-005](SAL-SOP-005-pipeline-review-and-forecast.md)).

## Required data

**Every open opportunity**
- Owner, company, primary contact with role
- Stage matching the [entry criteria](../README.md#standard-pipeline-stages) for that stage
- Close date in the future
- Next step (specific) with a date in the future
- Amount, from Stage 2 onward
- Lead source

**Additionally from Stage 3:** at least two engaged contacts (one engaged contact is enough when the buyer is the sole decision-maker, recorded as such), economic buyer identified, competitor or alternative recorded.

**Every closed-lost opportunity:** a loss reason from the standard list, and a one-line note.

**Standard loss reasons:** No decision / stayed with status quo · Lost to competitor · Price or budget · Timing / project delayed · Missing capability or poor fit · Champion left or reorganization · Disqualified by us.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Log every call, meeting and meaningful email within 24 hours: what happened, what's next, and the next step date | account-executive | A3 | Activities |
| 2 | Run the weekly audit: required fields, past dates, missing next steps, stale deals, duplicates, placeholder values | sales-operations | A0 | Audit report |
| 3 | Send each record owner their list of fixes, worst first | sales-operations | A1 | Fix lists sent |
| 4 | Owners fix their records before the pipeline review | account-executive | A2 | Records fixed |
| 5 | Review suspected duplicates and merge the true ones | sales-operations | A1 | Duplicates resolved |
| 6 | For stale deals (no activity in 30 days or flagged three weeks running), the owner decides: re-engage with a dated plan, or close lost with a reason | account-executive | A1 | Decision recorded |
| 7 | Report the monthly completeness score and its trend | sales-operations | A0 | SAL-KPI-012 |
| 8 | Quarterly: review fields and picklists, retire unused ones, update this SOP | sales-operations | A0 | Field review |

## Decision rules
- **Placeholder values fail the audit:** "TBD", "n/a" in required fields, round-number placeholder amounts not tied to a price-list tier (`business-context.md`, section 2), close dates on the last day of the year by default.
- A close date that has passed must be moved with a reason, or the deal closed.
- Agents may fill fields only from a source they can cite (a call summary, an email). They may not infer amounts or close dates.
- Merging records and deleting anything are human decisions (deletion is a [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops) when it can't be undone).

## Quality checks
- [ ] The audit ran before every pipeline review.
- [ ] Each fix list went to the right owner.
- [ ] The completeness score is trending toward the target.
- [ ] No record was deleted without a human decision.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| A seller's records are repeatedly incomplete | Raise it in their one-to-one | sales-manager |
| The CRM can't enforce a required field | Request a configuration change | head-of-it |
| A data-protection request arrives (access, deletion) | Don't handle it in sales; route it | legal-counsel |

## Records
Weekly audit reports and monthly scores, kept for at least a year to show the trend.

## Agent notes
[`audit-crm-hygiene`](../../../departments/sales/skills/audit-crm-hygiene/SKILL.md) carries out steps 2 and 7, drafts per-owner fix lists at A1 for a human to send (step 3), lists duplicate candidates for human review (step 5), and drafts stale-deal decisions with evidence (step 6). Logging (step 1) is done by `summarize-sales-call` at A3 when `business-context.md` (section 8 / SAL-A) allows it. The skill never merges or deletes records on its own; it lists candidates for a human.
