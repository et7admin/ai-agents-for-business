---
id: CS-SOP-008
title: Cancellations, refunds and churn save
department: customer-success
version: 0.3.0
status: active
owner: head-of-customer-success
raci:
  responsible: [customer-success-manager]
  accountable: head-of-customer-success
  consulted: [support-lead, finance-manager, legal-counsel, head-of-it, owner-ceo]
  informed: [head-of-sales, head-of-operations]
trigger: A customer asks to cancel, not renew, pause or significantly downgrade, or requests a refund, credit or billing reversal.
frequency: per event, plus monthly churn-reason review
inputs:
  - Customer cancellation or refund request and verified requester identity (CS-SOP-001)
  - Signed contract terms, notice period, refund/credit policy and save playbook (business-context.md, section 2 and CS-4)
  - Account history including onboarding, usage, support tickets and invoice ledger
outputs:
  - Same-day acknowledgement and root-cause classification
  - Either a documented policy-compliant save agreement, or a clean, respectful offboarding
  - Human-approved and Finance-processed refund/credit decision (when applicable)
  - Exit survey response, standardized churn reason, final billing handoff and data export/deletion handoff
kpis: [CS-KPI-012, CS-KPI-014]
skills: [handle-cancellation-request]
related_sops: [CS-SOP-001, CS-SOP-003, CS-SOP-006, CS-SOP-007, SAL-SOP-008, FIN-SOP-001, FIN-SOP-002, FIN-SOP-005]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-28
---

# CS-SOP-008 Cancellations, refunds and churn save

## Purpose
Handle every cancellation and refund request promptly, respectfully and strictly within policy: save the accounts whose real problem we can genuinely solve, let departing customers leave cleanly with their data, and protect the business with tight human controls over money and permanent deletion.

## Scope
**In:** cancellation and non-renewal requests, structured save conversations using pre-approved options, evaluating and preparing refund or credit requests against policy, exit surveys/interviews, churn logging, and offboarding handoffs to Finance, IT and Legal.
**Out:** executing refunds, credits or chargeback submissions in the payment/accounting system (Finance — a money hard stop), approving credits or refunds ([FIN-SOP-001](../../finance/sops/FIN-SOP-001-customer-invoicing.md): `finance-manager` up to the delegated limit or `owner-ceo`), legal disputes (`legal-counsel`), and running permanent server/database wipes (`head-of-it`).

## Trigger
Any ticket, email, in-app cancellation submission or call where a customer asks to cancel, turn off renewal, downgrade plans or receive a refund or service credit. Acknowledge within **1 business day** (same day for high-value accounts).

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Verify the requester is an authorized admin or account owner using the high-risk checks in [CS-SOP-001](CS-SOP-001-ticket-intake-and-triage.md) and `business-context.md` CS-2, and check contract end date, notice period, payment history and open tickets | customer-success-manager | A0 | Account & contract check |
| 2 | Diagnose the primary churn or refund driver from the thread and account history (taxonomy below), separating addressable issues from unaddressable ones (e.g., company shut down) | customer-success-manager | A0 | Root-cause diagnosis |
| 3 | Select the right response path: **Save offer** (when addressable and allowed) or **Direct clean offboarding** (when customer insists on immediate confirmation, business closed, or law/policy requires direct cancellation without friction) | customer-success-manager | A1 | Path + policy options |
| 4 | If a **refund, credit or concession** is requested or proposed, check eligibility and any policy cap, confirm with Finance that **no open chargeback or payment dispute** exists on the charge, and calculate the exact figure. For an eligible amount, route a written approval packet (`head-of-customer-success` for commercial endorsement when required; `finance-manager` up to the delegated limit or `owner-ceo` above it per [FIN-SOP-001](../../finance/sops/FIN-SOP-001-customer-invoicing.md)). For an amount above a policy cap, cite express exception authority or mark it outside policy. **Never promise or process money first** | customer-success-manager | A1 | Refund/concession approval packet |
| 5 | Reply to the customer (or hold a short save call): acknowledge respectfully, address the issue or present at most 1–2 approved options, and never trap or guilt-trip them | customer-success-manager | A2 | Save reply or cancellation confirmation sent |
| 6 | **If saved:** confirm agreed actions and terms in writing, set health to **Amber** ([CS-SOP-006](CS-SOP-006-customer-health-and-check-ins.md)) once the cancellation signal is resolved in writing and no other Hard Red override applies (otherwise keep **Red**), with a 30- and 60-day check ([CS-KPI-014](../kpis.md#cs-kpi-014)), and notify Finance of any approved plan change | customer-success-manager | A2 | Save logged; 60-day check scheduled |
| 7 | **If churning:** confirm the effective end date, final billing status (coordinated with `finance-manager`), how to export their data before access ends, and send the 3-question exit survey | customer-success-manager | A2 | Offboarding confirmation & exit survey sent |
| 8 | Hand final billing/refund execution to `finance-manager` (human-only) and any contractual data export/return or deletion request to `head-of-it`, preserving the post-end export window and retention holds. If a broad account-deletion request may include personal data, preserve receipt, involve `support-lead` and `head-of-it` the same day under [CS-SOP-003](CS-SOP-003-escalation-and-incident-communication.md), calculate the conditional section 9 deadline from receipt (or state the applicable interval if the receipt time is missing) while IT confirms scope, and check retention before deletion (escalating to `legal-counsel` if contested, third-party or under legal hold) | customer-success-manager | A1 | Finance & IT/Legal handoffs |
| 9 | Record the primary and secondary churn reasons in the CRM and summarize monthly themes for leadership and [SAL-SOP-008](../../sales/sops/SAL-SOP-008-win-loss-review.md) | head-of-customer-success | A1 | Churn log & monthly themes |

## Standard churn reasons and approved save levers
Set exact limits in `business-context.md` (CS-4 and section 8). Starter map:

| Primary churn reason | Addressable? | Typical policy-based option (only if enabled in `business-context.md`) |
|---|---|---|
| **Low adoption / never got set up** | Yes | Free guided re-onboarding sprint ([CS-SOP-005](CS-SOP-005-new-customer-onboarding.md)) or role-based training |
| **Unresolved bug or service failure** | Yes | Immediate `support-lead`/IT escalation ([CS-SOP-003](CS-SOP-003-escalation-and-incident-communication.md)) + executive follow-up; SLA credit only after human approval |
| **Too expensive / lower usage than expected** | Partly | Right-size to a smaller standard plan/seat count, or switch billing cadence within policy |
| **Seasonal pause / temporary cash crunch** | Partly | Standard temporary pause (e.g., 1–2 months) or Finance-approved payment schedule |
| **Missing capability** | Rarely | Check if an existing workflow solves it (never promise unshipped roadmap features) |
| **Switched to competitor** | Rarely | Ask what won them over for learning; confirm clean offboarding |
| **Business closed / acquired / no longer needs category** | No | Skip save pitch; process clean, empathetic offboarding immediately |

## Refund, cancellation and data rules
- **Money is a hard stop:** agents never approve, promise or execute refunds, credits, chargeback concessions or billing reversals. Per [FIN-SOP-001](../../finance/sops/FIN-SOP-001-customer-invoicing.md), `finance-manager` (up to the delegated limit) or `owner-ceo` approves credits and refunds, and Finance executes every refund or credit in the billing system after confirming no open chargeback exists on the charge.
- **No dark patterns:** consumer and subscription laws in many jurisdictions (such as US federal ROSCA, which requires a simple mechanism to stop recurring charges for online sign-ups, state automatic-renewal laws, and UK/EU consumer protection law on unfair and misleading practices, with new UK subscription rules; check current commencement dates) prohibit deceptive cancellation obstacles and generally expect straightforward cancellation paths. Offer cancellation by the same medium the customer used to sign up, and keep it simple. When a customer clearly says "do not try to retain me, just cancel my account," honor it on the first reply in accordance with the contract. This is general information, not legal advice.
- **Data return and deletion:** tell every churning customer how long they have to export their data under the contract before access closes. Irreversible data deletion is a [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops) executed by a human in IT after checking legal/tax retention holds; personal-data deletion requests under privacy laws follow [CS-SOP-003](CS-SOP-003-escalation-and-incident-communication.md) (`support-lead` + `head-of-it`, escalating to `legal-counsel` when contested, third-party or under legal hold).

## Decision rules
- **Notice clock runs from receipt:** a valid cancellation or non-renewal notice takes effect from its **received timestamp**, never when Customer Success or Finance finishes reviewing it. When offering a save option after verified notice, keep that notice in effect unless the customer accepts a save option; never require a second confirmation to stop renewal. If a recurring billing date or notice deadline is close to receipt (starter value: within **5 business days**; set the window to match your billing cadence), alert `finance-manager` the same day to place a billing hold so the customer is not charged while the request is worked.
- If the requester is not an account owner or verified admin on file (unless `business-context.md` CS-2 grants another role cancellation authority), verify with an authorized admin or account owner through a channel already on file before stopping service or changing the plan.
- **The customer has no portal and can't be reached by phone** (if `business-context.md` CS-2 allows no lighter check, keep the billing hold and follow CS-2): don't let the check keep them paying. Ask `finance-manager` for a billing hold on the day the notice arrives, and call once. If that fails, write to an authorized admin or owner at the address already on file, as a new message and not as a reply to the request. A yes from that address within the thread you started is enough to **stop the renewal and the next charge**, from the day the notice was received. It isn't enough to end service early, refund, change contacts, or send or delete data: those still need the full check. If nobody answers within 2 business days, keep the billing hold and have `head-of-customer-success` decide.
- Present **at most one save turn** when the issue is addressable; if the customer declines or explicitly asked for immediate cancellation, confirm offboarding cleanly without another pitch.
- An account counts as **saved** ([CS-KPI-014](../kpis.md#cs-kpi-014)) only if it remains active and paying **60 days** after the save agreement. The CS-KPI-014 denominator excludes reasons marked `No` in the table above (business closed, acquired or no longer needs category); state explicitly whether `Rarely` reasons are included in the denominator.
- **Chargeback coordination ([FIN-SOP-005](../../finance/sops/FIN-SOP-005-bank-and-card-reconciliation.md)):** never approve or issue a manual refund on a charge with an open processor dispute or chargeback. When Finance alerts Customer Success to a chargeback, `customer-success-manager` (with `support-lead`) compiles the signed contract, usage/delivery logs, notice timestamps and ticket thread before the response due date that Finance names in its alert (the payment processor sets that date), so `finance-manager` can submit it in the payment processor.
- **Refund destination & bank-detail controls:** refunds return to the original payment method by default; any request to send a refund to a different card, wallet or bank account is flagged to `finance-manager` as potential fraud and refused unless Finance verifies a legitimate exception (such as a closed corporate bank account). For any exception refund to a new or changed bank account:
  - **Separation of duties:** whoever enters or changes the customer's bank details in the accounting or banking system must not approve or release any payment to that customer. In a business too small to separate them, the owner reviews every bank-detail change and approves the payment, and the bank's dual approval is switched on where available.
  - **Verification callback:** a new bank account, and any change to bank details, are confirmed by phoning a number from an **independent source**: one already on file from before the request, the customer's official website, or a directory you look up yourself. **Never** a number, email or link from the request itself, the invoice, an email signature, or a contract or deal thread that arrived with the request.

## Exit survey (three questions max)
1. What was the main reason you decided to cancel today?
2. What are you using instead (another tool, in-house, or no longer needed)?
3. What is one thing we could have done that would have changed your decision?

## Quality checks
- [ ] Requester's authority to cancel or change the account was verified first.
- [ ] No unapproved discount, credit or refund was offered or implied.
- [ ] Customers who asked for immediate cancellation without a save pitch were not forced through hurdles.
- [ ] Finance confirmed final invoice/refund handling, and IT/Legal received any data-deletion request.
- [ ] Churn reason is from the standard list (never blank or "other" without a note).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Customer threatens chargeback, lawyer or regulator over a refund | Do not argue; pause substantive reply, gather contract + invoice facts | legal-counsel, finance-manager, head-of-customer-success |
| Early churn within 90 days of signing | Flag for joint review with Sales against SAL-SOP-006 handoff | head-of-customer-success, head-of-sales |
| Unauthorized employee (not admin/owner) asks to cancel company-wide account | Do not cancel; verify with the account owner/admin on file | support-lead, customer-success-manager |

## Records
Cancellation request, identity check, save offer or offboarding confirmation, refund approval record (name, date, amount, policy basis), exit survey and data-handling ticket, kept per contract and tax retention rules.

## Agent notes
[`handle-cancellation-request`](../../../departments/customer-success/skills/handle-cancellation-request/SKILL.md) checks account/contract facts and diagnoses the reason (steps 1–2, A0), prepares policy-checked save options or a clean offboarding checklist (step 3, A1), drafts the human refund/credit approval packet or chargeback evidence pack (step 4, A1), drafts customer replies and exit surveys (steps 5–7, A2 after explicit approval when `business-context.md` CS-A allows), and drafts Finance/IT/Legal handoffs plus the monthly churn-themes summary (steps 8–9, A1). It **never** processes refunds, cancels billing subscriptions directly, accepts legal terminations or deletes data.
