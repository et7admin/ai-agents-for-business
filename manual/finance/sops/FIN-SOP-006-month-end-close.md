---
id: FIN-SOP-006
title: Month-end close
department: finance
version: 0.2.2
status: active
owner: finance-manager
raci:
  responsible: [bookkeeper]
  accountable: finance-manager
  consulted: [accounts-receivable-specialist, accounts-payable-specialist, external-accountant]
  informed: [owner-ceo]
trigger: The last business day of every calendar month.
frequency: monthly
inputs:
  - Reconciled bank, card and clearing accounts (FIN-SOP-005)
  - Cutoff confirmations for AR invoices/credits (FIN-SOP-001), AP bills (FIN-SOP-003) and expenses (FIN-SOP-004)
  - Approved payroll summary from HR, fixed-asset register, deferred/accrued schedules, and (if the business holds stock) inventory sub-ledger and approved cycle-count write-offs (OPS-SOP-006)
outputs:
  - Completed month-end close checklist and workpaper folder
  - Posted accruals, prepayments, deferred revenue, payroll and depreciation journals
  - Reviewed profit & loss (P&L), balance sheet and cash flow statement
  - Locked accounting period and monthly management pack for leadership
kpis: [FIN-KPI-010, FIN-KPI-009]
skills: [run-month-end-close]
related_sops: [FIN-SOP-001, FIN-SOP-003, FIN-SOP-004, FIN-SOP-005, FIN-SOP-007, HR-SOP-009, OPS-SOP-006]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-26
---

# FIN-SOP-006 Month-end close

## Purpose
Produce complete, accurate monthly financial statements fast enough for leadership to act on them, and lock the period so historical numbers stop moving. Without a disciplined close, revenue and costs drift into the wrong months and margin trends can't be trusted.

## Scope
**In:** monthly sub-ledger cutoffs, reconciliations, accrual and prepayment schedules, payroll and depreciation journals, balance-sheet tie-outs, analytical flux review, locking the books and issuing the management pack.
**Out:** statutory year-end audit and corporate tax returns (prepared with `external-accountant` under [FIN-SOP-009](FIN-SOP-009-tax-and-compliance-calendar.md)) and department variance follow-up ([FIN-SOP-007](FIN-SOP-007-budget-and-variance-review.md)).

## Trigger
Starts on the final business day of the month. Starter target: sign off and lock within **5 working days** after month-end ([FIN-KPI-010](../kpis.md#fin-kpi-010)); calibrate up or down for inventory or multi-entity books.

## Procedure

**Starter 5-day close calendar**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | **Day 1 — Cutoff:** confirm all customer invoices and credit notes for the month are issued ([FIN-SOP-001](FIN-SOP-001-customer-invoicing.md)) and all received supplier bills and card expenses are captured ([FIN-SOP-003](FIN-SOP-003-supplier-bills-and-payment-runs.md), [004](FIN-SOP-004-expense-claims.md)) | bookkeeper | A0 | Sub-ledger cutoff check |
| 2 | **Day 2 — Cash & clearing:** complete all bank, card and processor reconciliations ([FIN-SOP-005](FIN-SOP-005-bank-and-card-reconciliation.md)) with zero unexplained suspense items ready for `finance-manager` sign-off | bookkeeper | A1 | Reconciled cash accounts |
| 3 | **Day 2 — Payroll & tax control:** prepare the payroll journal from HR's approved summary (gross pay, employer taxes, pension/benefits, net pay clearing) and tie net pay to bank outflows | bookkeeper | A1 | Draft payroll journal |
| 4 | **Day 3 — Accruals, prepayments, revenue & stock:** update schedules and draft journals for unbilled supplier costs (accruals), multi-month upfront bills (prepayments), deferred/accrued revenue, doubtful-accounts allowance, fixed-asset depreciation, and (if the business holds stock) Cost of Goods Sold (COGS) and approved inventory write-offs from [OPS-SOP-006](../../operations/sops/OPS-SOP-006-inventory-and-reordering.md) | bookkeeper | A1 | Close schedules and draft journals |
| 5 | **Day 3 — Post approved entries:** `finance-manager` approves the draft journals and estimates, then the bookkeeper posts the approved ones into the ledger | bookkeeper | A2 | Journals posted |
| 6 | **Day 4 — Balance-sheet tie-out:** verify aged AR, aged AP, tax control, payroll clearing, prepaid, accrual, deferred-revenue and (if holding stock) inventory sub-schedules equal the general ledger balances | bookkeeper | A0 | Balance-sheet tie-out pack |
| 7 | **Day 4 — Analytical review:** compare P&L, balance sheet and cash flow statement line by line against prior month and expectations (confirming cash flow statement ending cash ties to reconciled bank balances); investigate anomalies, misclassifications or negative balances | finance-manager | A0 | Flux-review notes |
| 8 | **Day 5 — Sign-off & lock:** review the complete close checklist, workpapers, and the audit log of credit notes, voided invoices and manual journals, sign off the close and **lock the period** in the accounting system | finance-manager | A0 | Period locked |
| 9 | **Day 5 — Management pack:** compile P&L, balance sheet, cash flow statement, headline KPIs and commentary for `owner-ceo`, and hand actuals to [FIN-SOP-007](FIN-SOP-007-budget-and-variance-review.md) | finance-manager | A1 | Management pack |

## Close checklist essentials
Every balance-sheet account needs a clear owner and a supporting schedule that proves what makes up its ending balance:
- **Cash, cards & processors:** signed reconciliations from [FIN-SOP-005](FIN-SOP-005-bank-and-card-reconciliation.md).
- **Accounts receivable & allowance:** aged AR matches GL; 90+ day balances reviewed and doubtful-accounts allowance updated where needed.
- **Inventory & COGS (if the business holds stock):** stock sub-ledger ties to the inventory GL account, COGS reflects period shipments/usage, and human-approved cycle-count adjustments or shrinkage/obsolescence write-offs from [OPS-SOP-006](../../operations/sops/OPS-SOP-006-inventory-and-reordering.md) are posted.
- **Prepayments:** schedule of vendor, period covered, monthly amortization and remaining balance.
- **Fixed assets:** additions above the business's capitalization threshold (set with `external-accountant` in `business-context.md`, `FIN-4`) supported by invoices; monthly depreciation run.
- **Accounts payable & accrued expenses:** aged AP matches GL; recurring costs or delivered work without a bill yet are accrued on a reversing entry.
- **Deferred revenue:** upfront annual/quarterly invoices amortized over the service period.
- **Payroll & sales-tax/VAT control:** match payroll reports and indirect-tax returns.

*(Cash-basis micro-businesses may mark accruals, prepayments and deferred revenue "not applicable" in `business-context.md` under `FIN-1` after confirming basis with their `external-accountant`.)*

## Decision rules
- **Materiality floor for accruals:** set a sensible de-minimis floor in `business-context.md` (`FIN-4`) (for example, don't spend 20 minutes accruing a $40 utility overlap).
- **Accruals reverse on Day 1 of the new month** so when the real supplier bill arrives it doesn't double-count the expense.
- **Never unlock a closed period lightly:** errors discovered after lock that are below materiality adjust in the oldest month still open; material prior-period errors require written `finance-manager` (and, past year-end, `external-accountant`) approval before reopening.
- **Never delete or void historical entries:** preserve historical entries and trace the error to its source. For a duplicate customer invoice, draft a billing-error credit note for approval and application to the duplicate. For a duplicate journal, draft a documented reversal of that journal. Verify that the customer's open items and the receivables control account agree after correction.

## Quality checks
- [ ] Trial balance is in balance and suspense/clearing accounts are zero or fully explained.
- [ ] Every balance-sheet control account ties to its sub-ledger or roll-forward schedule.
- [ ] Unusual month-over-month swings have a verified explanation before the pack goes out.
- [ ] Accounting system lock date was advanced to the closed month-end immediately on sign-off.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Major supplier bill or payroll report hasn't arrived by Day 3 | Post a documented estimate accrual from the PO/prior run so close stays on schedule | finance-manager |
| Complex contract raises revenue-recognition or capitalization doubt | Draft treatment options; confirm accounting policy before locking | external-accountant |
| Sub-ledger doesn't match GL control account | Do not plug the difference; find the direct-to-control manual journal that caused it | finance-manager |

## Records
Signed close checklist, trial balance, financial statements, journal backup schedules and management pack, stored in a dated `YYYY-MM` close folder.

## Agent notes
[`run-month-end-close`](../../../departments/finance/skills/run-month-end-close/SKILL.md) tracks the checklist, checks cutoffs and sub-ledger tie-outs (steps 1 and 6), drafts payroll/accrual/prepayment/allowance/COGS journals (steps 3–4), flags P&L, balance-sheet and cash-flow anomalies for step 7, and drafts the management pack (step 9). Posting approved journals (step 5) is **A2** only when `business-context.md` (`FIN-A`) explicitly allows ledger posting above A1 and a human approves each journal. Close sign-off and locking the period (step 8) stay **A0** human actions.
