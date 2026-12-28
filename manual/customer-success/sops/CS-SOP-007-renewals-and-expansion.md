---
id: CS-SOP-007
title: Renewals and expansion
department: customer-success
version: 0.2.1
status: active
owner: head-of-customer-success
raci:
  responsible: [customer-success-manager]
  accountable: head-of-customer-success
  consulted: [account-executive, sales-manager, finance-manager, legal-counsel, owner-ceo]
  informed: [head-of-operations]
trigger: An account reaches 90 days before contract end (starter timing for annual contracts), hits a usage/seat threshold, or asks to add products, seats or locations.
frequency: weekly renewal calendar review, per renewal or expansion event
inputs:
  - Contract end date, current pricing, notice window and auto-renewal terms
  - Health score, usage trend and documented customer outcomes (CS-SOP-006)
  - Renewal pricing policy, uplift rules and discount approval matrix (business-context.md, section 2 and CS-4)
outputs:
  - Weekly 90/60/30-day renewal forecast (Likely, At risk, Churning)
  - Value summary and within-policy renewal proposal or notice
  - Human approvals recorded for any pricing, discount or term exception
  - Qualified expansion handoff to Sales (or standard add-on order within policy)
  - Confirmed renewal details sent to Finance
kpis: [CS-KPI-012, CS-KPI-013]
skills: [prep-renewal]
related_sops: [CS-SOP-006, CS-SOP-008, SAL-SOP-004, SAL-SOP-006, FIN-SOP-001]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# CS-SOP-007 Renewals and expansion

## Purpose
Make renewals a natural continuation of documented value rather than a last-minute surprise, apply pricing policy cleanly, and spot genuine expansion needs early so customers grow without feeling pressured.

## Scope
**In:** managing the renewal calendar, running 90/60/30-day renewal steps, preparing within-policy renewal notices and proposals, routing exceptions for approval, processing standard within-policy add-ons (when owned by CS), and handing complex or cross-sell expansion opportunities to Sales.
**Out:** setting company pricing or uplift policy (`owner-ceo`), negotiating custom enterprise contracts or new-business deals ([SAL-SOP-004](../../sales/sops/SAL-SOP-004-proposal-and-quote.md)), drafting legal redlines (`legal-counsel`), and issuing invoices (Finance).

## Trigger
Weekly Wednesday review of accounts within **120 days** of term end (with active 90/60/30-day steps below; for monthly contracts, track cohort retention trends and trigger proactive review on high-value accounts or usage expansions), or an inbound expansion inquiry.

## Starter renewal timeline (annual contracts — adjust to contract notice windows)

| Milestone | Starter timing | Goal |
|---|---|---|
| **1. Readiness & risk review** | **~90 days out** | Audit health ([CS-SOP-006](CS-SOP-006-customer-health-and-check-ins.md)), contract notice dates, stakeholder map, current vs purchased usage, and categorize forecast (`Likely`, `At risk`, `Churning`) |
| **2. Value review & commercial alignment** | **~60 days out** (or earlier inside the CS-4 advance notice window) | Share value summary tied to the customer's success criteria, confirm next-term goals/seat needs, and send standard renewal proposal or required advance renewal notice before any non-renewal cutoff |
| **3. Paperwork & close** | **~30 days out** | Resolve open questions or approved exceptions, prepare final renewal order for human signature (if non-auto-renewing), and confirm billing schedule with Finance |

Always check contractual and statutory auto-renewal notice deadlines: contracts and some consumer auto-renewal laws (for example several US state automatic-renewal laws, and the UK subscription rules; check current commencement dates) require advance written reminder notices a set number of days or months before an automatic renewal locks in. This is general information, not legal advice; record your business's notice rules in `business-context.md` (CS-4 and section 9) and verify them with `legal-counsel`.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Review the rolling 120-day renewal calendar every week; verify contract end dates, notice deadlines, current ARR/MRR, health band and decision-maker | customer-success-manager | A0 | Updated renewal calendar |
| 2 | At ~90 days out, classify renewal risk (`Likely`, `At risk`, `Churning`): if **Amber/Red**, run recovery actions ([CS-SOP-006](CS-SOP-006-customer-health-and-check-ins.md)) before leading with a price increase | customer-success-manager | A1 | Risk assessment |
| 3 | Check expansion fit: over-limit usage, new teams/locations or adjacent problems; decide whether it is a standard policy add-on or a Sales expansion handoff | customer-success-manager | A1 | Expansion check |
| 4 | Build the **Value Summary** and **Renewal Proposal** from `business-context.md` pricing/uplift policy, flagging any discount, price-cap or payment-term exception | customer-success-manager | A1 | Draft value summary & price build |
| 5 | Route any out-of-policy ask that has a named approver in `business-context.md` or the matrix below before mentioning it to the customer; if policy prohibits the discount or concession and names no exception approver, mark it outside policy and decline it | customer-success-manager | A1 | Approval request |
| 6 | At ~60 days out (or earlier inside the `business-context.md` CS-4 advance notice window, before any non-renewal cutoff), send the value summary and approved renewal proposal/notice, and book a review call for managed accounts | customer-success-manager | A2 | Renewal proposal/notice sent |
| 7 | If a qualified expansion exceeds standard self-serve/CSM add-ons, brief and introduce `account-executive` to run [SAL-SOP-004](../../sales/sops/SAL-SOP-004-proposal-and-quote.md) | customer-success-manager | A2 | Warm expansion handoff to Sales |
| 8 | At ~30 days out, finalize paperwork for human signature (a hard stop), update CRM renewal dates, notify `finance-manager` of billing details, and trigger [SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md)/[CS-SOP-005](CS-SOP-005-new-customer-onboarding.md) if expansion adds new implementation work | customer-success-manager | A2 | Renewal closed; Finance notified |

## Renewal approval matrix
Use the approval roles and limits in `business-context.md` (section 2 and CS-4, aligned with [SAL-SOP-004](../../sales/sops/SAL-SOP-004-proposal-and-quote.md)) first. This starter matrix applies only where `business-context.md` agrees or is silent:

| Commercial ask | Human approver |
|---|---|
| Standard list renewal or standard policy uplift, standard terms | `customer-success-manager` |
| Waiving a standard uplift or discount within first tier (up to *X%*) | `head-of-customer-success` (or role set in `business-context.md`) |
| Multi-tier discount (above *X%* up to *Y%*) or custom expansion bundle | `sales-manager`, `head-of-sales` or `head-of-customer-success` per policy |
| Discount above *Y%*, multi-year price freeze or custom commercial model (for any multi-year rate request, clarify whether the rate is fixed in later years; confirm or route a price freeze to `owner-ceo`) | `owner-ceo` |
| Extended payment terms, billing split or credit offset | `finance-manager` |
| Any redline to liability, termination, SLA or data-processing terms | `legal-counsel` |

## Decision rules
- **Value before uplift:** never send a cold price-increase email to an Amber, Red or uncontacted account without first checking outcomes and unresolved tickets. Hold the uplift and any expansion pitch or scheduling during recovery; while a P1/P2 is open, keep customer outreach limited to the active issue and any required factual renewal reminder within the configured notice window.
- **Expansion boundary:** standard seat/volume top-ups at contracted rates stay with `customer-success-manager` (unless `business-context.md` CS-4 assigns all upsells to Sales). New business units, custom scoping or multi-product cross-sells go to `account-executive`—and never pitch expansion while a P1/P2 ticket is open.
- **Customer replies "we aren't renewing" or asks to downgrade below floor:** move immediately to [CS-SOP-008](CS-SOP-008-cancellations-refunds-and-churn-save.md).
- **No silent auto-renewal traps:** send reminder notices cleanly within the window promised in the contract and applicable law.

## Quality checks
- [ ] Every renewal within 90 days has a verified end date, notice deadline, health band and forecast category.
- [ ] Value summary cites real outcomes or usage from the account, never generic marketing claims.
- [ ] Renewal numbers match policy; any exception has a named human approval on file before reaching the customer.
- [ ] Finance received confirmed renewal terms, amount and PO/billing details upon close.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Major renewal enters the 60-day window in Red health | Weekly executive-sponsored save plan | head-of-customer-success, owner-ceo |
| Customer disputes auto-renewal after notice deadline passed | Check contract and notice log; review options with leadership/Finance before replying | head-of-customer-success, finance-manager, legal-counsel |
| Procurement sends custom renewal amendment | Do not edit legal text; route for review | legal-counsel |

## Records
Renewal calendar snapshots, value summaries, price builds, exception approvals, expansion handoffs and signed renewal paperwork in the CRM and document store.

## Agent notes
[`prep-renewal`](../../../departments/customer-success/skills/prep-renewal/SKILL.md) audits upcoming renewals and expansion fit (steps 1–3), builds the cited value summary and policy-checked renewal draft (step 4, A1), drafts exception approval requests (step 5, A1), and sends approved notices/proposals, warm Sales expansion briefs and close notifications only at A2 (steps 6–8, when `business-context.md` CS-A allows). Pricing outside policy, sending contracts for signature and signing are **human hard stops**.
