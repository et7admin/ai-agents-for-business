---
id: FIN-SOP-007
title: Budget and monthly variance review
department: finance
version: 0.2.2
status: active
owner: finance-manager
raci:
  responsible: [finance-manager]
  accountable: owner-ceo
  consulted: [account-executive, head-of-operations, line-manager]
  informed: []
trigger: Annually (6–8 weeks before the new fiscal year) for budget creation, and monthly right after the month-end close is locked (FIN-SOP-006).
frequency: monthly variance review, quarterly reforecast, annual budget
inputs:
  - Locked monthly actuals (P&L, balance sheet, headcount and cash) from FIN-SOP-006
  - Approved annual budget and latest reforecast
  - Department operational drivers (sales pipeline, hiring dates, project plans)
outputs:
  - Approved annual budget locked as the year's baseline (annually)
  - Monthly actual-vs-budget variance report with root-cause explanations
  - Corrective action list with budget owners and dates
  - Updated rolling reforecast (quarterly or when triggered)
kpis: [FIN-KPI-011]
skills: [analyze-budget-variance]
related_sops: [FIN-SOP-006, FIN-SOP-008, MKT-SOP-001, HR-SOP-001]
max_autonomy: A1
review_cycle: quarterly
last_reviewed: 2026-12-26
---

# FIN-SOP-007 Budget and monthly variance review

## Purpose
Give the business a clear financial plan for the year and check every month where reality diverged from that plan, why, and what needs to change while there is still time to steer.

## Scope
**In:** building the annual revenue, gross-margin, operating-expense, headcount and capital budget; running the monthly budget-vs-actual (BvA) review; agreeing corrective actions with budget owners; and preparing quarterly or triggered reforecasts.
**Out:** seller-level sales quotas (Sales), individual employee pay decisions (HR / `owner-ceo`, a hard stop), and weekly liquidity management ([FIN-SOP-008](FIN-SOP-008-cash-flow-forecast.md)).

## Trigger
- **Monthly variance review:** within **3 working days** after [FIN-SOP-006](FIN-SOP-006-month-end-close.md) locks the prior month (typically Working Days 6–8).
- **Reforecast:** quarterly, or when a major assumption shifts.
- **Annual budget:** kicks off 6–8 weeks before fiscal year-end.

## Procedure

**Annual budget (once per year)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Draft the annual budget model from `owner-ceo` targets, Sales revenue capacity, HR hiring plan and department vendor/project plans, mapped to the exact GL chart of accounts | finance-manager | A1 | Draft annual budget |
| 2 | Challenge assumptions, stress-test a downside case against cash reserves ([FIN-SOP-008](FIN-SOP-008-cash-flow-forecast.md)), approve the final budget and lock it as the baseline | owner-ceo | A0 | Approved baseline budget |

**Monthly variance review (every month)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 3 | Load locked monthly and year-to-date actuals against the approved budget (and latest reforecast) by GL line and department | finance-manager | A0 | BvA table |
| 4 | Flag every line breaching the materiality threshold below, and pull the underlying ledger transactions that drove it | finance-manager | A0 | Material variance list |
| 5 | Classify each variance by root cause (**timing**, **volume**, **price/rate**, **unbudgeted one-off** or **coding error**) and send targeted questions to each affected line's budget owner in `business-context.md` (`line-manager`, `head-of-operations`, `account-executive` or `finance-manager`) | finance-manager | A1 | Owner variance queries |
| 6 | Explain operational drivers for each flagged line and propose a corrective action when a variance is permanent and adverse | line-manager | A0 | Owner explanations and actions |
| 7 | Compile the variance pack: executive summary, bridge from budgeted to actual profit, material variances with owner notes, and full-year outlook | finance-manager | A1 | Monthly variance report |
| 8 | Review the report in the monthly business review, agree spend or revenue trade-offs, and approve any quarterly reforecast | owner-ceo | A0 | Agreed actions; approved reforecast |

## Variance materiality threshold
Set exact thresholds in `business-context.md` (`FIN-4`). Starter rule — investigate any line where **both** apply:
- Variance exceeds **±10%** of the monthly budget for that line, **and**
- Variance exceeds a currency floor (for example, **$1,000** for a 10-person business or **$5,000** for a 40-person business), **or** any unbudgeted new recurring subscription/commitment regardless of size.

## Root-cause classification
Good variance notes never stop at "spent more on marketing". State which of these happened:
- **Timing:** planned spend or revenue arrived a month earlier or later; full-year total is unchanged.
- **Volume / activity:** more or fewer units sold, leads bought, hours worked or hires made than planned.
- **Price / rate:** unit cost, FX rate, supplier renewal price or average selling price differed from plan.
- **One-off / unbudgeted:** an unplanned event (equipment failure, legal fee, windfall deal) that won't repeat, or a new ongoing cost that changes the rest of the year.
- **Misclassification:** posted to the wrong GL code (fix via reclass journal in the next open period).

## Decision rules
- **Never overwrite the original annual budget.** Save reforecasts as separate versions (`Forecast Q1`, `Forecast Q2`) so the business can see both drift from the original plan and accuracy against the latest outlook.
- **Favorable expense variances get checked too:** underspend caused by delayed hiring, skipped maintenance or unbooked supplier bills (a missed accrual in [FIN-SOP-006](FIN-SOP-006-month-end-close.md)) is not free budget to spend elsewhere without `finance-manager` confirmation.
- **Unbudgeted recurring spend** above the threshold in `business-context.md` (`FIN-4`) needs an offsetting saving or explicit `owner-ceo` sign-off before commitment.

## Quality checks
- [ ] Budget and actuals use identical GL account groupings so variances aren't mapping artifacts.
- [ ] Every variance above threshold has a root-cause type, transaction evidence and owner comment.
- [ ] Timing variances are distinguished from permanent full-year run-rate changes.
- [ ] Original approved annual budget file remains untouched.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Revenue falls >15% below plan two months running, or cash buffer drops into Amber/Red | Trigger an immediate out-of-cycle reforecast and hiring/spend review | owner-ceo |
| Variance turns out to be a missing accrual or misposted entry after close | Log it. Below the materiality limit, correct it in the oldest month still open. If it is material, `finance-manager` must approve in writing before the locked month is reopened, per FIN-SOP-006 | finance-manager |
| Department owner repeatedly commits unbudgeted tools or contractors | Require pre-approval on all new POs for that cost center | finance-manager → owner-ceo |

## Records
Locked annual budget, quarterly reforecast versions, monthly BvA packs and action logs, stored alongside the monthly close folders.

## Agent notes
[`analyze-budget-variance`](../../../departments/finance/skills/analyze-budget-variance/SKILL.md) carries out steps 3–5 and drafts step 7 (and can help structure step 1 templates) at **A1**. It calculates dollar and percentage variances, drills into transaction exports, separates timing from run-rate impacts, drafts crisp questions for budget owners and writes the variance narrative. It never alters the locked budget, never approves spend or reforecasts, and never makes compensation or people recommendations (hard stop).
