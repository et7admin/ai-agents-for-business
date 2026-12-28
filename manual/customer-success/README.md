# Customer Support & Success

**Purpose:** help every customer get fast, accurate answers when something breaks or blocks them, reach the outcome they bought us for, and stay and grow with the business year after year.

## Scope
**In:** support ticket intake, identity verification, triage, troubleshooting and replies across channels, escalations and customer incident communication, knowledge base and saved-reply maintenance, new-customer onboarding from the Sales handoff to first value, ongoing customer health scoring and check-ins, renewals within pricing policy, identifying expansion opportunities, and handling cancellation requests, churn-save conversations and offboarding coordination.

**Out:** new-business selling and complex custom expansion quotes (Sales), pricing and discount *policy* (owner-ceo), invoicing, collections and processing refunds or credits in the billing system (Finance), underlying product or infrastructure fixes and security incident containment (IT / Operations), legal advice, contract redlines and statutory data-protection responses (Legal), and brand campaigns or publishing case studies (Marketing).

## Outcomes and headline KPIs
| Outcome | KPI |
|---|---|
| Urgent issues get a fast, human-reviewed response | [CS-KPI-001 First response time](kpis.md#cs-kpi-001) |
| Customers get complete, accurate answers | [CS-KPI-005 Customer satisfaction score (CSAT)](kpis.md#cs-kpi-005) |
| New customers reach value quickly | [CS-KPI-009 Time to first value](kpis.md#cs-kpi-009) |
| Revenue from existing customers stays intact | [CS-KPI-012 Gross revenue retention (GRR)](kpis.md#cs-kpi-012) |
| Healthy accounts renew and expand | [CS-KPI-013 Net revenue retention (NRR)](kpis.md#cs-kpi-013) |

All KPIs: [kpis.md](kpis.md). How the agents, skills and procedures connect: [map.md](map.md).

## Customer lifecycle stages and health bands

Map your CRM or customer-success tool to these stages in `business-context.md` (CS-3). An account moves forward only when the **exit criteria** are met.

| Stage | Meaning | Exit criteria (all required) |
|---|---|---|
| **1 Handoff received** | Signed deal handed over from Sales | Handoff package confirmed ([SAL-SOP-006](../sales/sops/SAL-SOP-006-closed-deal-handoff.md)); onboarding owner assigned; customer introduced |
| **2 Onboarding** | Guiding the customer to their first real result | Kickoff held; success plan agreed in the customer's words; first-value milestone reached and signed off ([CS-SOP-005](sops/CS-SOP-005-new-customer-onboarding.md)) |
| **3 Active** | Using the product or service in regular operations | Baseline health score recorded ([CS-SOP-006](sops/CS-SOP-006-customer-health-and-check-ins.md)); check-in cadence set |
| **4 Renewal window** | Within 90 days of contract end (starter timing for annual deals) | Renewal risk review done; renewal proposal or notice prepared within policy ([CS-SOP-007](sops/CS-SOP-007-renewals-and-expansion.md)) |
| **5 At risk / Save** | Health is Red, or customer asks to cancel or downgrade | Named recovery plan ([CS-SOP-006](sops/CS-SOP-006-customer-health-and-check-ins.md)) or save conversation ([CS-SOP-008](sops/CS-SOP-008-cancellations-refunds-and-churn-save.md)) active |
| **Renewed / Churned** | Term closed | Renewal recorded and Finance notified, or churn reason, exit check and data handoff logged ([CS-SOP-008](sops/CS-SOP-008-cancellations-refunds-and-churn-save.md)) |

Active and renewal-window accounts carry a **Green**, **Amber** or **Red** health band ([CS-SOP-006](sops/CS-SOP-006-customer-health-and-check-ins.md)):
- **Green (75–100):** adopting as expected, support load normal, invoices current, champion engaged. Maintain rhythm; watch for advocacy and expansion fit.
- **Amber (50–74):** slipping usage, repeated tickets, overdue invoice or new stakeholder. Reach out within 5 business days with a specific action.
- **Red (0–49):** zero usage, stalled onboarding, open P1/P2 escalation, executive complaint, unpaid 30+ days, lost champion or economic buyer, or cancellation signal. Open a recovery plan within 2 business days and review weekly with `head-of-customer-success`.

\*Band thresholds are starting points to calibrate against your own churn history.

## Standard ticket statuses

Use these statuses in your helpdesk so SLA timers and handoffs mean the same thing to everyone.

| Status | Meaning | Rule |
|---|---|---|
| **New** | Arrived, not yet triaged | Moves to Triaged within the first-response target ([CS-SOP-001](sops/CS-SOP-001-ticket-intake-and-triage.md)) |
| **Triaged** | Category, priority (P1–P4) and owner set | Ready for troubleshooting |
| **In progress** | Owner is actively working the issue | Internal notes updated at each handoff |
| **Waiting on customer** | Blocked on a specific question or test from the customer | Only allowed when the last reply asked one clear question; pauses TTR clock; 1 follow-up at 3 business days, then close as `closed-no-response` (no CSAT) after 5 more silent business days ([CS-SOP-002](sops/CS-SOP-002-ticket-resolution-and-response-quality.md)) |
| **Escalated** | Handed to Tier 2, IT, Operations or Legal ([CS-SOP-003](sops/CS-SOP-003-escalation-and-incident-communication.md)) | Support keeps customer communication ownership unless Legal takes over |
| **Resolved** | Complete answer or verified fix sent | Triggers CSAT survey on closure; reopens automatically if the customer replies that it isn't fixed |
| **Closed** | Customer confirmed, or 5 business days passed after Resolved with no reply | Locked after 7 calendar days; new replies open a linked follow-up ticket |

## Procedures

| SOP | Title | Main role | Skill(s) |
|---|---|---|---|
| [CS-SOP-001](sops/CS-SOP-001-ticket-intake-and-triage.md) | Ticket intake and triage | support-agent | `triage-ticket` |
| [CS-SOP-002](sops/CS-SOP-002-ticket-resolution-and-response-quality.md) | Ticket resolution and response quality | support-agent | `draft-support-reply` |
| [CS-SOP-003](sops/CS-SOP-003-escalation-and-incident-communication.md) | Escalation and incident communication | support-lead | `escalate-issue` |
| [CS-SOP-004](sops/CS-SOP-004-knowledge-base-maintenance.md) | Knowledge base maintenance | support-lead | `write-kb-article` |
| [CS-SOP-005](sops/CS-SOP-005-new-customer-onboarding.md) | New customer onboarding | onboarding-specialist | `plan-customer-onboarding` |
| [CS-SOP-006](sops/CS-SOP-006-customer-health-and-check-ins.md) | Customer health and check-ins | customer-success-manager | `score-customer-health` |
| [CS-SOP-007](sops/CS-SOP-007-renewals-and-expansion.md) | Renewals and expansion | customer-success-manager | `prep-renewal` |
| [CS-SOP-008](sops/CS-SOP-008-cancellations-refunds-and-churn-save.md) | Cancellations, refunds and churn save | customer-success-manager | `handle-cancellation-request` |

End-to-end flow: [workflows.md](workflows.md). Who does what: [roles-and-raci.md](roles-and-raci.md). Tools and connectors: [tools-and-mcp.md](tools-and-mcp.md).

## Interfaces with other departments
| With | Customer Support & Success receives | Customer Support & Success gives |
|---|---|---|
| Sales | Closed-won handoff package ([SAL-SOP-006](../sales/sops/SAL-SOP-006-closed-deal-handoff.md)); approval routing for complex quotes ([SAL-SOP-004](../sales/sops/SAL-SOP-004-proposal-and-quote.md)) | Qualified expansion opportunities; delivery capacity feedback; renewal and churn reasons for win/loss learning ([SAL-SOP-008](../sales/sops/SAL-SOP-008-win-loss-review.md)) |
| Finance | Payment and overdue-invoice status; billing dispute facts; human approval and processing of refunds, credits and non-standard payment terms | Confirmed renewal schedules; approved refund or credit requests with policy citations; final billing instructions on churn |
| Operations | Service delivery status, fulfilment timelines, root-cause fixes on operational defects | Delivery escalations with reproduction evidence; onboarding capacity bottlenecks; post-incident customer impact summaries |
| IT | Security incident triage, bug fixes, system status updates, execution of customer data exports and deletions | Customer-reported security or vulnerability alerts (within 15 minutes); technical bug escalations; verified offboarding and DSAR data-handling requests |
| Marketing | Product release notes and approved messaging | Willing Green-health advocates for reviews, references and case studies; top customer questions and churn themes |
| Legal | Contract interpretation, non-standard renewal redlines, contested/exempt privacy requests and legal-threat handling | Immediate escalation of legal threats and regulator mentions; contested, third-party or legal-hold data-protection requests |
| Owner / CEO | Pricing, discount, refund and SLA policies; executive sponsorship on key accounts | Retention forecast (GRR/NRR), Red-account risks, major-incident summaries |

## Agents in this department
[`departments/customer-success/`](../../departments/customer-success/): the `support-agent`, `support-lead` and `customer-success-manager` role agents plus 8 skills.
