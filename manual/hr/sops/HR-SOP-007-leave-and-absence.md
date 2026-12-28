---
id: HR-SOP-007
title: Leave and absence management
department: hr
version: 0.3.1
status: active
owner: head-of-people
raci:
  responsible: [hr-generalist, line-manager]
  accountable: head-of-people
  consulted: [employee, legal-counsel]
  informed: [payroll-administrator]
trigger: An employee requests planned time off, reports an unplanned absence, requests statutory/extended leave, or returns from leave.
frequency: per leave request or absence event
inputs:
  - Leave request or absence notification (type, dates, full/partial days)
  - Employee time-off balance, team coverage calendar and handbook leave policy (HR-SOP-005; business-context.md, HR-2)
  - Statutory leave rules for the employee's location (business-context.md, section 9 and HR-4)
outputs:
  - Timely approval, coverage plan or confidential HR routing for statutory/protected leave
  - Accurate leave balances and `On leave` lifecycle status where applicable
  - Pay-affecting leave dates (without medical details) passed to HR-SOP-009
  - Supportive return-to-work check-in completed and `Active` status restored after extended or repeated absence
kpis: [HR-KPI-014]
skills: [process-leave-request]
related_sops: [HR-SOP-005, HR-SOP-009]
max_autonomy: A2
review_cycle: semiannual
last_reviewed: 2026-12-27
---

# HR-SOP-007 Leave and absence management

## Purpose
Make taking routine time off straightforward and fair, keep team coverage and leave balances accurate, and route medical, family or other statutory leave straight to HR so employee privacy and legal rights are protected.

## Scope
**In:** annual leave / vacation / PTO requests, unplanned sick or emergency absence, bereavement, jury/civic duty, routing and coordinating statutory or extended leave (medical, family, parental, caregiver, military), leave record-keeping and return-to-work check-ins.
**Out:** public holiday calendars (set annually in the handbook), workplace injury workers'-compensation claims (escalate immediately to `hr-generalist`, `head-of-people` and `legal-counsel`), calculating statutory leave pay in the payroll engine ([HR-SOP-009](HR-SOP-009-payroll-change-preparation.md) and the payroll provider).

## Trigger
An `employee` submits a leave request, reports an unplanned absence, mentions a need for medical/family/parental/military leave, or prepares to return from extended leave.

## Procedure

**Routine planned leave (PTO / vacation)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Submit the leave request in the HR system with start/end dates and total days/hours within the notice window in the handbook | employee | A0 | Leave request |
| 2 | Check whether the request involves statutory/protected leave (route to step 6 if so); otherwise check accrued balance, handbook rules and team coverage | line-manager | A1 | Policy and coverage check |
| 3 | Approve the request within 2 business days (or discuss alternative dates if critical coverage fails) | line-manager | A0 | Approval decision |
| 4 | Update the HR system balance, block team availability calendar (labeled "Out of office" only) and confirm to the employee | hr-generalist | A2 | Balance and calendar updated |
| 5 | Before planned leave longer than 3 working days (or the threshold in `business-context.md`, `HR-2`), share a short handoff note: open items, temporary owner per item and who handles urgent escalations | employee | A1 | Coverage handoff note |

**Statutory / extended leave**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 6 | For any statutory, medical, family, parental, pregnancy, bereavement or military leave—or sick absence exceeding the handbook's self-certification threshold—route confidentially to HR | hr-generalist | A0 | Confidential HR intake |
| 7 | Confirm statutory eligibility, notice/certification rules and job-protection rights (consulting `legal-counsel` as needed), set status to `On leave` for extended leave, and confirm terms in writing | head-of-people | A0 | Written leave confirmation |
| 8 | Send pay-affecting dates and pay tier (e.g. full pay, statutory pay, unpaid) to `payroll-administrator` for [HR-SOP-009](HR-SOP-009-payroll-change-preparation.md), with zero medical details | hr-generalist | A1 | Payroll leave input |
| 9 | On return from extended or repeated absence, hold a supportive live return-to-work check-in: welcome back and confirm day-to-day workload and any HR-agreed phased return or adjustments | line-manager | A0 | Return-to-work check-in held |
| 10 | Record any HR-confirmed fitness-for-work or accommodation terms in restricted HR files (`HR-R`), draft the `Active` status restoration in the HR system, and draft the notice to `payroll-administrator` if pay resumes or changes | hr-generalist | A1 | `Active` status and payroll notice drafted |

**Short sick or emergency absence**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 11 | Acknowledge the message the same day: thank the employee, wish them well, ask only when they expect to be back and whether anything urgent needs cover. Don't ask what is wrong. If any sign under "When a short absence goes to HR" applies, use step 6 instead | line-manager | A1 | Acknowledgment sent |
| 12 | Log the absence in the HR system (type "Sick" or "Emergency", and the dates, with no symptoms or reason; for a possible injury at work, HR chooses the type), block the calendar as "Out of office", and use step 8 if pay is affected | hr-generalist | A2 | Absence logged; calendar blocked |

### When a short absence goes to HR
Handle an absence as short while it stays within the self-certification limit in `business-context.md` (`HR-2`). The starter limit is **3 working days in a row**; from the fourth it goes to HR (step 6). In the US, a business with 50 or more employees should use 3 calendar days, weekends included, because a longer illness can start protected family and medical leave. The limit decides who handles the absence. It doesn't decide when a doctor's note may be requested: HR checks local law for that. Employees in the UK, for example, don't need a fit note for the first 7 days.

Go to HR on day 1, however short the absence, if the message mentions a hospital stay or surgery, a long-term condition or disability, mental health, pregnancy, an injury or illness caused by work, caring for someone else, or any other reason in step 6.

## Leave routing matrix
| Leave category | Who handles | What appears on team calendar |
|---|---|---|
| Vacation / PTO / personal days within balance | `line-manager` approves | "Out of office" |
| Short sick / emergency absence (within self-certification days) | `line-manager` acknowledges; logged in HRIS | "Out of office" (never "Sick with…") |
| Extended sick, medical, surgery, mental health, disability | Route immediately to `hr-generalist` / `head-of-people` | "Out of office" |
| Parental, maternity, paternity, adoption, family/caregiver, pregnancy | Route immediately to `hr-generalist` / `head-of-people` | "Out of office" |
| Military, jury duty, voting, domestic-violence/safe leave, bereavement | `hr-generalist` / `head-of-people` confirms statutory entitlement | "Out of office" |

## Compliance basics
Statutory leave and accommodation laws, such as the US Family and Medical Leave Act (FMLA, which covers private employers with 50 or more employees in 20 or more workweeks in the current or prior year, plus public agencies and schools of any size), the Americans with Disabilities Act (ADA), the Pregnant Workers Fairness Act (PWFA), USERRA for military service, state paid family/sick leave laws, and statutory parental, sick and family leave laws in the UK, EU, Canada and Australia, grant eligible employees job-protected leave or accommodations and prohibit retaliation. Notice deadlines, employer eligibility notices (for example, strict multi-day response windows when an employer learns an absence may qualify for FMLA) and rules on when a doctor's note may be requested vary by jurisdiction. The ADA in the US requires employee medical information obtained through medical exams and disability-related inquiries to be kept confidential in separate medical files, and GDPR in the UK and EU treats health data as special-category data that needs extra safeguards and restricted access. Check local law and `legal-counsel` for the employee's work location and record applicable rules in `business-context.md` (section 9 and `HR-4`). This is general information, not legal advice.

## Decision rules
- **Managers never ask for medical diagnoses:** if an employee volunteers health details, thank them, do not write the diagnosis in 1:1 notes or team chat, and let HR handle any required medical certification in restricted storage.
- **First-come, fair-rotation on peak dates:** apply the same handbook coverage rule across the team and document the operational reason whenever a vacation date cannot be granted.
- **Employees do not work on statutory or medical leave:** pause work expectations and set clear auto-replies so teammates do not message someone on protected leave.
- **Unexplained absence ("no-call / no-show"):** attempt welfare contact across personal phone and emergency contact before treating an absence as misconduct, and escalate to `head-of-people` on day 1–2.

## Quality checks
- [ ] Routine PTO requests received a decision within 2 business days.
- [ ] Statutory or extended leave requests were routed immediately to HR within local notice deadlines.
- [ ] Zero medical diagnoses or health notes appear in team calendars, general HR notes or payroll sheets.
- [ ] Pay-affecting leave dates reached `payroll-administrator` before payroll cutoff ([HR-KPI-014](../kpis.md#hr-kpi-014)).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Employee cannot be reached on a scheduled workday (welfare concern) | Try phone/SMS; if unreachable, follow emergency-contact welfare protocol with HR | hr-generalist, head-of-people |
| Absence relates to a workplace injury or work-related illness | Make sure the employee gets any medical care they need, and start incident and workers'-compensation reporting the same day (including the insurer, where there is one). Replies to the employee don't say how it happened or who is at fault, and don't promise pay or a claim | hr-generalist, head-of-people, legal-counsel |
| Employee requests unpaid leave beyond accrued balance or remote work from abroad during leave | Check tax, immigration, benefits and precedent before answering | head-of-people, legal-counsel |
| Returning employee needs temporary duty or schedule adjustments | Coordinate confidentially with HR; do not deny informally | head-of-people |

## Records
Leave dates, type category, balance adjustments and pay-tier instructions in the HR system; any medical certificates or statutory forms stored strictly in restricted HR medical files separate from general personnel records, retained per local law.

## Agent notes
[`process-leave-request`](../../../departments/hr/skills/process-leave-request/SKILL.md) screens for immediate safety or self-harm crises first, classifies the leave type, flags any statutory/medical/protected leave (step 6, A0) for `hr-generalist` / `head-of-people` without recording medical details, checks accrued balance and coverage for routine PTO (step 2, A1), drafts the reply to a short sick or emergency absence (step 11, A1), drafts coverage handoff notes (step 5, A1), non-medical payroll inputs (step 8, A1) and return-to-work check-in agendas to support step 9 (A1), and applies approved HRIS/calendar updates or confirmation messages only after explicit approval (steps 4 and 12, A2), and drafts the `Active` status restoration and payroll notice (step 10, A1). Approving or denying leave (step 3), determining statutory eligibility (step 7) and holding live return check-ins (step 9) remain human actions.
