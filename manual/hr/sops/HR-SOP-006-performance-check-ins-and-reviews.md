---
id: HR-SOP-006
title: Performance check-ins and reviews
department: hr
version: 0.2.1
status: active
owner: head-of-people
raci:
  responsible: [line-manager, hr-generalist]
  accountable: head-of-people
  consulted: [employee, owner-ceo, finance-manager, head-of-it, legal-counsel]
  informed: [payroll-administrator]
trigger: Start of a goal period, recurring manager one-to-ones, the scheduled semiannual or annual review cycle, an approved role/team/manager move, or sustained performance gaps.
frequency: weekly/biweekly (1:1s); semiannual or annual (formal reviews); per role or manager change
inputs:
  - Role outcomes (HR-SOP-001) or prior-cycle goals and 30/60/90 plan (HR-SOP-004)
  - 1:1 notes, work artifacts, KPIs, employee self-review and peer feedback across the full period
  - Rating definitions (business-context.md, HR-2) and compensation/promotion budget (business-context.restricted.md, HR-R)
outputs:
  - Written period goals agreed between manager and employee
  - Completed written performance reviews with calibrated human ratings and development plans
  - Written confirmation of approved pay, promotion or role/manager changes handed to HR-SOP-009 and mover notices sent to IT (IT-SOP-002)
  - Where decided by humans, a structured performance-improvement plan (PIP) with clear support and milestones
kpis: [HR-KPI-011, HR-KPI-012]
skills: [prep-performance-review]
related_sops: [HR-SOP-004, HR-SOP-008, HR-SOP-009, IT-SOP-002, FIN-SOP-009]
max_autonomy: A1
review_cycle: semiannual
last_reviewed: 2026-12-01
---

# HR-SOP-006 Performance check-ins and reviews

## Purpose
Make sure every employee knows what good work looks like, gets honest feedback throughout the year rather than surprises once a year, is evaluated on observable results across the full review period, and has role or manager changes handed cleanly to Payroll and IT.

## Scope
**In:** setting period goals, running regular 1:1s, running formal performance review cycles, manager calibration, development planning, handing approved promotions and in-cycle or off-cycle role/team/manager moves to Payroll and IT, and structuring performance-improvement plans (PIPs) when humans decide one is needed.
**Out:** probation sign-off ([HR-SOP-004](HR-SOP-004-new-hire-onboarding.md)), misconduct or disciplinary investigations (handled by `head-of-people` and `legal-counsel`), involuntary termination ([HR-SOP-008](HR-SOP-008-offboarding.md)), payroll processing ([HR-SOP-009](HR-SOP-009-payroll-change-preparation.md)).

## Trigger
Start of each goal cycle, recurring weekly or biweekly 1:1s, launch of the formal review cycle by `hr-generalist`, an approved promotion or role/team/manager change, or a persistent gap against agreed expectations that regular coaching has not resolved.

## Procedure

**Ongoing rhythm (all year)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Agree 3–5 measurable goals for the period (what outcome, how measured, by when) and record them in the HR system or review doc | line-manager | A1 | Agreed period goals |
| 2 | Hold weekly or biweekly 1:1s covering progress, blockers, manager support needed and two-way feedback; capture 3–5 action bullets | line-manager | A1 | Dated 1:1 notes |

**Formal review cycle and role changes**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 3 | Prepare and launch the review cycle with timeline, prompts, instructions and reminders to eligible employees and managers | hr-generalist | A1 | Cycle launch pack |
| 4 | Complete the employee self-review (results against goals, proudest contributions, growth areas, support needed) and optional peer feedback | employee | A0 | Self-review and peer inputs |
| 5 | Gather evidence from the **entire** review period (not just the last month) and draft the written review using the SBI framework below | line-manager | A1 | Draft SBI review |
| 6 | Select a provisional performance rating from the documented full-period evidence | line-manager | A0 | Provisional rating (**hard stop**) |
| 7 | Run calibration across managers to check that rating standards are applied consistently and challenge unsupported claims or bias | head-of-people | A0 | Calibrated ratings (**hard stop**) |
| 8 | Approve any linked or off-cycle promotion, role/team move or compensation change within the approved budget | owner-ceo | A0 | Approved comp/role decisions (**hard stop**) |
| 9 | Finalize the written review, share it before or during a live 45–60 minute review conversation, and agree next-period goals and 1–2 development actions | line-manager | A0 | Completed review ([HR-KPI-011](../kpis.md#hr-kpi-011)) |
| 10 | Issue written confirmation of any approved compensation, title, role or manager change, update HRIS reporting lines, and pass pay/title changes in writing to `payroll-administrator` ([HR-SOP-009](HR-SOP-009-payroll-change-preparation.md)) | hr-generalist | A1 | Change confirmation and payroll handoff |
| 11 | Whenever a person's role, team or manager changes (in-cycle or off-cycle), send IT (`head-of-it`) a **mover notice** before the effective date—person, old role, new role, effective date, access to add and access to remove—so [IT-SOP-002](../../it/sops/IT-SOP-002-access-requests-and-jml.md) removes old access on the effective date | hr-generalist | A1 | IT mover notice |

**If performance stays below standard**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 12 | Review prior 1:1 coaching notes, rule out unaddressed leave/accommodation factors, and decide (human only) whether to open a structured 30–60 day PIP; if approved, structure observable targets, weekly check-ins and manager support | head-of-people | A0 | Human PIP decision and signed PIP |

## Evidence and rating rules
Use **Situation – Behavior – Impact (SBI)** for every strength and gap: *when/where it happened, what the person observably did or delivered, and the effect on customers, teammates or goals*.

| Rating | Meaning |
|---|---|
| **Exceeds expectations** | Delivered every core goal and materially raised results or capability beyond scope |
| **Meets expectations** | Reliably delivered agreed goals and role responsibilities at standard (where most strong performers sit) |
| **Developing / inconsistent** | Met some goals (or still ramping in a new role) with clear, coachable gaps to close next period |
| **Below expectations** | Consistently missed core role expectations despite feedback during the period |

## Compliance basics
Performance evaluations, promotions, pay decisions and PIPs must be based on job-related performance and never penalize protected leave, disability or pregnancy accommodations, caregiving responsibilities, whistleblowing or protected concerted activity. Outside US at-will employment, and even within it when anti-discrimination, retaliation or implied-contract rules apply, many jurisdictions (including the UK, EU member states, Canada and Australia) require a fair reason and a fair process before dismissal for performance, which in practice means clear warnings and a documented chance to improve, once the employee has the required protection or service. Consult `head-of-people` and `legal-counsel` before opening or concluding a PIP, check local law on written notice of contract changes, and record applicable rules in `business-context.md` (section 9 and `HR-4`). This is general information, not legal advice.

## Decision rules
- **No surprises in a formal review:** a `Below expectations` rating requires prior documented feedback in 1:1s during the period. If the manager never gave clear feedback first, fix the coaching gap immediately rather than ambushing the employee.
- **Counter recency and halo bias:** check evidence from the first half of the period as carefully as the last four weeks, and evaluate each goal separately.
- **Adjust goals, not ratings, for protected leave:** evaluate an employee who took approved parental, medical or military leave on the active working period, never penalizing time on protected leave.
- **Every role, team or manager move triggers an IT mover notice:** send IT (`head-of-it`) the mover notice before the effective date so old-role permissions do not accumulate alongside new ones ([IT-SOP-002](../../it/sops/IT-SOP-002-access-requests-and-jml.md)).
- **A PIP is genuine structured support, not paperwork theater:** every PIP states 2–4 specific measurable targets, weekly manager support sessions, and a clear review date.

## Quality checks
- [ ] Every statement in a written review cites specific examples or outcomes rather than personality labels ("bad attitude", "rockstar").
- [ ] Evidence spans the whole review period, not only recent weeks.
- [ ] Calibration occurred before ratings or pay changes were communicated to employees.
- [ ] 95%+ of eligible employees received both a written review and a live conversation ([HR-KPI-011](../kpis.md#hr-kpi-011)).
- [ ] Every role, team or manager change produced both a payroll/HRIS handoff and a dated mover notice to IT before the effective date.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Employee raises a medical issue, burnout, accommodation need or complaint during a review or PIP | Pause the affected part of the review or PIP and use the confidential routing rules in [HR-SOP-005](HR-SOP-005-policies-and-employee-questions.md) or [HR-SOP-007](HR-SOP-007-leave-and-absence.md), including the independent contact in `HR-2` when `owner-ceo` or `head-of-people` is implicated | head-of-people (or independent contact in HR-2) |
| Employee requests or is offered a move to another state or country | Pause before confirming; check payroll/tax registration ([FIN-SOP-009](../../finance/sops/FIN-SOP-009-tax-and-compliance-calendar.md)) and local employment law first | finance-manager, legal-counsel, head-of-people |
| Employee disagrees in writing with their review | Attach the employee's written rebuttal to the review record and review facts with HR | head-of-people |
| Manager completed fewer than two 1:1s before proposing a PIP | Require documented expectations and regular coaching first unless misconduct applies | head-of-people |
| PIP period ends without targets met | Human review with HR and counsel before any role change or separation ([HR-SOP-008](HR-SOP-008-offboarding.md)) | head-of-people, legal-counsel, owner-ceo |

## Records
Agreed goals, finalized reviews, employee acknowledgments/comments, calibration outcomes, written change confirmations, IT mover notices and any PIP documents stored in the restricted HR system for the statutory employment-record retention period.

## Agent notes
[`prep-performance-review`](../../../departments/hr/skills/prep-performance-review/SKILL.md) organizes a manager's full-period notes, project artifacts and self-review inputs into SBI-structured evidence, flags recency bias or vague personality phrasing, and drafts goal/discussion templates, review-cycle launch prompts and post-approval payroll/IT mover notices (steps 1–3, 5 and 10–11, max autonomy **A1**). **Ratings, calibration, promotions, compensation changes and PIP decisions are human hard stops:** the skill never picks a rating (step 6 is A0), recommends firing, or drafts a PIP unless a human states the decision and the observable expectations to structure.
