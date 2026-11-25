---
id: HR-SOP-006
title: Performance check-ins and reviews
department: hr
version: 0.1.0
status: active
owner: head-of-people
raci:
  responsible: [line-manager, hr-generalist]
  accountable: head-of-people
  consulted: [employee, owner-ceo, finance-manager, legal-counsel]
  informed: [payroll-administrator]
trigger: Start of a goal period, recurring manager one-to-ones, the scheduled semiannual or annual review cycle, or sustained performance gaps.
frequency: weekly/biweekly (1:1s); semiannual or annual (formal reviews)
inputs:
  - Role outcomes (HR-SOP-001) or prior-cycle goals and 30/60/90 plan (HR-SOP-004)
  - 1:1 notes, work artifacts, KPIs, employee self-review and peer feedback across the full period
  - Rating definitions and compensation/promotion budget (business-context.md)
outputs:
  - Written period goals agreed between manager and employee
  - Completed written performance reviews with calibrated human ratings and development plans
  - Approved pay/promotion changes handed to HR-SOP-009 (if part of the cycle)
  - Where decided by humans, a structured performance-improvement plan (PIP) with clear support and milestones
kpis: [HR-KPI-011, HR-KPI-012]
skills: [prep-performance-review]
related_sops: [HR-SOP-004, HR-SOP-008, HR-SOP-009]
max_autonomy: A2
review_cycle: semiannual
last_reviewed: 2026-11-25
---

# HR-SOP-006 Performance check-ins and reviews

## Purpose
Make sure every employee knows what good work looks like, gets honest feedback throughout the year rather than surprises once a year, and is evaluated on observable results across the full review period.

## Scope
**In:** setting period goals, running regular 1:1s, running formal performance review cycles, manager calibration, development planning, and structuring performance-improvement plans (PIPs) when humans decide one is needed.
**Out:** probation sign-off ([HR-SOP-004](HR-SOP-004-new-hire-onboarding.md)), misconduct or disciplinary investigations (handled by `head-of-people` and `legal-counsel`), involuntary termination ([HR-SOP-008](HR-SOP-008-offboarding.md)), payroll processing ([HR-SOP-009](HR-SOP-009-payroll-change-preparation.md)).

## Trigger
Start of each goal cycle, recurring weekly or biweekly 1:1s, launch of the formal review cycle by `hr-generalist`, or a persistent gap against agreed expectations that regular coaching has not resolved.

## Procedure

**Ongoing rhythm (all year)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Agree 3–5 measurable goals for the period (what outcome, how measured, by when) and record them in the HR system or review doc | line-manager | A1 | Agreed period goals |
| 2 | Hold weekly or biweekly 1:1s covering progress, blockers, manager support needed and two-way feedback; capture 3–5 action bullets | line-manager | A1 | Dated 1:1 notes |

**Formal review cycle**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 3 | Launch the review cycle with timeline, prompts and instructions; send reminders to eligible employees and managers | hr-generalist | A2 | Cycle launched |
| 4 | Complete the employee self-review (results against goals, proudest contributions, growth areas, support needed) and optional peer feedback | employee | A0 | Self-review and peer inputs |
| 5 | Gather evidence from the **entire** review period (not just the last month), draft the written review using the SBI framework below, and propose a provisional rating | line-manager | A1 | Draft review and provisional rating |
| 6 | Run calibration across managers to check that rating standards are applied consistently and challenge unsupported claims or bias | head-of-people | A0 | Calibrated ratings (**hard stop**) |
| 7 | Approve any linked promotion or compensation changes within the approved budget (if compensation is tied to this cycle) | owner-ceo | A0 | Approved comp/promo decisions (**hard stop**) |
| 8 | Finalize the written review, share it before or during a live 45–60 minute review conversation, and agree next-period goals and 1–2 development actions | line-manager | A0 | Completed review ([HR-KPI-011](../kpis.md#hr-kpi-011)) |
| 9 | Pass any approved compensation or title changes in writing to `payroll-administrator` ([HR-SOP-009](HR-SOP-009-payroll-change-preparation.md)) | hr-generalist | A1 | Payroll change handoff |

**If performance stays below standard**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 10 | Review prior 1:1 coaching notes, rule out unaddressed leave/accommodation factors, and decide (human only) whether to open a structured 30–60 day PIP; if approved, structure observable targets, weekly check-ins and manager support | head-of-people | A0 | Human PIP decision and signed PIP |

## Evidence and rating rules
Use **Situation – Behavior – Impact (SBI)** for every strength and gap: *when/where it happened, what the person observably did or delivered, and the effect on customers, teammates or goals*.

| Rating | Meaning |
|---|---|
| **Exceeds expectations** | Delivered every core goal and materially raised results or capability beyond scope |
| **Meets expectations** | Reliably delivered agreed goals and role responsibilities at standard (where most strong performers sit) |
| **Developing / inconsistent** | Met some goals (or still ramping in a new role) with clear, coachable gaps to close next period |
| **Below expectations** | Consistently missed core role expectations despite feedback during the period |

## Compliance basics
Performance evaluations, promotions, pay decisions and PIPs must be based on job-related performance and never penalize protected leave, disability or pregnancy accommodations, caregiving responsibilities, whistleblowing or protected concerted activity. Outside US at-will employment, and even within it when anti-discrimination, retaliation or implied-contract rules apply, many jurisdictions (including the UK, EU member states, Canada and Australia) require a fair reason and a fair process before dismissal for performance, which in practice means clear warnings and a documented chance to improve, once the employee has the required protection or service. Consult `head-of-people` and `legal-counsel` before opening or concluding a PIP, check local law, and record applicable rules in `business-context.md`, section 9. This is general information, not legal advice.

## Decision rules
- **No surprises in a formal review:** a `Below expectations` rating requires prior documented feedback in 1:1s during the period. If the manager never gave clear feedback first, fix the coaching gap immediately rather than ambushing the employee.
- **Counter recency and halo bias:** check evidence from the first half of the period as carefully as the last four weeks, and evaluate each goal separately.
- **Adjust goals, not ratings, for protected leave:** evaluate an employee who took approved parental, medical or military leave on the active working period, never penalizing time on protected leave.
- **A PIP is genuine structured support, not paperwork theater:** every PIP states 2–4 specific measurable targets, weekly manager support sessions, and a clear review date.

## Quality checks
- [ ] Every statement in a written review cites specific examples or outcomes rather than personality labels ("bad attitude", "rockstar").
- [ ] Evidence spans the whole review period, not only recent weeks.
- [ ] Calibration occurred before ratings or pay changes were communicated to employees.
- [ ] 95%+ of eligible employees received both a written review and a live conversation ([HR-KPI-011](../kpis.md#hr-kpi-011)).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Employee raises a medical issue, burnout, accommodation need or complaint during a review or PIP | Pause the performance process on that point and route immediately to HR ([HR-SOP-005](HR-SOP-005-policies-and-employee-questions.md), [HR-SOP-007](HR-SOP-007-leave-and-absence.md)) | head-of-people |
| Employee disagrees in writing with their review | Attach the employee's written rebuttal to the review record and review facts with HR | head-of-people |
| Manager completed fewer than two 1:1s before proposing a PIP | Require documented expectations and regular coaching first unless misconduct applies | head-of-people |
| PIP period ends without targets met | Human review with HR and counsel before any role change or separation ([HR-SOP-008](HR-SOP-008-offboarding.md)) | head-of-people, legal-counsel, owner-ceo |

## Records
Agreed goals, finalized reviews, employee acknowledgments/comments, calibration outcomes and any PIP documents stored in the restricted HR system for the statutory employment-record retention period.

## Agent notes
[`prep-performance-review`](../../../departments/hr/skills/prep-performance-review/SKILL.md) organizes a manager's full-period notes, project artifacts and self-review inputs into SBI-structured evidence, flags recency bias or vague personality phrasing, and drafts goal/discussion templates (A1). **Ratings, promotions, compensation changes and PIP decisions are human hard stops:** the skill never picks a rating, recommends firing, or drafts a PIP unless a human states the decision and the observable expectations to structure.
