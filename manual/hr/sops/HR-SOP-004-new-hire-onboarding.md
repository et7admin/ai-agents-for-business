---
id: HR-SOP-004
title: New hire onboarding
department: hr
version: 0.2.1
status: active
owner: head-of-people
raci:
  responsible: [hr-generalist, line-manager]
  accountable: head-of-people
  consulted: [employee, payroll-administrator, head-of-it]
  informed: [recruiter]
trigger: A candidate signs their offer pack and confirms a start date (Stage Hired in HR-SOP-003).
frequency: per new hire
inputs:
  - Signed offer pack (including employment contract or written statement of particulars and any IP/confidentiality agreement), start date, location and role outcomes (HR-SOP-001, HR-SOP-003)
  - Employee handbook and required policy acknowledgments (HR-SOP-005)
  - Standard role tool list, required trainings and onboarding checklist (business-context.md, section 7, section 9, HR-2 and HR-4)
outputs:
  - Pre-start paperwork, signed day-one contract/IP check, payroll enrollment inputs and IT provisioning request completed before day one
  - Right-to-work / eligibility verification and scheduled statutory/security trainings completed within deadlines
  - Written 30/60/90-day plan agreed in week one
  - Documented 30, 60 and 90-day (and probation) check-ins
kpis: [HR-KPI-006, HR-KPI-007, HR-KPI-008, HR-KPI-010]
skills: [plan-employee-onboarding]
related_sops: [HR-SOP-003, HR-SOP-005, HR-SOP-006, HR-SOP-009, IT-SOP-002, IT-SOP-003, IT-SOP-007]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# HR-SOP-004 New hire onboarding

## Purpose
Give every new hire a structured, welcoming start where paperwork, accounts, equipment and clear expectations are ready before day one, and catch support needs early through 30/60/90-day check-ins.

## Scope
**In:** pre-start administration from signed offer to day one, right-to-work verification, coordinating device and account setup with IT, day-one orientation, week-one ramp, the 30/60/90-day plan, and probation check-ins.
**Out:** technical IT account creation and device imaging themselves (IT carries those out), payroll execution ([HR-SOP-009](HR-SOP-009-payroll-change-preparation.md)), ongoing review cycles after day 90 ([HR-SOP-006](HR-SOP-006-performance-check-ins-and-reviews.md)).

## Trigger
Signed offer received ([HR-SOP-003](HR-SOP-003-interviews-selection-and-offer.md)). Start pre-boarding within **one business day** of signature, ideally at least 5–10 business days before the start date.

## Procedure

**Pre-start (before day 1)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Create the employee record (`Pre-start` status) in the HR system, verify that a signed employment contract (or written statement of particulars) and any IP/confidentiality agreement are in place where law or policy requires, and generate the dated onboarding checklist | hr-generalist | A2 | HR record and checklist |
| 2 | Send the pre-start welcome email: start time, location/link, day-one schedule, buddy name and secure self-service link for tax/bank/emergency forms | hr-generalist | A2 | Welcome email sent |
| 3 | Submit the starter request to IT (`head-of-it`) at least 5 business days before start with start date, role, manager, device spec and least-privilege tool list, and confirm readiness 2 business days before start | hr-generalist | A2 | IT starter request confirmed ([HR-KPI-006](../kpis.md#hr-kpi-006)) |
| 4 | Pass verified starter compensation, start date and tax/payroll setup status to `payroll-administrator` for the next pay run ([HR-SOP-009](HR-SOP-009-payroll-change-preparation.md)) | hr-generalist | A1 | Starter payroll handoff |
| 5 | Draft the 30/60/90-day plan from the role outcomes in [HR-SOP-001](HR-SOP-001-headcount-and-job-description.md), assign an onboarding buddy and book week-one intros | line-manager | A1 | 30/60/90-day plan and week-one calendar |

**Day 1 and Week 1**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 6 | Complete statutory right-to-work / work-eligibility verification on time by inspecting required documents through the lawful process | hr-generalist | A0 | Verified eligibility record |
| 7 | Run day-one orientation: welcome, tool sign-in check, security basics, scheduling 14-calendar-day security awareness training ([IT-SOP-007](../../it/sops/IT-SOP-007-phishing-and-security-awareness.md)) and any mandatory local harassment-prevention or workplace-safety training, benefits enrollment deadlines and handbook acknowledgment ([HR-SOP-005](HR-SOP-005-policies-and-employee-questions.md)) | hr-generalist | A0 | Orientation complete; status set to `Onboarding` |
| 8 | Walk through the 30/60/90-day plan together, agree any adjustments, set recurring 1:1s and assign a small week-one deliverable | line-manager | A0 | Agreed 30/60/90-day plan |

**Days 30, 60 and 90 / probation**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 9 | Hold and document the 30-day and 60-day check-ins: wins, blockers, clarity of expectations, support needed and handbook/process questions | line-manager | A1 | 30-day and 60-day check-in notes |
| 10 | Hold the 90-day / end-of-probation review; human manager and HR confirm probation completion (or escalate early if extending/ending) and set status to `Active` | head-of-people | A0 | Probation decision (**hard stop**); `Active` status |

## 30/60/90-day plan structure
- **Days 1–30 (Learn & ship one small thing):** understand customers, product/service, tools and core SOPs; shadow key teammates; complete one bounded real task with feedback.
- **Days 31–60 (Contribute consistently):** own defined recurring responsibilities or projects with regular review; build working relationships with cross-functional partners.
- **Days 61–90 (Own outcomes):** operate at expected autonomy on the 90-day outcomes from the job description; agree Q2 goals for [HR-SOP-006](HR-SOP-006-performance-check-ins-and-reviews.md).

## Compliance basics
Employers must verify every new hire's legal right to work—for example, completing Form I-9 in the US (employee Section 1 no later than the first day of work for pay, and employer inspection of documents in Section 2 within three business days of the first day of work) or completing a statutory right-to-work check *before* employment starts in the UK. Written terms also carry strict timing rules: in the UK, employees and workers must receive a written statement of particulars on or before day one for the principal statement (with the wider statement within two months; check current rules), and across EU member states essential written terms are due within the first week to month depending on the item and country. Tax withholding forms, statutory new-hire reporting, workplace safety briefings, mandatory harassment-prevention training and benefits-enrollment windows also carry local deadlines. Probationary periods and the notice rules that apply during probation are regulated by law in many countries outside the US, while the UK and Canadian provinces set no fixed probation length but still apply statutory notice and dismissal-protection rules. Check local law and `legal-counsel`, and record your jurisdiction's deadlines in `business-context.md` (section 9 and `HR-4`). This is general information, not legal advice.

## Decision rules
- **Signed contract, IP terms and pre-work eligibility checks by day one:** verify that a signed employment contract (or written statement of particulars) and any IP/confidentiality agreement are in place by day one where the law or policy requires, and pause work if a required pre-work right-to-work check (such as in the UK) or statutory window (such as US Form I-9) is missed until resolved with `head-of-people`.
- **Collect bank, tax and ID details only in the secure HR/payroll portal:** never ask a new hire to email photos of passports, Social Security / national ID numbers or bank details in plain email or chat.
- **No surprise probation failures:** if a new hire is off track at day 30 or 45, `line-manager` must alert `hr-generalist` and `head-of-people` immediately, state clear written expectations and offer support—never wait silent until day 89.

## Quality checks
- [ ] Signed employment contract (or written statement of particulars) and any required IP/confidentiality agreement are on file by day one, and IT confirmed accounts and hardware ready at least 2 business days before day one ([HR-KPI-006](../kpis.md#hr-kpi-006)).
- [ ] Right-to-work verification was completed within the statutory deadline.
- [ ] Employee signed the current handbook acknowledgment ([HR-KPI-010](../kpis.md#hr-kpi-010)), and 14-calendar-day security awareness ([IT-SOP-007](../../it/sops/IT-SOP-007-phishing-and-security-awareness.md)) plus any mandatory local trainings are scheduled with due dates.
- [ ] Written 30/60/90-day plan was reviewed live in week one.
- [ ] 30, 60 and 90-day check-ins are documented on time ([HR-KPI-008](../kpis.md#hr-kpi-008)).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Laptop or core account won't be ready for day one | Escalate to `head-of-it` at T−2 days; arrange temporary pairing/orientation schedule so day one isn't wasted | head-of-it, hr-generalist |
| New hire cannot present right-to-work documents on time | Follow statutory receipt/grace rules only where permitted; do not improvise or accept unofficial documents | head-of-people, legal-counsel |
| New hire requests workplace or equipment accommodations | Route promptly through HR; do not record medical details in general onboarding trackers | hr-generalist, head-of-people |
| Manager proposes extending or ending probation | Stop; review documented check-ins, notice terms and local law before any conversation | head-of-people, legal-counsel |

## Records
Onboarding checklist, signed handbook acknowledgment, 30/60/90-day plan and check-in notes in the HR system; right-to-work records stored in their dedicated statutory file (kept separate where required by law) for the statutory retention period.

## Agent notes
[`plan-employee-onboarding`](../../../departments/hr/skills/plan-employee-onboarding/SKILL.md) drafts the dated onboarding checklist, welcome email, IT provisioning request (in prose/ticket draft), week-one schedule, 30/60/90-day plan and milestone check-in agendas (A1), and, at A2, creates the checklist and sends the approved welcome email and IT request (steps 1–3). It never collects or reads government IDs or bank numbers in chat, never grants IT permissions itself, and never makes probation pass/extend/termination decisions (step 10 is a human hard stop).
