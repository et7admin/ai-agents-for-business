---
id: HR-SOP-008
title: Employee offboarding
department: hr
version: 0.3.0
status: active
owner: head-of-people
raci:
  responsible: [hr-generalist, line-manager]
  accountable: head-of-people
  consulted: [payroll-administrator, owner-ceo, head-of-it, legal-counsel]
  informed: [employee, finance-manager]
trigger: Written resignation received from an employee, scheduled end of a fixed-term contract, or an already-approved human decision to end employment.
frequency: per departing employee
inputs:
  - Written resignation or human-approved separation record with separation type and last working day
  - Employment contract, notice terms, accrued leave balance and asset list
  - Final-pay timing, notice/return rules and compliance rules for the employee's location (business-context.md, section 9, HR-3 and HR-4)
outputs:
  - Completed offboarding checklist with transition of responsibilities and customer contacts
  - Legal or investigation hold decision recorded and IT access confirmed revoked on (or immediately upon) separation
  - Company hardware and property recovered (preserved unwiped if under hold)
  - Verified final-pay and accrued-leave instructions handed to payroll before statutory deadlines
  - Optional exit interview notes and retained former-employee records
kpis: [HR-KPI-012, HR-KPI-013, HR-KPI-014]
skills: [run-offboarding-checklist]
related_sops: [HR-SOP-001, HR-SOP-005, HR-SOP-007, HR-SOP-009, IT-SOP-002, IT-SOP-003]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-28
---

# HR-SOP-008 Employee offboarding

## Purpose
Handle every departure respectfully, securely and on time: protect company systems and customer continuity, pay every amount owed by the legal deadline, recover equipment, and learn why people leave.

## Scope
**In:** administrative and operational offboarding once a resignation arrives or a human separation decision is already made—acknowledgment, transition planning, IT access revocation coordination, asset recovery, final-pay calculation inputs, exit interviews and record retention.
**Out:** **deciding** to dismiss, lay off or discipline an employee (**a strict human hard stop** made by `owner-ceo`, `head-of-people` and `legal-counsel` before this SOP starts), executing IT account disablement itself (performed by IT), transmitting final-pay funds (Finance / payroll provider).

## Trigger
An `employee` submits a resignation, a fixed-term contract nears expiry without renewal, or `head-of-people` initiates offboarding following a human-approved involuntary separation.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Confirm separation type (voluntary resignation, fixed-term end, or human-approved involuntary separation), applicable notice period (contractual or requested voluntary notice under at-will policy), last working day and final-pay statutory deadline; set HR status to `Offboarding` | hr-generalist | A1 | Confirmed separation timeline |
| 2 | Acknowledge a resignation in writing (or deliver human-prepared separation paperwork reviewed by `legal-counsel`), summarizing last day, return of property, benefits end/continuation info and ongoing confidentiality obligations | head-of-people | A0 | Written confirmation delivered |
| 3 | Check with `legal-counsel` whether litigation or an investigation is reasonably foreseeable and record **`Legal or investigation hold: yes / no`** for the leaver's device, mailbox, chat and files | head-of-people | A0 | Legal hold flag recorded (`yes` / `no`) |
| 4 | Send the offboarding schedule to IT (`head-of-it`) specifying exact access-cutoff timing (close of business on the last working day for standard resignations; immediate cutoff coordinated live for involuntary or high-risk exits) and **`Legal or investigation hold: yes / no`** (if `yes` or blank, IT preserves and asks before wiping or deleting under [IT-SOP-002](../../it/sops/IT-SOP-002-access-requests-and-jml.md) and [IT-SOP-003](../../it/sops/IT-SOP-003-device-setup-and-asset-management.md)) | hr-generalist | A2 | IT offboarding request with hold flag |
| 5 | Build the work-transition plan: open projects, customer/vendor contacts to introduce, recurring tasks, shared documents and credentials to transfer | line-manager | A1 | Transition checklist |
| 6 | Agree and send a brief, respectful team (and, if external-facing, customer) transition announcement | line-manager | A2 | Transition messages sent |
| 7 | Calculate final-pay inputs—worked days through last day, accrued unused leave payout (where required by law or policy), commissions/bonuses due, expense cutoff and lawful deductions—and send to `payroll-administrator` ([HR-SOP-009](HR-SOP-009-payroll-change-preparation.md)) ahead of the statutory deadline | hr-generalist | A1 | Verified final-pay instruction |
| 8 | Arrange return of laptop, phone, keys, badges and cards (on-site handover or prepaid insured courier kit), log receipt with IT carrying the `Legal or investigation hold: yes / no` status, and ask `finance-manager` to cancel any company payment cards and to have the person removed as a user or signatory at the **bank, payroll provider and payment processor** by the end of the last working day (`owner-ceo` does this when the leaver is `finance-manager`) | hr-generalist | A2 | Asset return logged; cards and bank access on the list |
| 9 | Offer a voluntary 20–30 minute exit interview led by `hr-generalist` or `head-of-people` (not the direct manager) for voluntary leavers | hr-generalist | A2 | Exit interview notes (optional) |
| 10 | On the last working day, verify written confirmation from IT that SSO, email, chat, cloud apps, admin tokens and building access are revoked, forward inbox/voicemail per policy, and set HR status to `Former` | hr-generalist | A0 | Same-day revocation verified ([HR-KPI-013](../kpis.md#hr-kpi-013)) |
| 11 | Archive personnel and payroll records under the statutory retention schedule (maintaining any active legal hold) and review exit themes quarterly | head-of-people | A0 | Records archived; themes reviewed |

## Compliance basics
Involuntary terminations, redundancies and severance agreements carry significant legal requirements across jurisdictions and must be reviewed by `head-of-people` and `legal-counsel` before action. Final-pay deadlines and unused-vacation payout rules vary strictly by jurisdiction—for example, California generally requires final wages immediately upon involuntary termination (or within 72 hours for an unannounced resignation) and treats accrued vacation as earned wages that must be paid out, whereas other states and countries permit payment on the next regular payday or set different rules for accrued leave. Deductions from final pay for unreturned equipment are unlawful or tightly restricted in many jurisdictions without specific written consent and minimum-wage safeguards. Employers may also owe statutory separation notices, tax forms (such as P45 in the UK or Record of Employment in Canada), or benefits-continuation notices (such as COBRA or state equivalents in the US). Group layoffs or plant closings may trigger statutory notice periods and consultation duties, such as the federal WARN Act and state mini-WARN laws in the US or collective consultation rules in the UK and EU. Preserve potentially relevant records, including email, chat and files on devices and mailboxes, once litigation is reasonably foreseeable—pause deletion and device wipes for affected people once that point is reached and ask `legal-counsel` when unsure. Check local law and counsel for every separation and record your rules in `business-context.md` (section 9, `HR-3` and `HR-4`). This is general information, not legal advice.

## Decision rules
- **Hard stop on termination decisions:** an AI agent never recommends terminating an employee, assesses "for cause" grounds, selects layoff names, or drafts a termination decision memo.
- **Legal hold before any wipe or deletion:** every leaver notice to IT carries **`Legal or investigation hold: yes / no`**. If the flag is `yes` or left blank, IT preserves the device, mailbox, accounts and files and checks with `head-of-people` and `legal-counsel` (or only the independent contact in `HR-2` if `owner-ceo` or `head-of-people` is implicated) before wiping or deleting.
- **Access removal is verified, not assumed:** step 10 closes only when IT confirms revocation across both SSO and standalone tools without SSO ([HR-KPI-013](../kpis.md#hr-kpi-013)).
- **Never withhold earned final pay to force laptop return:** pursue unreturned hardware separately unless `legal-counsel` confirms a specific deduction is lawful in that jurisdiction.
- **Immediate-exit protocol:** for involuntary separations or resignations moving to a direct competitor where garden leave/waived notice applies, align IT cutoff, legal-hold status, payroll timing and leadership sign-off *before* the conversation begins.

## Quality checks
- [ ] Final-pay deadline for the employee's exact work location was checked on day one of notice.
- [ ] `Legal or investigation hold: yes / no` was recorded by `head-of-people` and included on the IT leaver notice before any device wipe or mailbox deletion.
- [ ] IT confirmed access revocation on or before the last working day ([HR-KPI-013](../kpis.md#hr-kpi-013)).
- [ ] Every customer-facing relationship or recurring task had a named new owner before the last day.
- [ ] Final-pay inputs reached `payroll-administrator` in time for on-cycle or required off-cycle payment ([HR-KPI-014](../kpis.md#hr-kpi-014)).
- [ ] Hardware return was confirmed (or escalated if overdue) and any company payment card was canceled.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Resignation letter alleges harassment, discrimination, unsafe conditions or constructive dismissal | Instruct IT to preserve the device and records immediately, ask the authorized human or independent contact to record the hold decision, and treat immediately as a mandatory escalation ([HR-SOP-005](HR-SOP-005-policies-and-employee-questions.md)) alongside offboarding. If `owner-ceo` or `head-of-people` is implicated, route only to the pre-named independent contact (`HR-2`), never to the person implicated, and have that contact oversee steps 2, 3 and 11 | head-of-people, legal-counsel (or independent contact in HR-2) |
| Jurisdiction requires same-day or 72-hour final pay | Trigger an immediate off-cycle payroll request with Finance | payroll-administrator, finance-manager |
| Departing employee holds sole admin access to critical accounts or domains | Transfer ownership with IT *before* disabling the account | head-of-it |
| Hardware is not returned within 5 business days of last day (starting point; set your own) | Follow up in writing; escalate to HR and Legal before any fee action | head-of-people, legal-counsel |

## Records
Resignation or separation notice, completed offboarding checklist, `Legal or investigation hold` decision, IT revocation confirmation, equipment return receipt, final-pay instruction and exit interview notes in restricted HR storage, kept for the statutory post-employment retention period (or until any legal hold is lifted by `legal-counsel`).

## Agent notes
[`run-offboarding-checklist`](../../../departments/hr/skills/run-offboarding-checklist/SKILL.md) screens for immediate safety or self-harm crises first, builds the dated offboarding checklist, transition task list, IT revocation request draft (carrying the human-recorded `Legal or investigation hold: yes / no` flag), final-pay input checklist, asset-return instructions and optional exit-interview guide (steps 1 and 4–9 as drafts/A2; handover-only mode on steps 5–6 when invoked by `line-manager`). It **refuses** any request to decide whether to fire someone, build a case for termination, draft severance/release legal clauses, clear a legal hold without human instruction, revoke IT access directly, or approve final pay.
