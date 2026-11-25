---
id: OPS-SOP-003
title: Project intake and kickoff
department: operations
version: 0.1.0
status: active
owner: head-of-operations
raci:
  responsible: [project-manager]
  accountable: head-of-operations
  consulted: [account-executive, customer-success-manager, operations-coordinator]
  informed: [finance-manager]
trigger: Sales completes a closed-won handoff (SAL-SOP-006) for a project or implementation, or leadership approves an internal project brief.
frequency: per project
inputs:
  - Closed-won handoff package (SAL-SOP-006) or approved internal project charter
  - Signed statement of work, proposal or order form
  - Rolling delivery capacity view (OPS-SOP-005)
outputs:
  - Confirmed intake check with any gaps resolved
  - Project workspace with milestones, baseline hours/budget, quality gates and initial RAID log
  - Confirmed delivery team and schedule (Stage 2 Planned)
  - Kickoff held and written kickoff summary sent (Stage 3 Active)
kpis: [OPS-KPI-002, OPS-KPI-001, OPS-KPI-006]
skills: [kick-off-project]
related_sops: [SAL-SOP-006, OPS-SOP-004, OPS-SOP-005, OPS-SOP-007, CS-SOP-005, FIN-SOP-001]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-11-25
---

# OPS-SOP-003 Project intake and kickoff

## Purpose
Turn a signed deal or internal brief into a clear, resourced plan with measurable acceptance criteria before work starts. Catching missing inputs or unrealistic dates during intake is far cheaper than discovering them halfway through delivery.

## Scope
**In:** all customer delivery projects, service engagements, field jobs requiring multi-step coordination, and approved internal projects.
**Out:** pre-sales scoping (supported via [SAL-SOP-004](../../sales/sops/SAL-SOP-004-proposal-and-quote.md)), single-ticket customer support (Customer Success), ongoing weekly tracking and closure ([OPS-SOP-004](OPS-SOP-004-project-status-change-and-closure.md)).

## Trigger
Delivery receives a handoff package under [SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md) or a signed-off internal project request. Complete intake within **one business day** and aim to hold kickoff within the [OPS-KPI-002](../kpis.md#ops-kpi-002) target.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Check the handoff package or brief against the signed paperwork: deliverables, exclusions, acceptance criteria, promised dates, stakeholders and special commitments | project-manager | A0 | Intake gap check |
| 2 | Estimate effort by role, check capacity with `operations-coordinator` ([OPS-SOP-005](OPS-SOP-005-capacity-and-scheduling.md)), and confirm named team members (and stock availability via [OPS-SOP-006](OPS-SOP-006-inventory-and-reordering.md) for businesses that hold stock) | operations-coordinator | A1 | Proposed resource allocation |
| 3 | Build the project plan: work breakdown, milestone dates, baseline hours/budget, quality checkpoints ([OPS-SOP-007](OPS-SOP-007-quality-and-corrective-action.md)) and initial RAID log (Risks, Assumptions, Issues, Dependencies) | project-manager | A1 | Draft project plan & RAID log |
| 4 | Confirm baseline dates, staffing and any flagged handoff gaps before committing to the customer | head-of-operations | A0 | Approved baseline (Stage 2 Planned) |
| 5 | Set up the project workspace, milestone tasks and billing milestones note for Finance | project-manager | A2 | Project workspace live |
| 6 | Hold an internal alignment huddle (15–30 minutes) with the delivery team (and `account-executive` / `customer-success-manager` for customer projects) | project-manager | A0 | Team aligned |
| 7 | Send the kickoff agenda and pre-read (access, data or site prerequisites needed from the customer) and confirm attendees | project-manager | A2 | Kickoff invite & pre-read sent |
| 8 | Run the kickoff meeting following the agenda below (human-led) | project-manager | A0 | Kickoff held |
| 9 | Send the written kickoff summary within 24 hours—agreed goals, scope/exclusions, milestone dates, acceptance criteria, first customer actions and how changes work—and move to Stage 3 Active | project-manager | A2 | Kickoff summary sent; Stage 3 Active |

## Kickoff agenda (45 minutes)
1. **Introductions and roles (5 min):** who does what on both sides, and who signs off deliverables.
2. **Goals and success criteria (10 min):** restate why they bought (in their words from handoff) and how completion will be judged.
3. **Scope and exclusions (10 min):** walk through each deliverable and explicitly confirm what is *not* included.
4. **Plan, milestones and dependencies (10 min):** milestone dates, customer inputs/access needed and when, and top risks.
5. **Ways of working (5 min):** weekly status cadence, communication channel, quality review and how change requests work ([OPS-SOP-004](OPS-SOP-004-project-status-change-and-closure.md)).
6. **Immediate next steps (5 min):** actions for the first 5 business days, each with an owner and date.

## Decision rules
- **Do not accept an incomplete handoff:** if deliverables, acceptance criteria or verbal promises are missing, resolve them with the `account-executive` before the customer kickoff.
- **Measurable acceptance criteria are mandatory:** "website launched" is vague; "5 agreed pages live on staging, passing mobile/accessibility check and signed off by Jordan Lee" is testable.
- **Never commit unconfirmed dates or scope:** if capacity cannot meet a date promised during sales, escalate to `head-of-operations` and agree the plan with Sales/Customer Success before contacting the customer.
- **Customer prerequisites drive dates:** state clearly in the kickoff summary that milestone dates depend on receiving customer inputs (data, access, reviews) by their due dates.

## Quality checks
- [ ] Every sold deliverable maps to a milestone, an owner, a quality checkpoint and an acceptance criterion.
- [ ] Named staff hours are booked on the capacity schedule ([OPS-SOP-005](OPS-SOP-005-capacity-and-scheduling.md)).
- [ ] The RAID log has initial risks, customer dependencies and assumptions filled in before kickoff.
- [ ] The written kickoff summary went out within 24 hours and explicitly states exclusions and change control.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Sales promised scope or dates that delivery cannot meet | Escalate before kickoff; agree options (re-sequence, add subcontractor capacity, or reset expectations jointly) | head-of-operations, account-executive |
| Customer asks for extra deliverables during kickoff | Welcome the idea, note it as out of baseline scope, and offer to size a change request under [OPS-SOP-004](OPS-SOP-004-project-status-change-and-closure.md) | project-manager → account-executive |
| Customer cannot attend kickoff within 10 business days or blocks prerequisites | Record the delay reason, adjust dependent dates in draft, and loop in `customer-success-manager` | customer-success-manager, head-of-operations |
| Project requires specialized subcontractor not yet onboarded | Start [OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md) and [OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md) immediately; do not let subcontractor start early | head-of-operations |

## Records
Intake check, approved baseline plan, effort/budget baseline, RAID log, kickoff deck/agenda and written kickoff summary. Stored in the project folder and linked to the customer record.

## Agent notes
[`kick-off-project`](../../../departments/operations/skills/kick-off-project/SKILL.md) carries out step 1 (gap check), drafts the resource request, project plan, RAID log, kickoff agenda and kickoff summary (steps 2–3, 7 and 9), and creates workspace tasks or sends emails at **A2** only after human approval. Approving the baseline and dates (step 4) and leading the kickoff (step 8) stay human. Never invent scope, acceptance criteria or dates not grounded in the signed contract or approved by `head-of-operations`.
