---
id: FIN-SOP-008
title: Cash flow forecast
department: finance
version: 0.3.0
status: active
owner: finance-manager
raci:
  responsible: [finance-manager]
  accountable: owner-ceo
  consulted: [bookkeeper, accounts-receivable-specialist, accounts-payable-specialist, account-executive, head-of-operations]
  informed: []
trigger: Weekly (same day every week, after Monday bank matching and AR aging) or before committing to a major hire, capital purchase or contract.
frequency: weekly
inputs:
  - Reconciled unrestricted opening cash balances across all bank accounts (FIN-SOP-005)
  - Aged AR with realistic expected payment dates (FIN-SOP-002) and sales commit forecast (SAL-SOP-005)
  - Approved and upcoming supplier bills (FIN-SOP-003), payroll schedule, debt/lease dates and tax payment calendar (FIN-SOP-009)
  - Prior 1-week and 4-week 13-week cash forecast snapshots and minimum cash reserve policy (business-context.restricted.md under FIN-R)
outputs:
  - Updated rolling 13-week cash flow forecast (weekly inflows, outflows, ending cash and days cash on hand)
  - Forecast-vs-actual cash variance check (prior week and 4-week FIN-KPI-012 accuracy)
  - Cash status alert (Green / Amber / Red) and recommended human actions
kpis: [FIN-KPI-012, FIN-KPI-013, FIN-KPI-003]
skills: [forecast-cash-flow]
related_sops: [FIN-SOP-002, FIN-SOP-003, FIN-SOP-005, FIN-SOP-009, SAL-SOP-005, HR-SOP-009]
max_autonomy: A1
review_cycle: quarterly
last_reviewed: 2026-12-26
---

# FIN-SOP-008 Cash flow forecast

## Purpose
See every week where actual bank cash will sit over the next 90 days so the business never gets surprised by a payroll week, a quarterly tax bill or a slow-paying customer. Profitable businesses still fail if cash inflows arrive two weeks after payroll and supplier runs leave.

## Scope
**In:** rolling 13-week direct cash forecasting (actual cash receipts and cash disbursements by week), minimum-reserve alerts, scenario checks for major spend decisions and tracking forecast accuracy.
**Out:** multi-year P&L budgeting ([FIN-SOP-007](FIN-SOP-007-budget-and-variance-review.md)) and executing bank transfers, investments or credit-line draws (human-only hard stops).

## Trigger
Run every week after Monday's bank reconciliation ([FIN-SOP-005](FIN-SOP-005-bank-and-card-reconciliation.md)) and AR aging review ([FIN-SOP-002](FIN-SOP-002-collections-and-overdue-accounts.md)), and run an ad-hoc scenario before signing off major unbudgeted commitments.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Compare last week's forecast for Week 1 against actual bank inflows and outflows, and compare actual ending cash against the ending cash projected 4 weeks earlier ([FIN-KPI-012](../kpis.md#fin-kpi-012)); note whether misses came from slipped collections, unscheduled outflows or timing | finance-manager | A0 | Variance note & FIN-KPI-012 |
| 2 | Set Week 1 opening cash from reconciled **unrestricted** bank balances (list restricted deposits, separate ring-fenced tax-trust accounts and undrawn credit lines separately; keep collected indirect tax held inside operating accounts in opening cash when its remittance is modeled in step 4 outflows) | finance-manager | A0 | Verified opening cash |
| 3 | Project weekly **cash inflows** for Weeks 1–13: open AR mapped by realistic customer payment behavior ([FIN-SOP-002](FIN-SOP-002-collections-and-overdue-accounts.md)), contracted recurring collections, and a conservative collection-lagged view of Commit sales ([SAL-SOP-005](../../sales/sops/SAL-SOP-005-pipeline-review-and-forecast.md)) | finance-manager | A1 | 13-week receipts schedule |
| 4 | Project weekly **cash outflows** for Weeks 1–13: payroll and payroll taxes (exact pay dates), tax filings due ([FIN-SOP-009](FIN-SOP-009-tax-and-compliance-calendar.md)), rent/leases/debt service, scheduled AP runs ([FIN-SOP-003](FIN-SOP-003-supplier-bills-and-payment-runs.md)) and recurring card/direct-debit spend | finance-manager | A1 | 13-week disbursements schedule |
| 5 | Compute weekly net cash flow, ending cash balance, lowest intra-period trough week and [FIN-KPI-013](../kpis.md#fin-kpi-013) Days cash on hand; assign the cash alert tier below | finance-manager | A1 | Rolling 13-week model & alert status |
| 6 | Save a date-stamped snapshot of the 13-week forecast so 4-week accuracy ([FIN-KPI-012](../kpis.md#fin-kpi-012)) can be measured | finance-manager | A1 | Archived snapshot |
| 7 | Prepare the weekly cash summary for `owner-ceo` highlighting the 13-week low point, key assumptions and any Amber/Red actions needed | finance-manager | A1 | Weekly cash note |
| 8 | When any week enters **Amber** or **Red**, review levers and approve specific cash actions | owner-ceo | A0 | Approved cash action plan |

## Cash forecasting rules
- **Model cash dates, not invoice dates.** A Net 30 invoice issued in Week 2 to a customer who historically pays 10 days late lands in Week 8, not Week 6. If a date falls on a weekend or holiday, put a receipt on the next business day and a payment on the business day before. Disputed invoices ([FIN-SOP-002](FIN-SOP-002-collections-and-overdue-accounts.md)) are excluded from near-term inflows until resolved.
- **Unclosed sales deals:** never put early-stage pipeline into Weeks 1–8 cash. Include only **Commit** deals from [SAL-SOP-005](../../sales/sops/SAL-SOP-005-pipeline-review-and-forecast.md) with realistic signature + billing + payment-term lag, or show them on a separate upside line.
- **Lumpy obligations first:** anchor payroll dates, quarterly/annual tax payments, insurance renewals and annual software renewals before discretionary AP.

## Cash alert tiers
Define your minimum cash reserve floor in `business-context.restricted.md` (`FIN-R`) (for example, 60 days of operating outflows or 2× monthly payroll + fixed overhead):

| Tier | Trigger (starter thresholds — calibrate in `FIN-R`) | Required response |
|---|---|---|
| **Green** | Ending cash stays more than **20% above** the minimum reserve floor in all 13 weeks | Normal payment runs ([FIN-SOP-003](FIN-SOP-003-supplier-bills-and-payment-runs.md)) and planned hiring/spend |
| **Amber** | Projected cash dips within **0–20% above** (or touches) the reserve floor in Weeks 1–13, or breaches below the reserve floor in Weeks 9–13 | Accelerate top overdue collections; review discretionary spend, new hires and payment-run timing with `owner-ceo` |
| **Red** | Projected cash breaches below the reserve floor in Weeks 1–8, or risks missing payroll or statutory tax obligations in any week | Same-day `owner-ceo` meeting; freeze non-essential commitments; build a daily/weekly cash bridge; evaluate financing or commercial options |

## Decision rules
- **Payroll and statutory taxes are ring-fenced:** never bridge a cash gap by skipping payroll or spending collected sales-tax/VAT/payroll-tax trust funds.
- **Concentration risk:** if a single customer invoice represents more than 20% of a month's inflows, confirm its payment status directly before counting on it to fund a major outflow.

## Quality checks
- [ ] Opening cash ties to reconciled bank balances (excluding restricted cash).
- [ ] Prior week's forecast-to-actual variance was reviewed and used to refine timing assumptions.
- [ ] Payroll, indirect taxes and debt payments are placed in their exact calendar weeks.
- [ ] Date-stamped snapshot was archived.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| A large expected customer receipt slips past its promised week | Re-run the 13-week trough check the same day; escalate if tier shifts to Amber/Red | finance-manager → owner-ceo |
| Sales or Operations proposes a large upfront vendor prepay or extended customer terms | Run a 13-week impact check before `finance-manager` or `owner-ceo` approves | owner-ceo |
| Foreign-currency cash sits in one currency while obligations fall due in another | Flag currency mismatch early so a human can plan FX conversion | finance-manager |

## Records
Weekly date-stamped 13-week forecast snapshots, variance checks and Amber/Red action plans, retained for at least 12 months.

## Agent notes
[`forecast-cash-flow`](../../../departments/finance/skills/forecast-cash-flow/SKILL.md) carries out steps 1–7 at **A1**: it checks last week's variance, builds the 13-week table from AR/AP/payroll/tax/pipeline inputs, shows every timing assumption explicitly, calculates [FIN-KPI-012](../kpis.md#fin-kpi-012) and [FIN-KPI-013](../kpis.md#fin-kpi-013), flags Green/Amber/Red weeks, and drafts the summary for leadership. It never moves funds, draws credit lines, holds supplier payments on its own, or gives investment advice.
