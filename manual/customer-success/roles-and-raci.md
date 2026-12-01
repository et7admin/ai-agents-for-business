# Customer Support & Success roles and RACI

Role IDs come from the [roles directory](../00-company-foundations/roles-directory.md).

## Roles

| Role | Owns | Typical weekly time on | Agent |
|---|---|---|---|
| **head-of-customer-success** | Retention (GRR/NRR), onboarding outcomes, SLA standards, escalation policy, team capacity | Red-account reviews, renewal forecast, major incidents, coaching | — (use `customer-success-manager` + `support-lead`) |
| **support-lead** | Support queue, SLA compliance, Tier 2/incident escalations, QA sampling, knowledge base | Queue monitoring, escalations, weekly QA, KB approvals | [`support-lead`](../../departments/customer-success/agents/support-lead.md) |
| **support-agent** | Inbound ticket triage, identity checks, troubleshooting, customer replies, KB drafts | Answering tickets across channels, logging notes, flagging KB gaps | [`support-agent`](../../departments/customer-success/agents/support-agent.md) |
| **customer-success-manager** | Account health, adoption check-ins, business reviews, renewals, expansion handoffs, churn saves | Health reviews, customer calls, renewal prep, save conversations | [`customer-success-manager`](../../departments/customer-success/agents/customer-success-manager.md) |
| **onboarding-specialist** | Post-sale kickoff, written success plan, milestones to first value, onboarding sign-off | Kickoffs, implementation tracking, unblocking new customers | [`customer-success-manager`](../../departments/customer-success/agents/customer-success-manager.md) (covers this role) |

## RACI by procedure

**R** responsible (does the work) · **A** accountable (one per SOP; signs off) · **C** consulted (gives input before) · **I** informed (told after).

| SOP | head-of-customer-success | support-lead | support-agent | customer-success-manager | onboarding-specialist | account-executive | sales-manager | finance-manager | head-of-operations | project-manager | head-of-it | legal-counsel | head-of-sales | head-of-marketing | owner-ceo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [001 Ticket intake & triage](sops/CS-SOP-001-ticket-intake-and-triage.md) | I | **A** | **R** | I |  |  |  |  |  |  | C | C |  |  |  |
| [002 Ticket resolution & quality](sops/CS-SOP-002-ticket-resolution-and-response-quality.md) |  | **A** | **R** | I |  |  |  |  | C |  | C |  |  |  |  |
| [003 Escalation & incidents](sops/CS-SOP-003-escalation-and-incident-communication.md) | **A** | **R** | C | I |  |  |  |  | C |  | C | C |  |  | I |
| [004 Knowledge base maintenance](sops/CS-SOP-004-knowledge-base-maintenance.md) | I | **A / R** | **R** | I | C |  |  |  | C |  | C |  |  |  |  |
| [005 New customer onboarding](sops/CS-SOP-005-new-customer-onboarding.md) | **A** | I |  | **R** | **R** | C |  | I | C | C | C |  |  |  |  |
| [006 Customer health & check-ins](sops/CS-SOP-006-customer-health-and-check-ins.md) | **A** | C |  | **R** |  | I |  | C | C |  |  |  |  | I | I |
| [007 Renewals & expansion](sops/CS-SOP-007-renewals-and-expansion.md) | **A** |  |  | **R** |  | C | C | C | I |  |  | C |  |  | C |
| [008 Cancellations, refunds & churn save](sops/CS-SOP-008-cancellations-refunds-and-churn-save.md) | **A** | C |  | **R** |  |  |  | C | I |  | C | C | I |  | C |

Consulted roles outside the department are pulled in when the ticket or account triggers them: `head-of-it` for security alerts, bugs and offboarding/DSAR data deletion; `head-of-operations` and `project-manager` for delivery planning inputs to customer kickoffs and service-delivery defects; `legal-counsel` for legal threats, regulator inquiries, contract redlines and contested or exempt privacy requests; `finance-manager` for payment status, non-standard terms and approving/processing refunds or credits; `owner-ceo` for concessions or refunds above delegated limits.

## How roles collapse in a small business

One person often wears three or four of these hats. Keep the RACI anyway: it tells you when you are answering a ticket versus deciding a policy exception.

| Team size | Who holds what | Where agents help most |
|---|---|---|
| **Solo / founder-led (1–3)** | The owner is `head-of-customer-success`, `customer-success-manager` and `support-lead`. Whoever answers the shared inbox is `support-agent`; whoever delivers the work is `onboarding-specialist`. | `triage-ticket` and `draft-support-reply` draft fast, consistent answers at A1; `plan-customer-onboarding` stops promised deliverables from slipping after a sale |
| **Small team (4–15)** | One support person (or office/delivery coordinator) holds `support-agent` + `support-lead`. An account or delivery lead holds `customer-success-manager` + `onboarding-specialist`. The owner or operations lead holds `head-of-customer-success`. | `write-kb-article` turns repeated answers into a help center; `score-customer-health` and `prep-renewal` stop renewals from sneaking up unnoticed |
| **Growing team (15–50)** | 2–5 support agents under a `support-lead`; 1–3 CSMs (with a dedicated `onboarding-specialist` once volume justifies it) reporting to a `head-of-customer-success`. | `escalate-issue` standardizes incident updates; weekly QA in `draft-support-reply` and structured save options in `handle-cancellation-request` keep quality even across the team |
| **Larger (50+)** | Every role is separate, often split by customer segment (SMB pooled support vs dedicated mid-market CSMs). | Consistent triage, SLA tracking, health scoring and renewal playbooks across segments |

## Separation of duties

- The person who **answers or resolves** a ticket does not **grade their own tickets** in weekly QA (`support-lead` or a peer reviews them; in a solo business, review a weekly sample with fresh eyes against the rubric).
- The person who **conducts a churn-save or complaint conversation** does not **approve or execute a refund, credit or out-of-policy discount**. `head-of-customer-success` endorses commercial merits when required; `finance-manager` (up to the delegated limit in `business-context.md` CS-4 and section 8) or `owner-ceo` approves per [FIN-SOP-001](../finance/sops/FIN-SOP-001-customer-invoicing.md), and Finance executes in the billing tool after confirming no open chargeback exists. If an exception refund ever goes to a new or changed bank account, whoever enters or changes those bank details in the accounting or banking system must not approve or release the payment (in a business too small to separate them, the owner reviews every bank-detail change and approves the payment, with bank dual approval switched on where available).
- **Identity verification** precedes any account change or data disclosure, and **access or security changes** require verified authorization plus human execution.
- Agents never approve refunds, credits, discounts, contract changes or irreversible deletions. Approval is always a human action (see [governance](../00-company-foundations/governance-and-autonomy.md)).
