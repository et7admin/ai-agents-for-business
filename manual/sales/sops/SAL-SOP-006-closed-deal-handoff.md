---
id: SAL-SOP-006
title: Closed-won handoff to delivery
department: sales
version: 0.2.0
status: active
owner: sales-manager
raci:
  responsible: [account-executive]
  accountable: sales-manager
  consulted: [onboarding-specialist, customer-success-manager, project-manager, solutions-engineer]
  informed: [finance-manager, head-of-operations]
trigger: A signed contract, order form or purchase order is received.
frequency: per closed-won deal
inputs:
  - Signed paperwork
  - Final approved proposal and negotiation log (SAL-SOP-004)
  - Discovery summaries and scorecard (SAL-SOP-003)
  - Stakeholder contacts and internal role holders (business-context.md, section 6)
outputs:
  - Opportunity marked closed won with final values
  - Handoff package delivered to and confirmed by Customer Success (and Operations when delivery work is involved)
  - Billing details sent to finance
  - Customer welcomed and introduced to their Customer Success kickoff contact
kpis: [SAL-KPI-014, SAL-KPI-005]
skills: [handoff-closed-deal]
related_sops: [SAL-SOP-004, SAL-SOP-008, CS-SOP-005, OPS-SOP-003, FIN-SOP-001]
max_autonomy: A3
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# SAL-SOP-006 Closed-won handoff to delivery

## Purpose
Make sure the people who deliver know exactly what was sold, why the customer bought, and what was promised, so the customer never has to repeat themselves and nothing promised gets lost. A bad handoff is the most common cause of early churn.

## Scope
**In:** every closed-won deal, new or expansion.
**Out:** post-sale kickoff, onboarding and delivery planning: Customer Success ([CS-SOP-005](../../customer-success/sops/CS-SOP-005-new-customer-onboarding.md)) runs the single customer-facing kickoff while Operations ([OPS-SOP-003](../../operations/sops/OPS-SOP-003-project-intake-and-kickoff.md)) runs internal delivery planning only (or runs the CS-SOP-005 kickoff steps if the business has no Customer Success function); invoicing ([FIN-SOP-001](../../finance/sops/FIN-SOP-001-customer-invoicing.md)).

## Trigger
Signed paperwork is received. Complete the handoff within **one business day** ([SAL-KPI-014](../kpis.md#sal-kpi-014)).

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Check the signed paperwork matches the approved proposal: price, scope, terms, dates, signatory | account-executive | A0 | Match confirmed or mismatch flagged |
| 2 | Mark the opportunity closed won with the final amount, term, start date and products | account-executive | A2 | CRM updated |
| 3 | Build the handoff package using the checklist below | account-executive | A1 | Handoff package |
| 4 | Send billing details and the signed contract to finance: legal entity, billing address and contact, currency, line items and discounts, billing schedule, payment terms, tax and PO details | account-executive | A2 | Billing request sent |
| 5 | Send the handoff package to Customer Success (`onboarding-specialist` or `customer-success-manager`) and, when project or delivery work is involved, Operations (`project-manager`), and hold a 30-minute internal handoff meeting | account-executive | A0 | Handoff delivered; questions answered |
| 6 | Customer Success (`onboarding-specialist` or `customer-success-manager`; and Operations when delivery work is involved) confirms it has everything it needs before customer kickoff outreach | customer-success-manager | A0 | Confirmation recorded |
| 7 | After confirmation, introduce the customer by email to the Customer Success lead running their kickoff, restating their goals | account-executive | A2 | Introduction sent |
| 8 | Thank the customer and explain what happens next (one kickoff invitation from Customer Success) and when | account-executive | A2 | Welcome sent |
| 9 | Record the handoff completion date | account-executive | A3 | Completion logged |

## Handoff package checklist
- [ ] **Why they bought:** the problem, its impact and the goals, in the customer's words
- [ ] **Success and acceptance criteria:** how the customer will judge success and sign off deliverables, with any numbers agreed
- [ ] **What was sold:** products and services, quantities, scope, exclusions
- [ ] **What was promised:** every commitment, including verbal ones and anything special agreed in negotiation
- [ ] **Stakeholders:** economic buyer, champion, day-to-day contact, technical contacts, with roles and how each likes to communicate
- [ ] **Timeline:** start date, milestones, deadlines that matter to the customer and why
- [ ] **Commercial terms:** contract value, term, renewal date, payment terms, special conditions
- [ ] **Risks and sensitivities:** concerns raised during the sale, internal politics, past bad experiences, competitors they left
- [ ] **Documents:** links to the signed contract, final proposal, discovery summaries

## Decision rules
- If the paperwork doesn't match the approved proposal (step 1), stop. Resolve it with the sales-manager before marking closed won.
- If something was promised that delivery can't meet, raise it in the handoff meeting and agree with the customer how to handle it. Never hide it.
- The account-executive stays reachable to delivery for the first 30 days for questions about the sale.

## Quality checks
- [ ] Every checklist item is filled in or marked "not applicable" with a reason.
- [ ] Customer Success (and Operations where involved) confirmed receipt (step 6). Sales saying it's done isn't enough.
- [ ] The customer got the introduction and welcome within one business day of signing, after internal confirmation.
- [ ] Finance received billing details.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Paperwork differs from the approved proposal | Stop; don't mark closed won | sales-manager |
| Delivery has no capacity for the agreed start date | Agree a plan before telling the customer | head-of-operations |
| Customer requests a change right after signing | Log it; route as a change request, not a sales concession | sales-manager |

## Records
Handoff package, meeting notes, delivery confirmation, emails, completion date. Kept with the account in the CRM.

## Agent notes
[`handoff-closed-deal`](../../../departments/sales/skills/handoff-closed-deal/SKILL.md) carries out step 1 (comparison), drafts steps 2–5 and 7–8 (holding customer emails until step 6 confirmation and A2 approval), and logs step 9 (A3 if `business-context.md` section 8 / SAL-A allows). It builds the package only from records it can cite (proposal, call summaries, emails). Any checklist item it can't source is marked "unknown: ask the account-executive", never guessed.
