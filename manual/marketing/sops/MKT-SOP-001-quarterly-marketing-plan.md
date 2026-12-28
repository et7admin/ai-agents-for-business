---
id: MKT-SOP-001
title: Quarterly marketing plan and budget
department: marketing
version: 0.2.1
status: active
owner: head-of-marketing
raci:
  responsible: [head-of-marketing, demand-generation-manager]
  accountable: owner-ceo
  consulted: [marketing-operations, head-of-sales, finance-manager]
  informed: [content-marketer, creative-designer]
trigger: Three weeks before the start of each fiscal quarter, or when leadership revises the company revenue target by more than 15%.
frequency: quarterly
inputs:
  - Next quarter's revenue and new-pipeline target from leadership and sales (SAL-SOP-005)
  - Ideal customer profile, offers, positioning and budget/payback settings (business-context.md, sections 2–4 and MKT-1)
  - Trailing two quarters of channel performance and unit costs (MKT-SOP-008)
  - Recent win/loss themes and lead-quality feedback from sales (SAL-SOP-008, MKT-SOP-005)
  - Preliminary budget guidance and payback rules from finance
outputs:
  - Pipeline-backed MQL, Stage 1 opportunity and Stage 2+ pipeline goals for the quarter
  - Reviewed ICP and positioning notes (confirmed or updated)
  - Channel mix, campaign calendar and line-item budget allocation
  - Signed-off budget approval from owner-ceo
  - Quarterly measurement plan with KPI targets and stop/scale thresholds
kpis: [MKT-KPI-001, MKT-KPI-002, MKT-KPI-003, MKT-KPI-005, MKT-KPI-007]
skills: [plan-marketing-quarter]
related_sops: [MKT-SOP-002, MKT-SOP-005, MKT-SOP-008, SAL-SOP-005, SAL-SOP-008, FIN-SOP-007, OPS-SOP-001, OPS-SOP-002, IT-SOP-008]
max_autonomy: A1
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# MKT-SOP-001 Quarterly marketing plan and budget

## Purpose
Tie every marketing dollar and hour for the coming quarter to the sales pipeline target, verify that the ideal customer profile and positioning still match reality, and lock in a budget and measurement plan before the quarter starts. Planning backward from pipeline stops marketing from celebrating activity metrics while sales misses its number.

## Scope
**In:** quarterly funnel math, ICP and positioning check, channel selection, program and media budget proposal, campaign themes, and KPI targets for the quarter.
**Out:** company-wide financial budgeting and cash-flow planning (Finance), sales quota setting ([Sales](../../sales/)), signing vendor or agency contracts (a hard stop), and campaign-level execution details ([MKT-SOP-002](MKT-SOP-002-campaign-planning-and-launch.md)).

## Trigger
Start **three weeks before day one of the new quarter**, or within five business days if `owner-ceo` changes the quarterly revenue target by more than 15%.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Pull trailing two quarters of funnel conversion rates, unit costs and pipeline contribution by channel ([MKT-SOP-008](MKT-SOP-008-marketing-performance-reporting.md)) | marketing-operations | A0 | Historical baseline pack |
| 2 | Review win/loss themes ([SAL-SOP-008](../../sales/sops/SAL-SOP-008-win-loss-review.md)) and MQL rejection reasons with sales to check whether ICP criteria or positioning need adjustment | head-of-marketing | A0 | ICP and positioning check |
| 3 | Calculate the marketing-sourced pipeline, Stage 1 opportunity and MQL targets backward from the sales target using the funnel math below | demand-generation-manager | A1 | Funnel model |
| 4 | Agree the marketing-sourced pipeline share, MQL definition and speed-to-lead SLA with the head of sales | head-of-sales | A0 | Sales-marketing SLA note |
| 5 | Select the channel mix and 2–4 core campaign themes, reserving a small test share for unproven channels | demand-generation-manager | A1 | Channel mix and calendar |
| 6 | Build the line-item budget (paid media, content/creative, events, tools, freelancers) and verify payback limits with finance | head-of-marketing | A1 | Draft budget table |
| 7 | Write the measurement plan: headline KPIs, expected lag per channel, and explicit rules for pausing or scaling spend | marketing-operations | A1 | Measurement plan |
| 8 | Review and approve (or revise) the quarterly marketing plan and total budget envelope | owner-ceo | A0 | Approved plan and budget |
| 9 | Share the approved plan, calendar and targets with marketing, sales and finance before day one of the quarter | head-of-marketing | A1 | Published quarterly plan |

## Reverse funnel math
Work backward from the revenue marketing must help close, accounting for sales cycle lag ([SAL-KPI-006](../../sales/kpis.md#sal-kpi-006)):
1. **Marketing-sourced closed-won target** = total new-business target × agreed marketing-sourced share.
2. **Stage 2+ pipeline target** ([MKT-KPI-003](../kpis.md#mkt-kpi-003)) = closed-won target ÷ historical win rate ([SAL-KPI-004](../../sales/kpis.md#sal-kpi-004)).
3. **Stage 1 Qualified opportunities needed** = Stage 2+ pipeline target ÷ average deal size ([SAL-KPI-005](../../sales/kpis.md#sal-kpi-005)) ÷ Stage-1-to-Stage-2 progression rate (Stage 2+ entries ÷ Stage 1 created).
4. **MQL target** ([MKT-KPI-001](../kpis.md#mkt-kpi-001)) = Stage 1 opportunities needed ÷ MQL-to-Stage-1 conversion rate (using MQL-to-SAL acceptance rate, [MKT-KPI-002](../kpis.md#mkt-kpi-002), only when SAL and Stage 1 creation are defined as equivalent).

When sales cycles exceed 45 days, separate **pipeline created this quarter** (closes next quarter) from **air-cover and acceleration for open pipeline** closing this quarter.

## Decision rules
- If the business has fewer than 30 closed deals of history, mark conversion rates as **assumptions to calibrate** and review them at week 6 of the quarter—never invent industry benchmarks to justify spend.
- Keep unproven experiments to a bounded share of program budget (for example 10–20%, set in `business-context.md`, MKT-1) until a channel proves it can produce Stage 1 opportunities.
- No paid media spend begins until `owner-ceo` approves the budget in writing (step 8), and any contract is signed by an authorized person (never by an agent). Any new agency, subcontractor or paid/free software or AI tool must clear security, privacy and AI review under [IT-SOP-008](../../it/sops/IT-SOP-008-new-software-and-vendor-review.md) whenever software or company/customer data is involved and purchase request and spend approval under [OPS-SOP-001](../../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md) (when paid) before signup, purchase or data upload (following any order set in `business-context.md`), followed by supplier onboarding and pre-renewal review under [OPS-SOP-002](../../operations/sops/OPS-SOP-002-supplier-onboarding-and-review.md) and bill matching and payment under [FIN-SOP-003](../../finance/sops/FIN-SOP-003-supplier-bills-and-payment-runs.md) (with [IT-SOP-008](../../it/sops/IT-SOP-008-new-software-and-vendor-review.md) data tiers governing security review and [OPS-SOP-001](../../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md) spend tiers governing commercial approval).
- Shifting spend *between* approved channels during the quarter is allowed within the delegated limit in `business-context.md` (MKT-1); increasing the total quarterly spend ceiling always goes back to `owner-ceo`.

## Quality checks
- [ ] Funnel math uses actual historical conversion rates (or clearly labeled starter assumptions where history is missing), and the arithmetic checks out.
- [ ] Sales cycle lag is accounted for so this quarter's revenue isn't assumed to come from leads generated in week 11.
- [ ] `head-of-sales` explicitly agreed to the MQL definition, pipeline share and follow-up SLA.
- [ ] Every budget line names an owner, a channel, an expected output and a stop/scale rule.
- [ ] `owner-ceo` approved the final budget before the quarter started.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Required pipeline math exceeds what the proposed budget can realistically fund at historical unit costs | Present the gap plainly with options: lower target, raise budget, or improve a specific conversion step | owner-ceo, head-of-sales |
| Marketing and sales disagree on the MQL threshold or pipeline credit | Bring 90 days of lead-disposition evidence and resolve before locking targets | owner-ceo |
| Mid-quarter cash freeze or budget cut | Pause uncommitted variable spend first, protect top-converting channels, and revise pipeline targets in writing | finance-manager, owner-ceo |

## Records
Approved quarterly plan, funnel math spreadsheet or table, line-item budget with `owner-ceo` sign-off date, and the sales-marketing SLA note, stored in the shared document repository for at least two years.

## Agent notes
[`plan-marketing-quarter`](../../../departments/marketing/skills/plan-marketing-quarter/SKILL.md) carries out steps 1–3 and drafts steps 5–7 and 9 at **A1**. It never invents benchmark conversion rates or unit costs, never approves budgets (step 8 is `owner-ceo` at A0), and never commits vendor or ad spend.
