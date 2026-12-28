---
id: CS-SOP-005
title: New customer onboarding
department: customer-success
version: 0.2.1
status: active
owner: head-of-customer-success
raci:
  responsible: [onboarding-specialist, customer-success-manager]
  accountable: head-of-customer-success
  consulted: [account-executive, head-of-operations, project-manager, head-of-it]
  informed: [support-lead, finance-manager]
trigger: Sales completes a closed-won handoff package under SAL-SOP-006.
frequency: per new customer (and major expansion requiring implementation)
inputs:
  - Confirmed Sales handoff package and signed scope (SAL-SOP-006)
  - Offer-specific onboarding milestones and first-value definition (business-context.md, CS-3)
  - Customer stakeholder contacts and target dates
outputs:
  - Kickoff meeting held within 5 business days of handoff (starter target)
  - Written customer success plan with the customer's own success criteria, milestones, owners and dates
  - First-value milestone achieved and logged (CS-KPI-009)
  - Written customer onboarding sign-off and transition to Active health rhythm (CS-SOP-006)
kpis: [CS-KPI-009, CS-KPI-010, CS-KPI-012]
skills: [plan-customer-onboarding]
related_sops: [SAL-SOP-006, CS-SOP-004, CS-SOP-006, OPS-SOP-003, FIN-SOP-001]
max_autonomy: A3
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# CS-SOP-005 New customer onboarding

## Purpose
Take a newly signed customer from the Sales handoff ([SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md)) to their first real business result quickly, without making them repeat anything they already told Sales. Customers who stall in their first 30 days rarely renew at month 12.

## Scope
**In:** reviewing and confirming the Sales handoff, running the single customer-facing kickoff, agreeing a written success plan, guiding setup/training/delivery milestones to first value, unblocking stalled onboardings, and transitioning the account to ongoing management ([CS-SOP-006](CS-SOP-006-customer-health-and-check-ins.md)). Customer Success owns and leads the one customer-facing kickoff (with the Operations delivery lead attending when delivery work is involved), while Operations runs internal delivery planning, resourcing and dates under [OPS-SOP-003](../../operations/sops/OPS-SOP-003-project-intake-and-kickoff.md) from the same [SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md) handoff (if a business has no Customer Success function, `project-manager` runs these kickoff steps instead).
**Out:** pre-signature scoping ([SAL-SOP-004](../../sales/sops/SAL-SOP-004-proposal-and-quote.md)), invoicing (Finance), and internal project resourcing or bespoke operations fulfilment ([OPS-SOP-003](../../operations/sops/OPS-SOP-003-project-intake-and-kickoff.md), coordinated as consulted roles).

## Trigger
The `account-executive` delivers the handoff package under [SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md). Internal confirmation happens within **1 business day** and the customer kickoff is booked within **5 business days** (starter targets).

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Review the [SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md) handoff package: goals, success criteria, sold scope, verbal promises, stakeholders, timeline, commercial terms, risks and signed docs; flag any gap back to `account-executive` before contacting the customer | onboarding-specialist | A0 | Confirmed handoff (`1 Handoff received`) |
| 2 | Draft the tailored onboarding plan, kickoff agenda and prerequisite checklist from what was sold (incorporating the internal delivery plan and dates from [OPS-SOP-003](../../operations/sops/OPS-SOP-003-project-intake-and-kickoff.md) when delivery work is involved) | onboarding-specialist | A1 | Draft onboarding plan |
| 3 | Send the single customer-facing kickoff invite with times, agenda and the 2–3 things the customer should bring or prepare (including `project-manager` when delivery work is involved) | onboarding-specialist | A2 | Kickoff booked |
| 4 | Run the customer-facing kickoff call (with `project-manager` attending when delivery work is involved): validate the customer's goals in their own words, confirm the **first-value milestone**, assign owners and dates to every milestone, and agree how you'll track progress | onboarding-specialist | A0 | Kickoff notes (`2 Onboarding`) |
| 5 | Send the written **Success Plan** within 24 hours of kickoff for customer confirmation | onboarding-specialist | A2 | Agreed Success Plan |
| 6 | Track milestones weekly; send concise progress updates, unblock internal tasks with Operations/IT, and log completed milestones in the CRM or tracker | onboarding-specialist | A3 | Milestone updates logged |
| 7 | Confirm the customer has achieved their **first-value milestone** (an observable outcome, not just "training delivered") and record the date for [CS-KPI-009](../kpis.md#cs-kpi-009) | onboarding-specialist | A1 | First-value date recorded |
| 8 | Confirm all onboarding deliverables are complete, get written sign-off from the customer's day-to-day lead, introduce the ongoing `customer-success-manager` (if different) and support channels, and set the baseline health score ([CS-SOP-006](CS-SOP-006-customer-health-and-check-ins.md)) | customer-success-manager | A2 | Sign-off recorded (`3 Active`) |

## Success plan template
Keep the customer-facing plan to one page so people actually read it:
1. **Why you bought (in your words):** the business problem and goal from discovery/kickoff.
2. **Success criteria:** 1–3 measurable outcomes the customer will judge at day 30/90 and at renewal.
3. **First-value milestone:** the specific first outcome and target date (e.g., *"First payroll batch reconciled without manual spreadsheet edits by Nov 18"*—never *"Account created"*).
4. **Milestones table:** `| Milestone | Owner (Customer / Us) | Target date | Status | Dependencies |`.
5. **People & cadence:** sponsor, day-to-day lead, technical contact, onboarding lead, and check-in schedule.
6. **Out of scope / phase 2:** items parked for later so scope creep doesn't derail first value.

## Decision rules
- **Never ask the customer "so why did you buy us?" from scratch.** Open kickoff by restating what Sales handed over: *"Jordan shared that your top priority is cutting quote turnaround from four days to one before Q1—what has changed since you signed, if anything?"*
- **Incomplete handoff:** if [SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md) is missing required items such as scope or promised dates, resolve them internally with `account-executive` first. When the sponsor and day-to-day lead are reachable, collect optional attendee details in parallel with scheduling instead of blocking kickoff. Never expose internal handoff gaps to the customer.
- **Unconfirmed sales promise discovered at kickoff:** log it immediately, pause before committing, and escalate to `head-of-customer-success` and `account-executive` to agree a plan.
- **Stalled customer (7+ business days past a customer-owned dependency):** send one clear unblock email naming the impact on their target date; if a customer contact goes silent for **10+ business days**, escalate to the economic buyer or champion from the handoff package (`customer-success-manager`, `head-of-customer-success`); at **14 business days stalled**, mark health **Red** ([CS-SOP-006](CS-SOP-006-customer-health-and-check-ins.md)) and ask the executive sponsor (via `customer-success-manager` or `account-executive`) to help unblock.
- **Scope change requested during onboarding:** small configuration tweaks fit onboarding; new deliverables or extra licences/locations go back through `account-executive` ([SAL-SOP-004](../../sales/sops/SAL-SOP-004-proposal-and-quote.md)) or Operations approval, unless `business-context.md` CS-4 explicitly lets `customer-success-manager` close standard add-ons during onboarding (ask if CS-4 is silent).

## Quality checks
- [ ] Sales handoff was verified before the kickoff call.
- [ ] Success Plan states success criteria in the customer's own words and names a real first-value outcome.
- [ ] Every milestone has a single human owner (customer or internal) and a date.
- [ ] Original target completion date from kickoff is preserved so [CS-KPI-010](../kpis.md#cs-kpi-010) stays honest.
- [ ] Customer confirmed onboarding completion in writing before the account moved to `3 Active`.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Customer states Sales promised a feature or timeline we cannot deliver | Don't argue or improvise; document exact quote and align internally same day | head-of-customer-success, account-executive |
| Customer contact goes silent for 10+ business days | Escalate to economic buyer / champion from handoff package; at 14 business days, mark health Red | customer-success-manager, head-of-customer-success |
| Technical integration or provisioning is blocked internally | Open P2 escalation with dates at risk | head-of-it or head-of-operations |
| Customer asks to cancel during onboarding ("buyer's remorse") | Trigger CS-SOP-008 immediately alongside head-of-customer-success | head-of-customer-success |

## Records
Confirmed handoff checklist, Success Plan, kickoff and check-in notes, original target dates, first-value date, and written completion sign-off stored on the CRM account record.

## Agent notes
[`plan-customer-onboarding`](../../../departments/customer-success/skills/plan-customer-onboarding/SKILL.md) audits the [SAL-SOP-006](../../sales/sops/SAL-SOP-006-closed-deal-handoff.md) handoff for gaps (step 1, A0), drafts the onboarding plan, kickoff agenda, Success Plan, first-value verification and customer emails (steps 2 and 7 at A1; sending customer messages in steps 3, 5 and 8 is A2 after approval when `business-context.md` CS-A allows), and logs completed milestone updates in the tracker/CRM (step 6, A3 if `business-context.md` CS-A allows; customer emails stay A2 at most). Step 4 (leading the live kickoff call) stays human. In small teams where one person holds both `customer-success-manager` and `onboarding-specialist`, the `customer-success-manager` agent runs this entire SOP.
