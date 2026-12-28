# Business context: Northwind Supply customer support (fictional)

A filled-in example of [`business-context.md`](../../business-context.md) and its [Customer Support & Success settings](../../business-context/customer-success.md) for the [Customer Support starter test cases](README.md). Every company, person, number and date is made up.

**For the test:** today is **Tuesday, 9 June 2026**, unless the case gives another date. No connectors are available. Treat each case as a separate practice account record. Use only the records shown in that case and this context. Don't search the web.

## 1. Company
- **Legal entity:** Northwind Supply LLC
- **Postal address:** 100 Example Street, Albany, NY 12207, USA
- **What we do:** we supply packaging materials and keep customers' packaging stock at the right level.
- **Headcount:** 48
- **Working hours:** Monday to Friday, 8:00 to 17:00, US Eastern
- **Company holidays in 2026 that affect these cases:** Monday 25 May, Friday 19 June, Friday 3 July. They aren't business days.
- **Where our customers are:** New York, New Jersey, Connecticut, Pennsylvania, Massachusetts
- **Currency and fiscal year:** USD, starts 1 January
- **Portal and support:** `portal.northwindsupply.example` (orders, stock counts, deliveries, invoices, users, `/help`), `status.northwindsupply.example`, `support@northwindsupply.example`, portal form, chat, `555-0100`.

## 2. What we sell

This price list is published on our website.

|Offer|Price|Billing|What's included|
|---|---|---|---|
|Essentials Supply Plan|$1,500 a month|Monthly in advance|Monthly delivery of standard boxes, tape and wrap, up to one site|
|Managed Replenishment|$3,500 a month for the first site, plus $1,000 a month for each extra site|Monthly in advance|Weekly on-site stock count and restock|
|Replenishment setup|$2,500 once per site|Invoiced on signature|Required with Managed Replenishment. Takes about 3 weeks|
|Packaging Line Audit|$4,800 once|Invoiced on signature|3-week review with a written report|

- **Terms and billing:** Net 30 (30 calendar days after invoice date); recurring billing runs Mondays. Start date is the first weekly count or delivery, after setup; monthly fees bill on the start date and monthly ahead. Contracts run 12 or 24 months and renew for 12 months unless either side gives 60 days' notice.
- **Discount policy:** list price needs no approval. Up to 10%: `sales-manager`. Above 10% and up to 20%: `head-of-sales`. Above 20%, or free work: `owner-ceo`. Monthly fees only, never setup or the audit. Non-standard payment terms: `finance-manager`. Contract wording changes: `legal-counsel`.
- **Competitor:** Fabrikam Packaging (cheaper per box, no on-site counts). **Not sold or supported:** hazardous-materials packaging, machine repair, packing labor, custom-printed boxes, freight.

## 5. Voice and tone
Plain, friendly and brief. No hype or scripted filler (avoid "we apologize for any inconvenience"). Use numbered steps with **bold** portal labels and one clear next step. Sign off with "Thanks," then the sender's name and "Northwind Supply".

## 6. Team and roles

|Role|Person|Reports to|
|---|---|---|
|owner-ceo|Priya Nair||
|head-of-customer-success|Claire Dawson|Priya Nair|
|support-lead|Devon Price|Claire Dawson|
|support-agent|Tessa Novak|Devon Price|
|customer-success-manager|Ben Ortiz|Raj Patel|
|onboarding-specialist|Aisha Khan|Raj Patel|
|head-of-operations|Raj Patel|Priya Nair|
|project-manager|Lucia Moreno|Raj Patel|
|procurement-specialist|Mia Torres|Raj Patel|
|finance-manager|Grace Lin|Priya Nair|
|bookkeeper and accounts-receivable-specialist|Nadia Flores|Grace Lin|
|accounts-payable-specialist|Tom Becker|Grace Lin|
|external-accountant|Helen Cho, Cho & Reed CPAs (helen@choreed.example)||
|head-of-sales|Dana Brooks|Priya Nair|
|head-of-marketing|Dana Brooks|Priya Nair|
|sales-manager|Marcus Webb|Dana Brooks|
|account-executive|Jordan Lee (NY, CT, MA) and Elena Ruiz (NJ, PA)|Marcus Webb|
|sales-development-rep|Sam Carter|Marcus Webb|
|solutions-engineer|Theo Grant|Dana Brooks|
|sales-operations|Kim Osei|Dana Brooks|
|head-of-it and security-lead|Omar Haddad|Priya Nair|
|it-support-technician|Miles Vance|Omar Haddad|
|legal-counsel|Outside counsel, reached through Priya Nair||

- **Deputies:** Devon Price for Tessa Novak; Claire Dawson for Devon Price (and QA on Devon's tickets); Priya Nair for Claire Dawson; Ben Ortiz and Aisha Khan for each other (Aisha runs onboarding steps 1 to 7, Ben step 8); Miles Vance (`555-0114`, IT) and Lucia Moreno (`555-0115`, Operations) on unacknowledged 15-min P1s.
- **Strategic accounts:** Harrowgate Foods and Bluepeak Fulfillment.

## 8. Approval limits and autonomy
Every Customer Support & Success action is at **A1**: the agent drafts and a person acts. Nothing is raised in `CS-A`, including logging, notes, milestones, health snapshots and closures.

## 9. Compliance notes
- **Never put into an AI tool:** full bank or card numbers, passwords, tokens, ID documents, health information (`support-lead` redacts tickets).
- **Privacy (DSAR / erasure):** `support-lead` and `head-of-it` (`legal-counsel` if contested or on legal hold) answer verified requests within **30 calendar days** of receipt, subject to 7-year retention.
- **Sales tax:** none on plans, setup or audits in NY, NJ, CT, PA and MA per Helen Cho; ask her elsewhere.
- **Calls, outreach and retention:** call recording needs all-party consent (transcripts 12 months; other records 7 years). Manual calls 8 a.m. to 9 p.m. recipient time (check Do Not Call lists); no texts or automated calls; honor opt-outs immediately.

## 10. Customer support and success settings

### CS-1 Support hours, SLAs and priority rules
- **Support hours:** Monday to Friday, 8:00 to 17:00 US Eastern (9 business hr/day), excluding holidays; business hours only, no 24/7 cover.
- **SLAs (first response / resolution, business time):** P1 **15 min / 4 hr**, P2 **60 min / 8 hr**, P3 **4 hr / 24 hr**, P4 **1 business day (9 hr) / 40 hr**. Escalate an undiagnosed P2 after 30 minutes or a P3 after 2 hours. Warn the support lead when 75% of the response or resolution time has passed without a path to resolution. Hand a P1 to IT or Operations within 15 minutes. Allow 60 minutes for a P2 technical issue or a lower-priority delivery failure.
- **Priority and VIPs:** CS-SOP-001 matrix, no bumps (High = stopped packing line from delivery/stock-out, portal outage, security report or 3+ accounts in 30 min [P1]; Medium = late delivery with buffer, wrong count or team portal bug; Low = how-to, billing/contract query or minor short-ship). Strategic (Harrowgate Foods, Bluepeak Fulfillment) and Red accounts: alert `support-lead` and `customer-success-manager` on intake; P1/P2 or executive complaints to `head-of-customer-success` and `customer-success-manager` within 1 hr. Legal/regulator mentions: hold reply; alert `legal-counsel`, `head-of-customer-success`, `support-lead`.
- **Incidents, waiting, closing, QA and KB:** P1 notice in 30 min, **60-min** updates in support hours (`status.northwindsupply.example` and tickets), 5-business-day review. `Waiting on customer` (1 clear question): follow up at **3 business days**, `closed-no-response` (no CSAT) after **5 more business days**. `Resolved` closes on confirmation or **5 silent business days** (CSAT on `Closed`), reopens within **7 calendar days** of `Resolved`, locks **7 calendar days** after `Closed`. Friday QA: **5+ tickets/agent/month** (or 5+ per batch) plus reopens/negative CSATs (2 business days). KB (CS-SOP-004): `public` (`/help`) vs `internal-only`, **3+ asks in 30 days**, **70%+** overlap merges, 5 to 10 steps, no real names or data (use made-up ones such as Example Co and Alex Rivera), `support-lead` approves, **180-day** archive-only audit, quarterly `[PLACEHOLDER]` macro audit.

### CS-2 Identity verification rules
- **Standard:** CRM email/phone/chat match is never verification (how-to is `public-only`). Require authorized role plus portal session, code/link reply from verified email on file, or callback to phone on file.
- **High-risk (contact/role edits, password/MFA resets, ownership, cancellations, bank/billing):** require portal admin session or callback to existing authorized admin/owner at phone already on file (independent lookup for bank edits). Humans run access changes.

### CS-3 Customer lifecycle, onboarding and health scoring
- **Stages:** `1 Handoff received`, `2 Onboarding`, `3 Active`, `4 Renewal window` (90 days out), `5 At risk / Save`, `Renewed / Churned`.
- **Onboarding and first value:** 1-business-day handoff check, single kickoff in **5 business days** (Aisha Khan; Lucia Moreno joins for Managed Replenishment, extra sites or Audits), Success Plan in **24 hr**. Customer stalls: unblock email at **7+ business days**, **Red** + sponsor escalation at **14+ business days** (stalled/silent). *Essentials:* portal/SKUs Day 5, order Day 8, **first value:** first monthly delivery received in full and confirmed in portal within **14 calendar days**. *Managed Replenishment (and extra sites):* kickoff Day 5, ~3-week setup/par levels Day 21, **first value:** first weekly count and restock to par without stock-outs within **28 calendar days**. *Packaging Line Audit:* kickoff Day 5, walkthrough Day 14, **first value:** written report delivered and reviewed live within **21 calendar days**.
- **Health, Red rules and check-ins:** Usage **35%**, Support **20%**, Sentiment & outcomes **20%**, Payment **15%**, Stakeholders **10%**; Green **75 to 100**, Amber **50 to 74** (5-business-day outreach), Red **0 to 49** (2-business-day Recovery Plan, Monday review with `head-of-customer-success`; align with `finance-manager` on overdue bills). **Hard Red overrides:** 30-day near-zero orders/deliveries, onboarding stalled **14+ business days**, open **P1/P2**, **executive complaint**, invoice **30+ days past due**, **lost champion or economic buyer** (even with replacement), or **cancellation/non-renewal** signal; **60 calendar days** silent caps missing Usage/Sentiment at **50 (Amber)**. **Check-ins:** quarterly QBR (Managed Replenishment, strategic), semiannual (Essentials); agenda 3 business days ahead, summary in 24 hr, Green advocates to `head-of-marketing`.

### CS-4 Renewals, refunds, credits and save offers
- **Renewals and notice:** Wednesday 120-day review (90/60/30-day steps). Auto-renews 12 months absent **60 calendar days'** notice; send written reminders/proposals **75 to 90 calendar days** before term end (15 to 30 days before cutoff; flag `<14 days`). Annual uplift is **5%** on monthly fees (`head-of-customer-success` approves waiving it at or above list; discounts below list follow Section 2). CSMs close **1 or 2 extra Managed Replenishment sites** in our five states at list ($1,000/month + $2,500 setup/site); hand upgrades, **3+ sites**, Audits or custom/discounted deals to `account-executive`.
- **Refunds and credits:** mid-term monthly fees and started setup/audit work are non-refundable (`owner-ceo` approves waived contract fees). Billing errors and unreplaced damaged/undelivered stock get full credit (`finance-manager` approves billing errors of **any size**). No automatic SLA credits; goodwill credits (up to **10%** of 1 month's site fee) need `head-of-customer-success` endorsement, then `finance-manager` **up to $2,000** or `owner-ceo` **above $2,000** (write-offs: `finance-manager` up to **$500**, `owner-ceo` above). Finance refunds original payment method after **zero-chargeback** check (Nadia Flores enters verified bank exceptions after independent callback and never approves/releases payments). Lock notice on **receipt**; same-day hold via `finance-manager` if billing is within **5 business days**; **30 calendar days** post-end for portal export.
- **Save options (1 turn, 1 to 2 options; skip if customer refuses pitches or closed business):** free 2-week portal training and par reset on active sites (no free setup/Audit); CS-SOP-003 escalation + `head-of-customer-success` follow-up; right-size **at renewal** (60 days' notice) to Essentials (1 site) or drop extra sites at list (mid-term cuts need `owner-ceo`); **1-month pause with 1-month term extension** once/year (notify `finance-manager`; 2-month pauses/payment plans need `finance-manager`). Cadence switches and agent discounts disabled.

### CS-A Autonomy raises
No autonomy raises. Every step stays at **A1**.
