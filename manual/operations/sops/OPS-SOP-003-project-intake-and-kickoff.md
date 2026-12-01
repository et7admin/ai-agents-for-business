---
id: OPS-SOP-003
title: Project intake and kickoff
department: operations
version: 0.2.0
status: active
owner: head-of-operations
raci:
  responsible: [project-manager]
  accountable: head-of-operations
  consulted: [account-executive, onboarding-specialist, customer-success-manager, operations-coordinator]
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
  - Delivery brief fed into the CS customer kickoff (CS-SOP-005)—or internal sponsor kickoff held—and project moved to Stage 3 Active
kpis: [OPS-KPI-002, OPS-KPI-001, OPS-KPI-006]
skills: [kick-off-project]
related_sops: [SAL-SOP-006, OPS-SOP-004, OPS-SOP-005, OPS-SOP-007, CS-SOP-005, FIN-SOP-001]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# OPS-SOP-003 Project intake and kickoff

## Purpose
Turn a signed deal or internal brief into a clear, resourced delivery plan with measurable acceptance criteria before work starts. Catching missing inputs or unrealistic dates during intake is far cheaper than discovering them halfway through delivery.

## Scope
**In:** internal delivery planning for customer delivery projects, service engagements, multi-step field jobs and approved internal projects—intake check, internal huddle, resourcing, project plan and milestone dates. Sales sends the closed-won handoff ([SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md)) to both Customer Success and Operations; Customer Success ([CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md)) owns and leads the single customer-facing kickoff while Operations runs internal delivery planning only and feeds its dates and plan into that kickoff (if the business has no Customer Success function, `project-manager` runs the [CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md) kickoff steps instead).
**Out:** sending a separate customer kickoff invite ([CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md)), pre-sales scoping (supported via [SAL-SOP-004](../../sales/sops/SAL-SOP-004-proposal-and-quote.md)), single-ticket customer support (Customer Success), and ongoing weekly tracking and closure ([OPS-SOP-004](OPS-SOP-004-project-status-change-and-closure.md)).

## Trigger
Delivery receives a handoff package under [SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md) or a signed-off internal project request. Complete internal intake within **one business day** so Customer Success can hold the customer kickoff (or `project-manager` can hold an internal sponsor kickoff) within the [OPS-KPI-002](../kpis.md#ops-kpi-002) target (`OPS-3`).

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Check the handoff package ([SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md)) or internal brief against the signed paperwork: deliverables, exclusions, acceptance criteria, promised dates, stakeholders and special commitments | project-manager | A0 | Intake gap check |
| 2 | Estimate effort by role, check capacity with `operations-coordinator` ([OPS-SOP-005](OPS-SOP-005-capacity-and-scheduling.md)), and confirm named team members (and stock availability via [OPS-SOP-006](OPS-SOP-006-inventory-and-reordering.md) for businesses that hold stock) | operations-coordinator | A1 | Proposed resource allocation |
| 3 | Build the delivery plan: work breakdown, milestone dates, baseline hours/budget, quality checkpoints ([OPS-SOP-007](OPS-SOP-007-quality-and-corrective-action.md)), customer prerequisites and initial RAID log (Risks, Assumptions, Issues, Dependencies) | project-manager | A1 | Draft project plan & RAID log |
| 4 | Confirm baseline dates, staffing and any flagged handoff gaps before anything is shared with the customer | head-of-operations | A0 | Approved baseline (Stage 2 Planned) |
| 5 | Set up the project workspace, milestone tasks and billing milestones note for Finance | project-manager | A2 | Project workspace live |
| 6 | Hold an internal alignment huddle (15–30 minutes) with the delivery team (and `account-executive` plus `onboarding-specialist` or `customer-success-manager` for customer projects) | project-manager | A0 | Team aligned |
| 7 | Hand the confirmed delivery brief—scope, exclusions, milestone dates, acceptance criteria and customer prerequisites—to `onboarding-specialist` / `customer-success-manager` for the [CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md) kickoff agenda (never invite the customer to a separate kickoff; for internal projects, send the kickoff brief to the internal sponsor) | project-manager | A2 | Delivery brief handed to CS (or internal sponsor) |
| 8 | Attend the [CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md) customer kickoff as delivery lead to confirm scope, milestones, dependencies and change control—if the business has no Customer Success function, `project-manager` runs the [CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md) kickoff steps instead (for internal projects, run the sponsor kickoff) | project-manager | A0 | Kickoff delivery alignment completed |
| 9 | Log any dependency or RAID updates from kickoff, confirm the written post-kickoff plan went out under [CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md) (or send the internal kickoff summary within 24 hours), and move the project to Stage 3 Active | project-manager | A2 | Project in Stage 3 Active |

## Delivery brief for the kickoff
Provide these five items to Customer Success for the single customer kickoff ([CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md))—or cover them directly on internal projects and in businesses with no Customer Success function:
1. **Delivery roles:** who leads delivery day to day and who signs off deliverables on the customer/sponsor side.
2. **Scope, acceptance criteria and exclusions:** each sold deliverable, how completion will be judged, and what is explicitly *not* included.
3. **Milestones and dependencies:** confirmed milestone dates, customer inputs/access/site readiness needed and when, and top delivery risks.
4. **Delivery cadence and change control:** weekly status updates, quality gates ([OPS-SOP-007](OPS-SOP-007-quality-and-corrective-action.md)) and how scope, date or price changes work ([OPS-SOP-004](OPS-SOP-004-project-status-change-and-closure.md)).
5. **First-week delivery actions:** concrete tasks for the first 5 business days, each with one owner and a date.

## Decision rules
- **One customer kickoff, never two:** Operations never sends a separate kickoff invite to a customer when Customer Success is onboarding them under [CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md). If the business has no Customer Success function, `project-manager` runs the [CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md) kickoff steps.
- **Do not accept an incomplete handoff:** if deliverables, acceptance criteria or verbal promises are missing, resolve them with the `account-executive` before the customer kickoff.
- **Measurable acceptance criteria are mandatory:** "website launched" is vague; "5 agreed pages live on staging, passing mobile/accessibility check and signed off by Jordan Lee" is testable.
- **Never commit unconfirmed dates or scope:** if capacity cannot meet a date promised during sales, escalate to `head-of-operations` and agree the plan with Sales and Customer Success before contacting the customer.
- **Customer prerequisites drive dates:** ensure the post-kickoff plan states clearly that milestone dates depend on receiving customer inputs (data, access, reviews) by their due dates.

## Quality checks
- [ ] Every sold deliverable maps to a milestone, an owner, a quality checkpoint and an acceptance criterion.
- [ ] Named staff hours are booked on the capacity schedule ([OPS-SOP-005](OPS-SOP-005-capacity-and-scheduling.md)).
- [ ] The RAID log has initial risks, customer dependencies and assumptions filled in before kickoff.
- [ ] Confirmed dates, exclusions and change-control rules were handed to Customer Success ahead of the single customer kickoff (or sent in the 24-hour summary where `project-manager` runs kickoff).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Sales promised scope or dates that delivery cannot meet | Escalate before kickoff; agree options (re-sequence, add subcontractor capacity, or reset expectations jointly) | head-of-operations, account-executive |
| Customer asks for extra deliverables during kickoff | Welcome the idea, note it as out of baseline scope, and offer to size a change request under [OPS-SOP-004](OPS-SOP-004-project-status-change-and-closure.md) | project-manager → account-executive |
| Customer cannot attend kickoff within 10 business days or blocks prerequisites | Coordinate with `onboarding-specialist` / `customer-success-manager` ([CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md)), record the delay reason, and adjust dependent dates in draft | customer-success-manager, head-of-operations |
| Project requires specialized subcontractor not yet onboarded | Start [OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md) and [OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md) immediately; do not let subcontractor start early | head-of-operations |

## Records
Intake check, approved baseline plan, effort/budget baseline, RAID log, internal huddle notes and the delivery brief shared with Customer Success (or internal kickoff summary). Stored in the project folder and linked to the customer record.

## Agent notes
[`kick-off-project`](../../../departments/operations/skills/kick-off-project/SKILL.md) carries out step 1 (gap check), drafts the resource request, delivery plan, RAID log and delivery brief for Customer Success (steps 2–3), and sets up workspace tasks, sends the internal delivery brief to Customer Success (or internal sponsor), and logs Stage 3 transition notes (steps 5, 7 and 9) at **A2** only after human approval. Approving the baseline and dates (step 4), holding the internal huddle (step 6) and attending or leading kickoff (step 8) stay human. It never invites a customer to a separate Operations kickoff alongside [CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md), and never invents scope, acceptance criteria or dates not grounded in the signed contract or approved by `head-of-operations`.
