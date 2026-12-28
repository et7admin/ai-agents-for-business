---
id: MKT-SOP-008
title: Marketing performance reporting
department: marketing
version: 0.2.1
status: active
owner: head-of-marketing
raci:
  responsible: [marketing-operations]
  accountable: head-of-marketing
  consulted: [demand-generation-manager, content-marketer, head-of-sales, finance-manager]
  informed: [owner-ceo]
trigger: Every Monday for the weekly funnel and spend pulse, and the first five business days of each month for the monthly marketing review.
frequency: weekly pulse, monthly review
inputs:
  - CRM leads, MQLs, Stage 1 and Stage 2+ opportunities and closed-won deals with source fields
  - Actual and committed spend by channel from ad platforms and finance
  - Email, website and organic search metrics (MKT-SOP-004, MKT-SOP-006)
  - Approved targets, budget and reallocation limits from the quarterly plan (MKT-SOP-001; business-context.md, MKT-1)
outputs:
  - Weekly funnel, SLA and spend-pacing pulse
  - Reconciled monthly performance report with unit economics and attribution caveats
  - Channel keep / fix / pause / reallocate recommendations with owners and dates
  - Approved budget-shift log (or escalation to owner-ceo if outside delegated limits)
kpis: [MKT-KPI-001, MKT-KPI-002, MKT-KPI-003, MKT-KPI-004, MKT-KPI-005, MKT-KPI-006, MKT-KPI-007, MKT-KPI-009, MKT-KPI-010, MKT-KPI-011, MKT-KPI-012]
skills: [report-marketing-performance]
related_sops: [MKT-SOP-001, MKT-SOP-002, MKT-SOP-005, SAL-SOP-005, SAL-SOP-008, FIN-SOP-007]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# MKT-SOP-008 Marketing performance reporting

## Purpose
Give marketing, sales and leadership one honest set of numbers every week and month—tied to CRM pipeline and reconciled spend rather than ad-platform vanity claims—so budget shifts toward what creates real customers.

## Scope
**In:** weekly channel and funnel pacing, monthly KPI calculation ([kpis.md](../kpis.md)), spend reconciliation with finance, attribution reporting with explicit caveats, and channel/budget reallocation decisions.
**Out:** sales revenue forecasting ([SAL-SOP-005](../../sales/sops/SAL-SOP-005-pipeline-review-and-forecast.md)) and formal GAAP financial statements (Finance).

## Trigger
**Weekly pulse:** Monday morning before the sales pipeline prep.
**Monthly review:** business days 1–5 of each month, once the prior month's spend and CRM opportunity stages are updated.

## Procedure

**Weekly pulse (15–30 minutes)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Pull week-over-week and month-to-date MQLs, MQL routing speed, unworked MQLs, Stage 1 opportunities and ad spend pacing against plan | marketing-operations | A0 | Weekly pulse table |
| 2 | Flag anomalies: spend pacing >10% off plan, conversion drops, broken tracking, bounce/complaint spikes or SLA misses | demand-generation-manager | A1 | Weekly flags and fixes |

**Monthly review**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 3 | Reconcile marketing spend by channel with `finance-manager` (ad invoices, tools, freelancers, events) and reconcile opportunity stages with CRM hygiene ([SAL-SOP-007](../../sales/sops/SAL-SOP-007-crm-data-hygiene.md)) | finance-manager | A0 | Reconciled spend and CRM base |
| 4 | Calculate this SOP's KPI set from [kpis.md](../kpis.md) using the exact formulas, both overall and by channel, including cost per MQL (spend ÷ MQLs) and rolling 90-day cost per opportunity ([MKT-KPI-005](../kpis.md#mkt-kpi-005)) | marketing-operations | A0 | KPI table with arithmetic |
| 5 | Compare three attribution views side by side (below) and note sample sizes, lag and unattributed share | marketing-operations | A1 | Attribution summary with caveats |
| 6 | Propose specific actions: what to scale, fix or pause, and any budget reallocation within the quarterly ceiling | demand-generation-manager | A1 | Action and reallocation proposal |
| 7 | Decide channel actions and approve budget shifts within delegated limits in `business-context.md` (MKT-1), escalating any total-budget increase to `owner-ceo` per [MKT-SOP-001](MKT-SOP-001-quarterly-marketing-plan.md) | head-of-marketing | A0 | Approved decisions |
| 8 | Send the approved one-page monthly summary to `owner-ceo`, `head-of-sales` and `finance-manager` at the configured autonomy level (A2 max); `demand-generation-manager` manually applies approved ad-budget changes in the ad platforms as a separate human-only (A0) action | head-of-marketing | A2 | Summary sent; human updates spend |

## Attribution rules and caveats
No single attribution model tells the whole truth in a small or mid-sized business. Report these views side by side and never sum them together:
1. **CRM primary source (first-touch / lead creation):** shows what *introduced* or captured the contact; under-credits podcasts, word of mouth, social posts and events that people don't click directly.
2. **Latest-touch conversion source:** shows what *triggered the hand-raise* (often branded search or direct traffic—never mistake branded search harvesting existing demand for creating new demand).
3. **Self-reported "How did you hear about us?"** (free-text field on high-intent forms): surfaces dark social, referrals, communities and content that cookies miss; biased toward memorable channels.

**Mandatory caveats in every report:**
- **CRM beats ad platforms:** ad platforms over-claim conversions when two networks touch the same buyer. Only opportunities and revenue recorded in the CRM count toward [MKT-KPI-003](../kpis.md#mkt-kpi-003) and [MKT-KPI-005](../kpis.md#mkt-kpi-005).
- **Respect sales-cycle lag:** a channel launched three weeks ago cannot be judged on closed-won revenue when your median sales cycle is 60 days; judge early cohorts on MQL acceptance ([MKT-KPI-002](../kpis.md#mkt-kpi-002)) and Stage 1 creation first.
- **Small-sample rule:** if a channel has fewer than 5 opportunities or 30 MQLs, report the raw counts alongside any percentage ("2 of 4 = 50%, small sample") and don't make sweeping budget cuts on noise alone.

## Decision rules
- Use the **exact KPI formulas** in [kpis.md](../kpis.md) every month. Changing a formula mid-quarter requires restating prior months so trends stay honest.
- If unattributed ("unknown / direct") share of new MQLs rises noticeably, audit UTM discipline ([MKT-SOP-002](MKT-SOP-002-campaign-planning-and-launch.md)) and form capture ([MKT-SOP-005](MKT-SOP-005-lead-management-and-handoff.md)) before blaming channels.
- Every budget shift names the source channel, destination channel, amount, hypothesis (showing net impact after deducting expected loss from the source channel) and review date. Humans execute ad-budget changes in the ad platforms (hard stop on moving/spending money).

## Quality checks
- [ ] Spend matches finance's numbers (or lists committed vs invoiced timing differences explicitly).
- [ ] Pipeline numbers count CRM records only—never ad-platform "conversion value" estimates.
- [ ] Sample sizes (`n`) and sales-cycle lag caveats appear next to channel conversion and ROI figures.
- [ ] Every recommended change has an owner, a dollar or effort impact, and a review date.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Marketing-sourced pipeline falls >20% behind quarterly pace at mid-quarter | Present a root-cause breakdown (traffic vs conversion vs MQL acceptance) and a recovery plan with `head-of-sales` | owner-ceo, head-of-sales |
| Ad platform conversions and CRM leads diverge sharply | Audit tracking tags, bot/spam traffic and form sync before approving more spend | marketing-operations |
| Proposed reallocation exceeds `head-of-marketing` authority or raises total quarterly spend | Submit written business case for sign-off before committing funds | owner-ceo, finance-manager |

## Records
Weekly pulse snapshots, reconciled monthly report packets, KPI history table and budget-reallocation log, kept for at least two years to support seasonal and quarterly planning.

## Agent notes
[`report-marketing-performance`](../../../departments/marketing/skills/report-marketing-performance/SKILL.md) compiles data and runs the exact KPI math at **A0** (steps 1, 3 and 4), compares attribution views with sample-size and lag caveats and drafts weekly pulses, monthly reports and budget-shift proposals at **A1** (steps 2, 5 and 6), and sends an approved summary via chat or email at **A2** at most (`business-context.md`, MKT-A; step 8). The skill never edits CRM deal amounts, never invents industry benchmarks, and never changes ad budgets.
