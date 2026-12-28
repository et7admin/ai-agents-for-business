---
id: HR-SOP-009
title: Payroll change preparation
department: hr
version: 0.3.0
status: active
owner: head-of-people
raci:
  responsible: [payroll-administrator]
  accountable: head-of-people
  consulted: [hr-generalist, line-manager, owner-ceo, finance-manager]
  informed: []
trigger: Every scheduled payroll cutoff (typically 3–5 business days before pay date), or an urgent statutory off-cycle final-pay event.
frequency: per pay period (weekly, biweekly, semimonthly or monthly)
inputs:
  - Prior pay-period register (business-context.restricted.md, HR-R), active employee headcount snapshot, and pay-frequency/proration rules (business-context.md, HR-3 and HR-4)
  - Verified starter records (HR-SOP-004), leaver final-pay instructions (HR-SOP-008) and pay-affecting leave records (HR-SOP-007)
  - Approved compensation/role changes and retroactive adjustments (HR-SOP-006), approved overtime/timesheets, bonuses/commissions, benefit deductions and statutory/court-ordered deductions
outputs:
  - Verified payroll change sheet with source approval cited for every line
  - Headcount reconciliation and period-over-period variance check
  - Written approval by an authorized approver separate from the preparer
  - Human submission to the payroll provider and post-run audit archive
kpis: [HR-KPI-014]
skills: [prepare-payroll-changes]
related_sops: [HR-SOP-004, HR-SOP-006, HR-SOP-007, HR-SOP-008, FIN-SOP-006, FIN-SOP-008]
max_autonomy: A1
review_cycle: quarterly
last_reviewed: 2026-12-28
---

# HR-SOP-009 Payroll change preparation

## Purpose
Pay every employee accurately and on time on the first run, with every pay change backed by a written approval and checked by a second pair of eyes before any money moves.

## Scope
**In:** collecting, verifying and reconciling HR and time inputs for each pay period (starters, salary/role changes, variable hours/overtime, pay-affecting leave, bonuses/commissions, benefit deductions, leavers), producing the payroll change pack, getting separation-of-duties sign-off, and handing off to human payroll submission.
**Out:** payroll tax remittances, general-ledger journal posting and cash-flow management (Finance), setting compensation policy (`owner-ceo`), contractor invoices (Accounts Payable in Finance).

## Trigger
The payroll input cutoff date on the annual payroll calendar (typically 3–5 business days before pay date), or an immediate off-cycle run required by final-pay law ([HR-SOP-008](HR-SOP-008-offboarding.md)).

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Announce the pay-period cutoff 2 business days ahead so managers approve timesheets/overtime and HR closes starter, leave and leaver inputs | payroll-administrator | A1 | Cutoff reminder |
| 2 | Collect all pay-period changes from authoritative records: new hires ([HR-SOP-004](HR-SOP-004-new-hire-onboarding.md)), pay/role changes and retroactive adjustments ([HR-SOP-006](HR-SOP-006-performance-check-ins-and-reviews.md)), pay-affecting leave ([HR-SOP-007](HR-SOP-007-leave-and-absence.md)), approved timesheets/commissions, voluntary and statutory/court-ordered deductions, and leavers ([HR-SOP-008](HR-SOP-008-offboarding.md)) | payroll-administrator | A1 | Consolidated change list |
| 3 | Verify that every change has its required written approval and that any bank/direct-deposit update was verified through a channel already on file (see decision rules), never from the message that asked for the change. Log each bank change: employee, who checked it, how, and when (no account numbers) | payroll-administrator | A0 | Source-verified inputs & bank-change log |
| 4 | Reconcile headcount (`prior paid headcount + starters − prior-period leavers = current paid headcount`; mid-period leavers paid on-cycle stay in current paid headcount and drop off next run) and check every checklist rule below | payroll-administrator | A1 | Reconciliation & variance sheet |
| 5 | Enter the verified changes into the payroll system to generate a **preview / draft register** (do not submit) and compare gross/net totals against the prior period | payroll-administrator | A0 | Draft payroll register & variance report |
| 6 | Review the change sheet, draft register, headcount reconciliation, all variances above threshold and **every bank change**. A changed account doesn't change the pay, so no variance shows it: compare the bank-change log with the changes that the payroll system lists, and phone the employee if anything is unclear; sign off in writing (must be a separate person from the preparer; `finance-manager` approves unless `business-context.md` assigns an independent alternate for this run, including when the run affects `finance-manager` or `finance-manager` is out) | finance-manager | A0 | Written payroll approval (**hard stop**) |
| 7 | Submit the approved payroll run in the payroll provider and authorize funding (`finance-manager`, or the independent alternate in `business-context.md` when the run affects `finance-manager` or `finance-manager` is out) | finance-manager | A0 | Payroll submitted (**money hard stop**) |
| 8 | Save the final register, signed approval and change log in restricted payroll storage, log any post-run corrections for [HR-KPI-014](../kpis.md#hr-kpi-014), and pass accounting totals to Finance | payroll-administrator | A0 | Payroll archive complete |

## Pre-submission check rules
Flag and resolve every item below before step 6 sign-off:
- **Ghost or Zombie check:** any `Former` employee from prior periods still showing pay > 0, or any `Active` salaried employee showing 0 pay without documented unpaid leave.
- **Unapproved change:** any base pay, bonus, commission or allowance lacking dated written approval from the authorized approver.
- **Proration check:** mid-period starters, mid-period leavers and mid-period salary changes prorated using the business's standard day-count rule (`HR-3`), plus any retroactive pay adjustments carried from prior cutoffs.
- **Exempt status & statutory deductions check:** verify salaried-exempt vs hourly-non-exempt classification before applying partial-day unpaid leave or overtime, and confirm court-ordered garnishments, tax levies and statutory pension deductions match official notices.
- **Variance flag:** total payroll gross changing by more than 5% vs prior run (explainable by named starters/bonuses/leavers), or any individual employee's gross pay changing by more than 10% without a logged change entry.
- **Bank-change fraud check:** any direct-deposit change requested via email, team chat or text message (**automatic hold** until verified through a channel already on file); flag an urgent request as likely fraud.

## Compliance basics
Wage-and-hour laws—such as the US Fair Labor Standards Act (FLSA) and state wage laws, or national working-time and minimum-wage laws elsewhere—govern overtime eligibility, timely payment of wages, and strict limits on deductions from employee pay, and require employers to retain payroll records for statutory periods (for example, at least three years under the FLSA and longer under many tax and local rules). In the US, exempt employees must generally be paid on a salary basis; docking pay for partial-day absences or work quality can break the exemption outside a short permitted-deduction list, so payroll or `legal-counsel` should confirm before applying partial-day deductions. Even when an employee misses a timesheet deadline, employers generally must pay hours known to have been worked on time and resolve timesheet compliance separately rather than withholding wages. Check local wage laws, tax rules and your payroll provider's cutoff schedule, and record them in `business-context.md` (section 9, `HR-3` and `HR-4`). This is general information, not legal advice.

## Decision rules
- **Separation of duties is mandatory:** `finance-manager` reviews, approves and submits unless `business-context.md` assigns an independent alternate for the run, including when the run affects `finance-manager`, `finance-manager` is out, or in a very small company where one person prepares payroll (in which case `owner-ceo` signs off in step 6).
- **Never apply bank-account changes from email or chat:** payroll-diversion phishing impersonating employees or executives is one of the most common HR frauds. Verify every bank or direct-deposit change through a channel already on file: the employee confirms in person or through the HR system's authenticated (MFA-protected) self-service, or you call the phone number on file from before the request. Never use a number, email or link from the request itself. Treat an urgent change request as likely fraud. The person who enters the change must not be the only person who approves the payroll run (step 6); in a business too small to separate them, `owner-ceo` reviews every bank-detail change and signs off the run. The agent never changes bank details (hard stop).
- **Late non-statutory changes roll to the next period** unless holding them would underpay wages owed by law (underpayments are fixed immediately or off-cycle).

## Quality checks
- [ ] Headcount reconciliation balances to zero unexplained differences.
- [ ] Every pay change cites a dated source approval.
- [ ] Zero unverified bank-detail changes were applied, and the approver checked every bank change against the log.
- [ ] Preparer and approver are two different humans, both recorded with timestamps.
- [ ] Post-run corrections (if any) are logged honestly against [HR-KPI-014](../kpis.md#hr-kpi-014).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Email/chat asks to urgently change an employee's or executive's bank account | Do not touch payroll details; report as suspected payroll fraud and confirm with the employee using the phone number on file from before the request (never one from the message) | head-of-people, finance-manager, head-of-it |
| Underpayment discovered after payroll closes | Calculate shortfall immediately and arrange prompt off-cycle payment with Finance | finance-manager, head-of-people |
| Overpayment discovered after payroll closes | Do not auto-deduct from next check before checking local wage-deduction consent laws | head-of-people, legal-counsel |
| Manager misses timesheet approval cutoff | Pay confirmed base/reported hours so lawful pay dates are met; escalate missed manager review | head-of-people |

## Records
Pay-period change sheet, source approvals, headcount reconciliation, variance report, written sign-off and final payroll register in restricted HR/Finance storage, retained for the longest applicable statutory payroll and tax retention period.

## Agent notes
[`prepare-payroll-changes`](../../../departments/hr/skills/prepare-payroll-changes/SKILL.md) compiles change inputs, checks for missing approvals, runs headcount reconciliation, calculates prorations for human verification and flags variances or suspicious bank-change requests (steps 1, 2 and 4, max autonomy **A1**). Keep full bank numbers and national IDs out of chat prompts. Entering changes into live payroll, signing off the register (step 6) and submitting payroll / moving money (step 7) are strictly human actions.
