---
id: OPS-SOP-004
title: Project status, change control and closure
department: operations
version: 0.2.1
status: active
owner: head-of-operations
raci:
  responsible: [project-manager]
  accountable: head-of-operations
  consulted: [account-executive, customer-success-manager, finance-manager]
  informed: [operations-coordinator, owner-ceo]
trigger: Weekly for every Stage 3 Active project; immediately when a scope, date or budget change is requested or a Red risk appears; and when deliverables are ready for Stage 4 Acceptance.
frequency: weekly status, per event for changes and closure
inputs:
  - Approved project baseline, milestones and acceptance criteria (OPS-SOP-003)
  - Task progress, hours/cost logged, estimated remaining effort/cost to complete (ETC) per open milestone, and quality check results (OPS-SOP-007)
  - RAID log and prior week's status report
  - Customer or internal change requests
outputs:
  - Weekly RAG status report and updated RAID log
  - Assessed and approved (or declined) change requests with updated baselines
  - Written customer/sponsor acceptance sign-off
  - Finance billing notification, Customer Success transition and closure lessons learned
kpis: [OPS-KPI-001, OPS-KPI-003, OPS-KPI-004, OPS-KPI-005]
skills: [report-project-status, assess-change-request]
related_sops: [OPS-SOP-003, OPS-SOP-005, OPS-SOP-007, OPS-SOP-009, SAL-SOP-004]
max_autonomy: A3
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# OPS-SOP-004 Project status, change control and closure

## Purpose
Keep every active project visible, stop unapproved scope creep from eroding margin and dates, and close work cleanly with written sign-off, accurate billing and captured lessons. Surprises are the enemy: an early Amber can be fixed, while a hidden Red breaks trust.

## Scope
**In:** weekly tracking, RAID management, change control, deliverable acceptance, billing handoff and closure review for all Stage 3 Active and Stage 4 Acceptance projects.
**Out:** initial intake and kickoff ([OPS-SOP-003](OPS-SOP-003-project-intake-and-kickoff.md)), pricing policy and commercial contract negotiation ([SAL-SOP-004](../../sales/sops/SAL-SOP-004-proposal-and-quote.md)), ongoing post-project account management (Customer Success), issuing customer invoices (Finance).

## Trigger
Every week before the operations review for active projects; within **one business day** of any requested change to scope, dates or effort/price; same day for a Red blocker; and upon completing deliverables for acceptance.

## Procedure

**Weekly tracking**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Update task progress, hours/spend logged plus estimated remaining effort/cost to complete (ETC) against baseline, milestone dates and the RAID log (Risks, Assumptions, Issues, Dependencies) | project-manager | A3 | Tracker & RAID updated |
| 2 | Score project health (Green, Amber or Red) using the [RAG rules](../README.md#weekly-rag-health-rules) and draft the weekly internal and customer status summaries | project-manager | A1 | Draft RAG report |
| 3 | Confirm the RAG rating, escalate any Red project the same day, and send the customer status update | project-manager | A2 | Status published |

**Change control (whenever scope, dates or price/effort may change)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 4 | Log the change request and assess its impact on deliverables, schedule, capacity ([OPS-SOP-005](OPS-SOP-005-capacity-and-scheduling.md)), hours/cost and risk | project-manager | A1 | Change impact assessment |
| 5 | Approve internal schedule/capacity impact before any commitment is made to the customer | head-of-operations | A0 | Operations sign-off |
| 6 | If price, payment terms or contract scope change, route to `account-executive` to price, approve and get written customer signature under [SAL-SOP-004](../../sales/sops/SAL-SOP-004-proposal-and-quote.md) | account-executive | A0 | Signed change order |
| 7 | Once approved in writing, update the project baseline, capacity schedule and Finance billing schedule (or close the CR as declined) | project-manager | A2 | Baseline updated |

**Acceptance and closure**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 8 | Verify all deliverables passed their quality checks ([OPS-SOP-007](OPS-SOP-007-quality-and-corrective-action.md)) and submit them to the customer or sponsor against the acceptance criteria | project-manager | A2 | Acceptance pack sent (Stage 4) |
| 9 | Obtain written acceptance sign-off from the customer or sponsor (human confirmation) | project-manager | A0 | Written acceptance on file |
| 10 | Notify `finance-manager` of acceptance within one business day. Identify the contractual billing event and whether it has occurred. If it is still scheduled, ask Finance to prepare billing and wait for confirmation before invoicing. Hand ongoing context to `customer-success-manager` and remaining hours to `operations-coordinator` | project-manager | A2 | Finance, CS and capacity handoffs |
| 11 | Hold a short closure review: variance vs baseline ([OPS-KPI-003](../kpis.md#ops-kpi-003)), what worked, what slipped, and raise any process fix via [OPS-SOP-009](OPS-SOP-009-process-improvement-and-sop-changes.md) | project-manager | A1 | Closure review; Closed complete |

## RAID log definitions
- **Risk:** something that *might* go wrong—record likelihood, impact, trigger date and mitigation owner.
- **Assumption:** something planned as true without proof yet (e.g. "customer API provides clean CSV exports")—verify early or convert to a Risk.
- **Issue:** something happening *now* that impairs scope, dates, cost or quality—needs an action owner and resolution date.
- **Dependency:** an input or milestone owned by the customer, another team or a supplier—needs a due date and a named contact.

## Decision rules
- **No work starts on out-of-scope asks** before a change request is approved (and signed by the customer if commercial). Small zero-cost swaps permitted by signed scope inside baseline hours, dates and price still require written email confirmation from both the PM and customer.
- **Missed customer dependencies shift dependent dates:** notify the customer in the weekly update the week a dependency slips, not at the end of the project.
- **Objective RAG wins over optimism:** if a project meets an Amber or Red criterion, mark it Amber or Red even if the team hopes to catch up.
- **Deemed acceptance:** invoke a contract's "deemed accepted after *N* days" clause only if written in the signed contract and cleared with `head-of-operations` and `customer-success-manager`.

## Quality checks
- [ ] Every active project has an updated RAG status, burn-to-baseline figure and RAID review each week.
- [ ] Every baseline date or budget change traces to an approved change request.
- [ ] Deliverables passed [OPS-SOP-007](OPS-SOP-007-quality-and-corrective-action.md) before going to the customer for acceptance.
- [ ] Finance received written confirmation of milestone or final acceptance within 1 business day (where billing or recurring-fee start depends on acceptance).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Project turns Red or customer threatens escalation/cancellation | Escalate same day with facts, options and recovery plan | head-of-operations, customer-success-manager, account-executive |
| Customer disputes whether an ask is in scope | Check the signed SOW and kickoff summary; do not argue—escalate with exact clause references | head-of-operations, account-executive |
| Customer refuses acceptance despite criteria being met | Document evidence against each criterion; hold a joint review with CS/Sales leadership | head-of-operations, customer-success-manager |
| Project is paused or cancelled mid-flight | Get written confirmation, tally work completed to date for Finance, and release scheduled staff | head-of-operations, finance-manager |

## Records
Weekly status snapshots, RAID log history, change requests and approvals, quality sign-offs, written customer acceptance, Finance billing notifications and closure review notes. Kept in the project archive.

## Agent notes
[`report-project-status`](../../../departments/operations/skills/report-project-status/SKILL.md) updates logs/snapshots at **A3** (step 1, only if `business-context.md` `OPS-A` allows), calculates burn plus projected variance at completion using ETC and suggests RAG status with evidence (step 2, **A1**), drafts closure reviews (step 11, **A1**), and sends approved status reports, acceptance submissions and billing/CS/capacity handoffs (steps 3, 8 and 10, **A2**). [`assess-change-request`](../../../departments/operations/skills/assess-change-request/SKILL.md) runs step 4 at **A1**, quantifying schedule, effort and risk impact and flagging commercial routing. Never commit scope, delivery dates or pricing to a customer, and never overwrite baseline dates without human confirmation of an approved change request.
