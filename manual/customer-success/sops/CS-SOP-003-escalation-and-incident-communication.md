---
id: CS-SOP-003
title: Escalation and incident communication
department: customer-success
version: 0.2.1
status: active
owner: head-of-customer-success
raci:
  responsible: [support-lead]
  accountable: head-of-customer-success
  consulted: [support-agent, head-of-it, head-of-operations, legal-counsel]
  informed: [customer-success-manager, owner-ceo]
trigger: A ticket hits an escalation trigger (P1/P2 technical or delivery block, approaching SLA breach, VIP/Red account, security concern, privacy request, legal/regulator threat) or multiple customers report the same outage.
frequency: per event, plus post-incident review within 5 business days of any major incident
inputs:
  - Ticket thread, reproduction steps and account impact (CS-SOP-001, CS-SOP-002)
  - Technical or operational status from IT or Operations
  - Approved incident communication templates, cadence and SLA rules (business-context.md, CS-1)
outputs:
  - Structured escalation brief assigned to the right tier or department
  - For major incidents, a parent incident record with timed customer status updates
  - Resolution confirmation to affected customers
  - Blameless post-incident review with dated preventative actions
kpis: [CS-KPI-001, CS-KPI-002, CS-KPI-003]
skills: [escalate-issue]
related_sops: [CS-SOP-001, CS-SOP-002, CS-SOP-004, CS-SOP-006, IT-SOP-006]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# CS-SOP-003 Escalation and incident communication

## Purpose
Move blocked, high-risk or multi-customer issues to the people who can fix them—with enough evidence that nobody starts from zero—and keep customers informed on a predictable clock until service is restored. Silence during an outage destroys more trust than the outage itself.

## Scope
**In:** functional escalations (Tier 1 → Tier 2, IT, Operations), management/VIP escalations, legal and security escalations, customer communication during major incidents, and post-incident reviews from the customer-impact side.
**Out:** technical server/code remediation and security containment mechanics (owned by IT), operational fulfilment rework (owned by Operations), and legal representation (owned by `legal-counsel`).

## Trigger
Any condition in the escalation matrix below is met.

## Escalation matrix

| Trigger | Escalate to | Target handoff time | Who talks to the customer |
|---|---|---|---|
| **Tier 2 functional:** Tier 1 hasn't isolated the cause after 30 min (P2) or 2 hours (P3), or needs admin tools | `support-lead` | Immediately once threshold hit | `support-agent` or `support-lead` |
| **Technical bug / outage:** reproducible defect, API failure or infrastructure outage | `head-of-it` (via `support-lead`) | Within 15 min (P1) / 60 min (P2) | `support-lead` |
| **Delivery failure:** missed service milestone, shipping/fulfilment defect, capacity block | `head-of-operations` (via `support-lead`) | Within 15 min (P1) / 60 min (P2 or lower) | `customer-success-manager` or `support-lead` |
| **Time-based SLA warning:** 75% of FRT or TTR elapsed with no path to resolution | `support-lead` | At the 75% mark | `support-lead` |
| **VIP / Red account:** strategic customer or Red-health account raises a P1/P2 or executive complaint | `head-of-customer-success`, `customer-success-manager` | Same hour | `customer-success-manager` or `head-of-customer-success` |
| **Security or data-breach report:** suspected unauthorized access, vulnerability disclosure, data leak | `support-lead`, `head-of-it`, `legal-counsel`, `owner-ceo` (plus `head-of-customer-success` and `customer-success-manager` when P1 or VIP/Red rules in CS-1 apply) | Immediate (within 15 min) | `support-lead` neutral receipt only; substantive statements require `legal-counsel` + `owner-ceo` |
| **Personal-data request (DSAR / erasure):** customer or individual asks to access, export or delete personal data under privacy law | `support-lead`, `head-of-it` (`legal-counsel` if contested, third-party or under legal hold) | Same business day | `support-lead` (identity check + deadline logged; human-executed export/deletion) |
| **Legal threat or regulator mention:** lawyer letter, subpoena, regulator complaint, threat to sue | `legal-counsel`, `head-of-customer-success`, `support-lead` | Immediate | `legal-counsel` (hold all external support replies, including acknowledgements; keep recorded SLA targets visible unless a separate rule pauses them) |

## Procedure

**Single-ticket escalation**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Write the escalation brief: account/tier, priority, exact symptom, what was already checked, timestamps/logs and customer business impact | support-agent | A1 | Escalation brief in internal note |
| 2 | Confirm the brief is complete, assign the receiving owner from the matrix, and agree when the next update is due | support-lead | A2 | Escalated ticket / linked issue |
| 3 | Once the escalation is handed off, tell the customer what happens next and the exact time they will hear back | support-lead | A2 | Customer update sent |

**Major incident (P1 outage or 3+ customers hit by the same failure)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 4 | Declare a major incident, open a parent incident record, link all affected tickets, and name one communication owner (`support-lead`) | support-lead | A1 | Parent incident record |
| 5 | Send the initial customer/status-page notice within 30 minutes of declaration: what is affected, any workaround, and when the next update comes | support-lead | A2 | Initial incident notice |
| 6 | Publish timed status updates every **60 minutes** during covered support hours for P1 (or 24/7 wall-clock when on-call P1 coverage applies in `business-context.md` CS-1, or the cadence promised in the last message), even if the update is "still mitigating, next update at HH:MM". If 60 minutes falls outside covered support hours without 24/7 cover, do not promise an after-hours time; confirm with `support-lead` whether to send a closing update at end of hours or set the next update at the start of the next business day | support-lead | A2 | Cadence updates |
| 7 | Once IT or Operations confirms service is restored and verified, send the resolution notice to all linked tickets and inform `customer-success-manager`s on affected accounts | support-lead | A2 | Resolution notice |
| 8 | Within 5 business days, hold a blameless post-incident review: timeline, root cause (from IT/Operations), customer impact, what worked, and dated preventative actions (including KB updates under [CS-SOP-004](CS-SOP-004-knowledge-base-maintenance.md)) | support-lead | A1 | Post-incident review doc |
| 9 | Sign off preventative actions and share customer-facing summary if requested by affected accounts | head-of-customer-success | A0 | Signed-off action list |

## Incident message rules
- **State only verified facts:** what symptom customers see, start time (with time zone), current status (`Investigating`, `Identified`, `Monitoring`, `Resolved`), workaround if any, and the next update time.
- **Never speculate on root cause, blame a vendor or employee, or admit legal liability.** Statements about compliance, liability, warranties or data breaches are a [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops) requiring `legal-counsel` and `owner-ceo` sign-off. Data-breach notification laws (such as GDPR in the EU/UK and US state breach-notification statutes) impose specific content and timing rules on breach disclosures. This is general information, not legal advice.
- **Never miss a promised update time.** Sending "Fix is still in progress; next update at 15:00 UTC" on time beats waiting an extra 40 minutes for good news.

## Decision rules
- An incomplete escalation brief (no reproduction steps or logs when available) is bounced back to the `support-agent` unless the issue is P1/security/legal—for P1, escalate immediately and gather details in parallel.
- Support retains ownership of customer communication during technical or operational escalations unless `legal-counsel` or `head-of-customer-success` explicitly takes the thread.
- Every major incident updates [CS-SOP-006](CS-SOP-006-customer-health-and-check-ins.md) health notes for heavily affected accounts.
- **Personal-data (DSAR / erasure) requests:** log the receipt timestamp and statutory due date from `business-context.md` section 9 on day one, verify requester identity under [CS-SOP-001](CS-SOP-001-ticket-intake-and-triage.md) without undue delay, check tax/billing and legal retention holds before `head-of-it` executes any deletion (permanent deletion is a hard stop), and escalate to `legal-counsel` when a request is contested, involves third-party data, or overlaps a legal hold.

## Quality checks
- [ ] Escalation brief includes symptom, environment/examples, checks already run and customer impact.
- [ ] Every customer update met the promised timestamp.
- [ ] Legal, regulatory and security incidents had zero unapproved substantive replies.
- [ ] All child tickets were linked to the parent incident and received the resolution notice.
- [ ] Post-incident review was completed within 5 business days with named owners and dates.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Receiving team (IT/Operations) does not acknowledge a P1 within 15 minutes | Page/call secondary contact and escalate to department heads | head-of-customer-success, head-of-it / head-of-operations |
| Customer demands an SLA credit during an active outage | Acknowledge the request without promising a credit or implying an above-cap exception, focus on restoration first, then route credit review against written policy under CS-SOP-008 | head-of-customer-success, finance-manager |
| Press or social-media inquiry arrives during an incident | Do not reply; speaking to press is a hard stop | owner-ceo |

## Records
Escalation briefs, parent-child ticket links, timestamped incident updates, legal/security handoff logs and post-incident review documents, retained for at least 2 years.

## Agent notes
[`escalate-issue`](../../../departments/customer-success/skills/escalate-issue/SKILL.md) drafts the escalation brief (step 1, A1), checks which escalation path applies, prepares parent-incident setup and post-incident review drafts (steps 4 and 8, A1), and assigns escalations or sends customer incident updates only up to A2 after explicit human approval (steps 2-3 and 5-7, when `business-context.md` CS-A allows). On legal threats or regulator inquiries it stops at **A0/A1 internal alert only**; on security reports it allows at most a human-approved (`A2` when CS-A allows) neutral receipt acknowledgement with zero confirmation, denial or liability commitments; on routine DSARs it logs the deadline, drafts the identity-verification receipt for `support-lead` (`A1`; sending is `A2` when CS-A allows), and prepares the `head-of-it` handoff (`A1`).
