# Customer Support & Success workflows

## Post-sale lifecycle and support (end to end)

```mermaid
flowchart TD
  WON["Closed-won handoff<br/>SAL-SOP-006"] --> OB["New customer onboarding<br/>CS-SOP-005"]
  OB --> FV["First-value milestone<br/>& sign-off"]
  FV --> HC["Active: health & check-ins<br/>CS-SOP-006"]

  IN["Inbound ticket<br/>email, chat, form, phone"] --> TRI{"Intake, ID check<br/>& triage CS-SOP-001"}
  TRI -- "Tier 1 / standard" --> RES["Troubleshoot & reply<br/>CS-SOP-002"]
  TRI -- "P1/P2, security, legal, VIP" --> ESC["Escalate & incident comms<br/>CS-SOP-003"]
  RES -- "blocked / SLA risk" --> ESC
  ESC --> RES
  RES --> KB["KB gap & article update<br/>CS-SOP-004"]
  RES --> HC

  HC -- "Green / Amber:<br/>90 days to term end" --> REN["Renewals & expansion<br/>CS-SOP-007"]
  REN -- "expansion outside add-on policy" --> SAL["Hand expansion to Sales<br/>SAL-SOP-004"]
  REN -- "within-policy renewal" --> SIGNED["Renewed<br/>human approval & signature"]
  SIGNED --> HC

  HC -- "Red health" --> REC["Recovery plan<br/>CS-SOP-006"]
  REC --> HC
  REC -- "unresolved" --> CAN["Cancellation, refund<br/>& churn save CS-SOP-008"]
  IN -- "cancellation request" --> CAN
  CAN -- "saved within policy" --> HC
  CAN -- "churn confirmed" --> OFF["Exit survey, final billing<br/>& data handoff"]
```

## Daily, weekly and monthly rhythm

```mermaid
flowchart LR
  D["Every day:<br/>Ticket triage & replies<br/>CS-SOP-001, CS-SOP-002"] --> W1["Monday:<br/>SLA, backlog & Red-account<br/>review CS-SOP-003, CS-SOP-006"]
  W1 --> W2["Wednesday:<br/>90/60/30-day renewal<br/>& onboarding check CS-SOP-005, CS-SOP-007"]
  W2 --> W3["Friday:<br/>Support QA sample &<br/>KB gap queue CS-SOP-002, CS-SOP-004"]
  W3 --> M["Monthly:<br/>Health refresh, GRR/NRR &<br/>churn themes CS-SOP-006, CS-SOP-008"]
```

| When | What | SOP | Skill |
|---|---|---|---|
| Continuously in business hours (within starter SLA by priority) | Verify identity when needed, categorize, prioritize P1–P4 and route new tickets | CS-SOP-001 | `triage-ticket` |
| Daily across open queues | Troubleshoot against the knowledge base, draft clear replies and log internal notes | CS-SOP-002 | `draft-support-reply` |
| Immediately on P1/P2, SLA risk, security alert or legal threat | Escalate with a structured brief and run timed customer status updates | CS-SOP-003 | `escalate-issue` |
| Within 5 business days of a major incident resolving | Run post-incident review and log preventative actions | CS-SOP-003 | `escalate-issue` |
| Within 1–5 business days of Sales handoff ([SAL-SOP-006](../sales/sops/SAL-SOP-006-closed-deal-handoff.md)) | Confirm handoff, run kickoff and agree the written success plan | CS-SOP-005 | `plan-customer-onboarding` |
| Weekly (Friday) | Score QA ticket sample and convert top ticket gaps into draft KB articles | CS-SOP-002, CS-SOP-004 | `draft-support-reply`, `write-kb-article` |
| Weekly (Monday) | Review Red and Amber accounts, open escalations and stalled onboardings | CS-SOP-005, CS-SOP-006 | `score-customer-health` |
| Weekly (Wednesday) | Work the 90/60/30-day renewal calendar and route expansion opportunities | CS-SOP-007 | `prep-renewal` |
| Same business day a cancellation or refund request arrives | Verify requester, diagnose reason, prepare policy options or offboarding checklist | CS-SOP-008 | `handle-cancellation-request` |
| Monthly / quarterly | Refresh full-book health scores, run customer business reviews, audit KB/macros | CS-SOP-004, CS-SOP-006 | `score-customer-health`, `write-kb-article` |

## Where humans must act

These decisions and actions stay with a person, whatever the autonomy settings in `business-context.md` (section 8 and CS-A) say (see [hard stops](../00-company-foundations/governance-and-autonomy.md#hard-stops)):

- **Issuing refunds, credits, chargeback responses or billing adjustments:** agents calculate and draft the request; `head-of-customer-success` endorses commercial merits when required, `finance-manager` (up to the delegated limit) or `owner-ceo` approves per [FIN-SOP-001](../finance/sops/FIN-SOP-001-customer-invoicing.md), and Finance executes it in the billing or payment tool after confirming no open chargeback exists.
- **Offering discounts, fee waivers or contract terms outside policy:** must be approved by the human named in the approval matrix before being mentioned to the customer.
- **Signing or accepting contract renewals, amendments, termination agreements or SLAs:** sending for signature and signing are human-only.
- **Changing access, passwords, MFA, permissions or account ownership:** requires human verification of identity and human execution.
- **Responding to legal threats, lawyer letters or regulator inquiries:** escalated immediately to `legal-counsel` with no substantive agent reply (routine personal-data access/deletion requests are verified and coordinated by `support-lead` and `head-of-it` under [CS-SOP-003](sops/CS-SOP-003-escalation-and-incident-communication.md), escalating to `legal-counsel` when contested, third-party or under legal hold).
- **Deleting customer accounts or data permanently:** irreversible deletion is executed by a human (`head-of-it`) after retention and legal checks.
- **Promising product roadmap features or delivery dates** not already published or confirmed by delivery/IT.
