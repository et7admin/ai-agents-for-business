# Customer Support & Success settings
<!-- Paste this section into your business-context.md under "10. Department settings". Leave blanks; agents will ask. -->

## CS-1 Support hours, SLAs and priority rules
- **Support hours and time zone(s):** (e.g., Mon–Fri 09:00–17:00 local time; state whether P1 Critical has 24/7 on-call coverage or runs in business hours only)
- **Starter SLA targets (first response / resolution):** (starter defaults in CS-SOP-001: P1 15 business min [30–60 business min for 1–15 person teams without dedicated on-call] / 4 business hr; P2 60 business min / 8 business hr; P3 4 business hr / 24 business hr; P4 1 business day / 40 business hr)
- **Priority matrix overrides and VIP / strategic account rules:** (any priority overrides to the Impact × Urgency matrix, or accounts bumped one priority level and routed to named contacts)
- **Major-incident update cadence and status channel:** (starter default: every 60 minutes during covered hours for P1; status page URL or customer notice channel)
- **Waiting-on-customer follow-up and auto-close window:** (starter default: 1 follow-up at 3 business days, close as `closed-no-response` without CSAT after 5 more business days)

## CS-2 Identity verification rules
- **Verification before sharing account data or acting on account changes:** (a sender email matching the CRM is never verification; require an authenticated product/portal session, a reply from the verified address on file to a code or link you send, or a callback to a phone number already on file)
- **High-risk verification (contact/role changes, access/MFA resets, ownership transfers, cancellations, billing/bank inquiries):** (starter rule: require an authenticated admin session or an out-of-band callback to an existing authorized contact/phone number already on file before the request arrived; humans execute access changes)
- **Lighter check to stop a renewal or the next charge only:** (starter rule: allowed when the customer has no portal and one call has failed; a yes from the authorized contact's address on file, in a new message that you started, is enough. Write "not allowed" if you want the full check every time)

## CS-3 Customer lifecycle, onboarding and health scoring
- **Customer lifecycle stage mapping (in our CRM / CS tool):** (how your tool's stage names map to `1 Handoff received`, `2 Onboarding`, `3 Active`, `4 Renewal window`, `5 At risk / Save`, `Renewed / Churned`)
- **Onboarding milestones and first-value milestone per offer:** (observable customer result and target days from handoff, e.g., under 14 days for standard SMB setups, under 30 days for guided implementations)
- **Health score weights:** (starter defaults in CS-SOP-006: Usage 35%, Support 20%, Sentiment & outcomes 20%, Payment 15%, Stakeholders 10%)
- **Hard Red override windows and silence cap:** (starter defaults: near-zero usage over 30 days, stalled onboarding 14+ business days, open P1/P2 escalation, executive complaint, invoice 30+ days past due, lost champion or economic buyer, or active cancellation signal, forces Red; silence threshold [default 60 days, or one check-in cycle if no silence threshold is set] caps missing usage/sentiment at 50 Amber)
- **Check-in and QBR cadence by segment:** (e.g., quarterly live review for managed accounts, semiannual or pooled check-in for SMB)

## CS-4 Renewals, refunds, credits and save offers
- **Renewal pricing, uplift and expansion add-on rules:** (standard renewal uplift %, discount approval tier thresholds *X%* and *Y%*, and which seat/volume add-ons CSMs close vs hand to Sales)
- **Auto-renewal advance notice window:** (contractual and statutory reminder days before an automatic renewal locks in; align with section 9)
- **Refund and service-credit policy and approval limits:** (eligibility rules for refunds/SLA credits, and `finance-manager`'s delegated credit approval limit under FIN-SOP-001 above which `owner-ceo` approves)
- **Pre-approved churn-save options:** (which CS-SOP-008 levers are enabled: free guided re-onboarding sprint, plan/seat right-sizing, 1–2 month temporary pause, billing cadence switch)

## CS-A Autonomy raises
| Action (SOP step) | Allowed autonomy (default A1) | Max allowed by the SOP | Approver |
|---|---|---|---|
| Log raw inbound request as a `New` ticket (CS-SOP-001 step 1) | A1 | A3 |  |
| Route triaged ticket, send first response / verification challenge, or post P1/VIP alert (CS-SOP-001 steps 6–8) | A1 | A2 |  |
| Save structured internal ticket notes or close confirmed `Resolved` tickets (CS-SOP-002 steps 5, 7) | A1 | A3 |  |
| Send customer support replies and update ticket status (CS-SOP-002 step 6) | A1 | A2 |  |
| Assign escalations and send approved customer incident updates (CS-SOP-003 steps 2–3, 5–7) | A1 | A2 |  |
| Publish, update or archive knowledge base articles (CS-SOP-004 steps 5–6) | A1 | A2 |  |
| Send onboarding kickoff invites, Success Plans and sign-off emails (CS-SOP-005 steps 3, 5, 8) | A1 | A2 |  |
| Log completed onboarding milestones in CRM or project tracker (CS-SOP-005 step 6) | A1 | A3 |  |
| Save monthly customer health snapshots in CRM (CS-SOP-006 step 3) | A1 | A3 |  |
| Send check-in / QBR agendas, follow-ups and advocacy/expansion handoffs (CS-SOP-006 steps 6–7) | A1 | A2 |  |
| Send within-policy renewal notices/proposals, Sales expansion briefs and close notifications (CS-SOP-007 steps 6–8) | A1 | A2 |  |
| Send approved save replies, offboarding confirmations and exit surveys (CS-SOP-008 steps 5–7) | A1 | A2 |  |
