---
id: OPS-SOP-005
title: Capacity and scheduling
department: operations
version: 0.2.1
status: active
owner: head-of-operations
raci:
  responsible: [operations-coordinator]
  accountable: head-of-operations
  consulted: [project-manager, line-manager, procurement-specialist]
  informed: [account-executive, customer-success-manager, finance-manager]
trigger: Weekly capacity planning every Monday, or when a new project intake (OPS-SOP-003), urgent customer escalation, unplanned absence or Sales feasibility check changes demand or supply.
frequency: weekly, plus ad-hoc conflict resolution
inputs:
  - Staff and crew roster, skills/certifications, working hours, approved leave and public holidays
  - Active project schedules and milestone commitments (OPS-SOP-003, OPS-SOP-004)
  - Tentative pipeline demand from Sales (Stage 3+ opportunities)
  - Approved subcontractor list and availability (OPS-SOP-002)
outputs:
  - Rolling 4–8 week capacity and utilization view
  - Confirmed weekly work and crew schedule with conflicts resolved
  - Human-approved overtime or subcontractor requests where needed
  - Feasibility and earliest-start guidance shared with Sales and Customer Success
kpis: [OPS-KPI-006, OPS-KPI-001, OPS-KPI-002]
skills: [plan-capacity]
related_sops: [OPS-SOP-003, OPS-SOP-004, OPS-SOP-001, OPS-SOP-002, HR-SOP-001]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# OPS-SOP-005 Capacity and scheduling

## Purpose
Match the work promised to the people and crews who can actually do it, weeks before bottlenecks turn into missed customer dates or burnout. A clear capacity view also gives Sales honest start dates before proposals go out.

## Scope
**In:** weekly capacity calculation, scheduling delivery staff, specialists and field crews, resolving booking conflicts, requesting overtime approval and triggering approved subcontractor cover.
**Out:** hiring permanent staff or managing leave policy (HR), setting individual pay or approving employee discipline (HR / `line-manager`), onboarding new subcontractors ([OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md)) and issuing subcontractor POs ([OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md)).

## Trigger
Every Monday morning ahead of the weekly operations review, and within one business day whenever a new project arrives, an employee is unexpectedly absent, or Sales asks for delivery lead times on a deal.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Calculate available delivery hours per person, role or crew for the next 4–8 weeks: contracted hours minus leave, public holidays, mandatory training and any fixed non-delivery management split recorded in `OPS-3` (matching [OPS-KPI-006](../kpis.md#ops-kpi-006); if `OPS-3` does not say whether a fixed split stays flat or prorates in holiday or partial-leave weeks, state the assumption and confirm with `head-of-operations`, flooring at 0 on full-week leave; the 75–85% target band reserves the remaining 15–25% for admin, meetings and contingency) | operations-coordinator | A0 | Available hours table |
| 2 | Layer committed work (Stage 2–4 projects, recurring service jobs, maintenance windows) and tentative demand (late-stage sales pipeline, weighted or flagged separately) | operations-coordinator | A1 | Rolling capacity view |
| 3 | Flag overloads (anyone booked above the sustainable cap), skill/certification mismatches, missing travel/setup buffers for field jobs, and idle pockets | operations-coordinator | A0 | Conflict & gap list |
| 4 | Propose trade-offs with project managers: rebalance across qualified staff, re-sequence internal tasks, or adjust non-critical internal milestones | project-manager | A1 | Rebalanced draft schedule |
| 5 | Where rebalancing cannot close a gap, prepare an overtime request or a subcontractor request (using an approved supplier from [OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md)) with cost and margin impact | operations-coordinator | A1 | Overtime or subcontractor request |
| 6 | Approve overtime (checking budget and working-time rules, with `finance-manager` co-approval if unbudgeted or required by `OPS-3`), approve subcontractor use (initiating [OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md)), or decide which lower-priority work moves | head-of-operations | A0 | Human schedule & spend decision |
| 7 | Publish the confirmed weekly schedule to staff/crews and share updated start-date lead times with Sales and Customer Success | operations-coordinator | A2 | Published schedule & lead-time note |

## Decision rules
- **Sustainable utilization cap:** if delivery staff are booked above the target band in `business-context.md` (`OPS-3`; starter target: **75–85%** of available delivery hours, [OPS-KPI-006](../kpis.md#ops-kpi-006)), rebalance or escalate rather than booking to 100%, which leaves zero room for admin, quality reviews, customer questions or urgent fixes. Deduct fixed non-delivery role splits (such as a team lead's management allocation in `OPS-3`), not a general admin percentage across staff.
- **Field and site buffer:** if a job involves site or field work, include realistic travel, site sign-in, setup and pack-down hours inside scheduled time—never schedule back-to-back site jobs with zero travel buffer.
- **Priority order when resolving conflicts:** resolve clashes in this strict order: (1) health, safety or urgent service-restoration work, (2) committed customer milestones with contractual deadlines, (3) standard active customer projects, (4) internal projects and non-urgent improvements.
- **Subcontracting conditions:** if capacity requires a subcontractor, verify whether the customer contract requires prior written consent before assigning them, and never let a subcontractor start before [OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md) onboarding and an approved PO ([OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md)) are complete.

## Compliance note on working hours and overtime
Employment laws in most jurisdictions set rules on overtime pay, rest breaks and maximum weekly working hours—for example overtime pay rules for non-exempt employees under the US Fair Labor Standards Act (FLSA) and maximum average weekly hour rules under the UK and EU Working Time frameworks. This is general information, not legal advice: check your rules with HR or `legal-counsel` and record overtime limits in `business-context.md` (section 9 and `OPS-3`).

## Quality checks
- [ ] Leave, public holidays and mandatory training are deducted from available delivery hours, and field travel/setup time is included in scheduled hours before calculating utilization.
- [ ] Every scheduled task requiring a licence, ticket or certification is assigned to someone whose credential is current.
- [ ] No overtime or subcontractor work starts before human approval is recorded.
- [ ] Sales has a current earliest-kickoff / lead-time guide updated each Monday.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Key specialist is suddenly unavailable and a customer milestone will slip | Reassign if possible; if customer date is affected, escalate same day before promising a new date | head-of-operations, project-manager |
| Sustained utilization stays above 90% for 3+ weeks in a role | Raise a hiring or standing-subcontractor case with HR and Finance | head-of-operations → owner-ceo |
| Sales requests a start date inside standard lead time | Check options and trade-offs; only `head-of-operations` may confirm an expedited start | head-of-operations |

## Records
Weekly capacity snapshots, published schedules, overtime approvals and subcontractor requests. Keep weekly snapshots for at least 12 months so seasonal demand and hiring needs are backed by data.

## Agent notes
[`plan-capacity`](../../../departments/operations/skills/plan-capacity/SKILL.md) calculates available delivery hours and utilization, flags overloads and skill/travel gaps, and drafts rebalanced schedules, overtime/subcontractor requests and Sales lead-time notes (steps 1–5 at **A0/A1**, publishing approved schedules at step 7 at **A2**). Approving overtime, authorizing subcontractors and changing committed customer dates are human decisions.
