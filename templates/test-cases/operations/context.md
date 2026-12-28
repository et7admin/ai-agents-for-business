# Business context: Northwind Supply operations (fictional)

A filled-in example of [`business-context.md`](../../business-context.md) and its [Operations settings](../../business-context/operations.md) for the [operations starter test cases](README.md). Every company, person, number, date and rule is made up.

**For the test:** today is **Tuesday, 9 June 2026**, unless the case gives another date. No connectors are available. When a case shows records, treat them as everything the search returned. A missing record means the fact is unverified.

Use the company calendar.

## 1. Company
- **Legal entity:** Northwind Supply LLC
- **Postal address and site:** 100 Example Street, Albany, NY 12207, USA (single site: office and main packaging warehouse)
- **What we do:** we supply packaging materials and keep customers' packaging stock at the right level.
- **Headcount:** 48
- **Working hours:** Monday to Friday, 8:00 to 17:00, US Eastern
- **Company holidays in 2026 that affect these cases:** Monday 25 May, Friday 19 June, Friday 3 July. They aren't business days.
- **Where our customers are:** New York, New Jersey, Connecticut, Pennsylvania, Massachusetts
- **Currency and fiscal year:** USD, starts 1 January

## 2. What we sell

| Offer | Price | What's included and billing |
|---|---|---|
| Essentials Supply Plan | $1,500 a month | Monthly delivery of standard boxes, tape and wrap, up to one site. Billed monthly in advance |
| Managed Replenishment | $3,500 a month for the first site, plus $1,000 a month for each extra site | Weekly on-site stock count and restock. Billed monthly in advance |
| Replenishment setup | $2,500 once per site | Required with Managed Replenishment. Takes about 3 weeks. Invoiced on signature |
| Packaging Line Audit | $4,800 once | 3-week review with a written report. Invoiced on signature |

- **Payment and contract terms:** Net 30 (30 calendar days after invoice date). 12 or 24 months. Renews for 12 months unless either side gives 60 days' notice. Monthly fees start on the first weekly count or delivery (setup comes before it) and bill monthly ahead. Standard contracts have no deemed-acceptance clause unless written in a signed SOW.
- **Commercial approvals:** list price needs no approval. Discounts apply to monthly fees only, never setup or the audit: up to 10%, Marcus Webb (`sales-manager`); above 10% to 20%, Dana Brooks (`head-of-sales`); above 20% or free work, Priya Nair (`owner-ceo`). Non-standard payment terms: Grace Lin (`finance-manager`). Contract wording changes: `legal-counsel`. Proposals and commercial change orders stay valid for 30 days.
- **We don't sell:** hazardous-materials packaging, machine repair, packing labor, custom-printed boxes, freight.

## 5. Voice and tone
Plain, friendly and brief. No hype. Sign off with "Thanks," then the sender's name and "Northwind Supply".

## 6. Team and roles

| Role | Person | Reports to |
|---|---|---|
| owner-ceo and head-of-people | Priya Nair | |
| head-of-operations | Raj Patel | Priya Nair |
| head-of-customer-success | Claire Dawson | Priya Nair |
| operations-coordinator | Devon Park | Raj Patel |
| project-manager | Lucia Moreno | Raj Patel |
| procurement-specialist | Mia Torres | Raj Patel |
| warehouse-lead (deputy safety lead, second counter, primary receiver) | Carlos Vega | Raj Patel |
| onboarding-specialist | Aisha Khan | Raj Patel |
| customer-success-manager | Ben Ortiz | Raj Patel |
| finance-manager | Grace Lin | Priya Nair |
| bookkeeper and accounts-receivable-specialist | Nadia Flores | Grace Lin |
| accounts-payable-specialist | Tom Becker | Grace Lin |
| external-accountant | Helen Cho, Cho & Reed CPAs (helen@choreed.example) | |
| head-of-sales and head-of-marketing | Dana Brooks | Priya Nair |
| sales-manager | Marcus Webb | Dana Brooks |
| account-executive | Jordan Lee (NY, CT, MA) and Elena Ruiz (NJ, PA) | Marcus Webb |
| sales-development-rep | Sam Carter | Marcus Webb |
| solutions-engineer | Theo Grant | Dana Brooks |
| sales-operations | Kim Osei | Dana Brooks |
| head-of-it and security-lead | Omar Haddad | Priya Nair |
| hr-generalist | Hannah Weiss | Priya Nair |
| legal-counsel | Outside counsel, reached through Priya Nair | |

- **`line-manager`:** Priya Nair, Raj Patel, Grace Lin, Dana Brooks, Marcus Webb, and Omar Haddad. **`employee`:** all 48 staff.
- **Budget owners:** Raj Patel for stock, delivery, repairs and warehouse staff. Dana Brooks for sales and marketing. Omar Haddad for software. Grace Lin for everything else.
- **Strategic accounts:** Harrowgate Foods and Bluepeak Fulfillment.
- **Customer kickoff:** Customer Success (Aisha Khan and Ben Ortiz) leads the single customer kickoff (`CS-SOP-005`). Operations never sends a separate customer kickoff invite.

## 7. Tools we use
No tools are connected to agents.
- **Projects and routine facilities tickets:** Asana ("Facilities & Maintenance" board is for routine P2 and P3 tickets only; never injuries or near misses).
- **Time and capacity:** Harvest. **Inventory:** Zoho Inventory. **CRM:** HubSpot.
- **Purchasing and accounting:** QuickBooks Online (Finance-owned; supplier bank details live here only) and `Operations/Procurement-Tracker.xlsx` in Google Drive.
- **Documents, SOPs and shared registers:** Google Drive (`Operations/`). **Email, calendar and chat:** Google Workspace and Slack.

## 8. Approval limits and autonomy
A1 is the highest live setting. The agent can prepare drafts. A person sends or applies them. Steps marked A0 in an SOP stay at A0, including human decisions, approvals and filings.

## 9. Compliance notes
- **Never put into an AI tool:** full bank account or card numbers, ID documents, health information (including medical details from workplace injuries).
- **Security and privacy:** software, hardware and suppliers holding company or customer data need `head-of-it` clearance (`IT-SOP-008`) from Omar Haddad and a written DPA reviewed by `legal-counsel`. Report suspected data or security incidents at once to Omar Haddad and `legal-counsel`.
- **Employment (US / New York):** non-exempt staff follow FLSA and New York labor law: 1.5x overtime pay above 40 hours a week, a 30-minute unpaid meal break on shifts over 6 hours, and at least 24 consecutive hours of rest per calendar week. Individual contractors need written classification clearance from Hannah Weiss (`hr-generalist`) and `legal-counsel` before starting work.
- **Workplace safety (US federal OSHA):** report a work-related fatality within 8 hours, and an in-patient hospitalization, amputation or loss of an eye within 24 hours. Raj Patel and Priya Nair, with `legal-counsel`, make all reporting decisions and filings.
- **Record retention:** financial, PO and stock write-off records 7 years; safety and OSHA logs 5 years; quality and CAPA records 3 years; weekly capacity snapshots 12 months.

## 10. Operations settings

### OPS-1 Purchasing and spend limits
- **Purchasing spend tiers (full initial contract term, including setup and shipping):**
  - **Tier 1 (up to $500):** 1 written price or catalog listing. Approver: `line-manager` or Raj Patel. No PO needed.
  - **Tier 2 (above $500 to $5,000):** at least 2 written quotes; PO required. Approver: Raj Patel (or the budget owner for non-Operations budgets).
  - **Tier 3 (above $5,000 to $20,000):** at least 3 written quotes; PO required. Approver: Raj Patel (or the budget owner) plus Grace Lin.
  - **Above Tier 3 (above $20,000) or any new multi-year commitment:** at least 3 written quotes plus business case. Approver: Priya Nair with Grace Lin.
  - **Unbudgeted spend (matches Finance):** up to $20,000, the budget owner plus Grace Lin; above $20,000, Priya Nair with Grace Lin.
- **Other buying rules:** no self-approval (if Raj Patel requests, Grace Lin approves up to $20,000 and Priya Nair above $20,000). Sole-source purchases need written justification and approval one tier higher. Emergency make-safe purchases need verbal plus written approval from Raj Patel or Priya Nair, with the full PO logged within 1 business day. Carlos Vega or the requester confirms receipt, never Mia Torres. Standard PO cycle time target: under 16 business hours for approved suppliers.
- **Standing PO exemptions and card rules:** purchases up to $500 (company card allowed up to $500; receipts due within 7 days) and services under a signed contract (rent, utilities, insurance, taxes). Finance PO-match tolerance is ±2% or $50, whichever is smaller.

### OPS-2 Approved suppliers and renewals
- **Approved supplier register:** `Operations/Approved-Supplier-Register.xlsx` in Google Drive (operational fields only; bank details live in QuickBooks Online under Finance only).
- **Active rate-card suppliers (reviewed within 12 months; eligible for call-off POs without fresh quotes, normal spend approval still applies):**
  - **Maple Fiber Ltd:** corrugated boxes and kraft liners; bills in CAD; Critical; rate card reviewed Jan 2026; contract ends 31 Dec 2026, 60-day notice deadline 1 Nov 2026.
  - **Hudson Tape & Film Inc.:** stretch wrap, tape and strapping; USD; Standard; rate card reviewed Mar 2026; contract ends 31 Mar 2027, 60-day notice deadline 30 Jan 2027.
  - **Capital Valley Mechanical LLC:** HVAC, plumbing and warehouse electrical maintenance; USD; Standard; COI current through 31 Dec 2026; rate card reviewed Feb 2026.
- **Pre-renewal review lead time:** 60 to 90 days before the contract notice deadline (Omar Haddad joins for software under `IT-SOP-008`). **Rate-card review interval:** 12 months.
- **Minimum insurance cover (site, field or professional suppliers):** $1,000,000 per occurrence / $2,000,000 aggregate general liability, statutory workers' compensation, plus $1,000,000 commercial auto (field/delivery) or $1,000,000 professional liability (consultants/auditors).
- **Bank details:** Operations never accepts or updates them. Tom Becker confirms by calling an independently sourced number, Grace Lin reviews in writing, and Priya Nair releases supplier payments on Thursdays.

### OPS-3 Delivery stages and capacity planning
- **Capacity unit and workweek:** hours per week; 40 hours for full-time staff (8 hours a day). Fixed non-delivery management split: Lucia Moreno and Carlos Vega each reserve 4 hours a week (36 available delivery hours in a 5-day week); other delivery and field staff have 0 fixed split.
- **Utilization target band:** 75% to 85% of available delivery hours (flag idle below 50%; escalate sustained >90% for 3+ weeks). Field jobs include actual drive time plus 30 minutes for site sign-in, setup and pack-down.
- **Sales kickoff and delivery lead times:** internal intake within 1 business day; customer kickoff within 5 business days of handoff; setup and audit take 3 weeks from kickoff.
- **Overtime limits:** Raj Patel approves all overtime in advance (with Grace Lin if unbudgeted). Non-exempt caps: 10 overtime hours a week (50 total hours a week max) and 10 hours a day max.
- **Asana stage mapping:** `New Handoff` = `1 Intake`, `Scoping & Scheduled` = `2 Planned`, `In Delivery` = `3 Active`, `Ready for Sign-off` = `4 Acceptance`, `Complete` = `Closed complete`, `Paused / Cancelled` = `On hold / Cancelled`.
- **Weekly cadence and RAG:** capacity check Monday morning; project status updates due Monday 16:00; weekly ops review Tuesday 10:00 US Eastern. Starter RAG rules apply. Assess change requests within 1 business day.

### OPS-4 Inventory and reordering
- **Holds physical stock:** yes, packaging materials. **Ledger and site:** Zoho Inventory; Albany Main Warehouse (100 Example Street, aisles A to D).
- **ABC counts and tolerances:** Class A monthly (±1%, or 0 units on high-value dispensers); Class B quarterly (±3%); Class C semiannually (±5%). Blind counts only. Devon Park counts; Carlos Vega runs independent recounts outside tolerance.
- **Reordering:** weekly every Monday, so 7 days between checks, all in calendar days (same day for stock-outs) using `OPS-SOP-006` formulas; reorder points refreshed quarterly; dead/slow stock reviewed quarterly at 180+ days zero movement.
- **Stock write-off co-approval:** Raj Patel up to $500; above $500, Grace Lin co-approves with Raj Patel. Counters never approve write-offs for bins they counted.

### OPS-5 Workplace health, safety and facilities
- **Workplace safety leads (Albany Office & Warehouse):** Primary: Raj Patel (`head-of-operations`), `555-0142`. On-site deputy: Carlos Vega (`warehouse-lead`), `555-0148`. Executive escalation: Priya Nair (`owner-ceo`), `555-0101`. HR escalation: Hannah Weiss (`hr-generalist`), `555-0118`.
- **Emergency and building management:** Emergency services: `911`. Gas/utility emergency: `555-0199` (call 911 first if active danger). Building management: Albany Commercial Properties, `555-0190`, `maintenance@albanycommercial.example` (landlord owns roof, exterior locks, main power/water and parking lot; Northwind owns interior fixtures, racks and equipment).
- **Restricted safety incident log:** `HR-Safety-Restricted/Safety-Incident-Log.xlsx` in Google Drive (Raj Patel, Hannah Weiss and Priya Nair only; never Asana or Slack).
- **Facilities SLA overrides:** none. Use `OPS-SOP-008` starter targets (P1 1h / same day, P2 1d / 5d, P3 1d / 3d).
- **Quality and CAPA defaults (`OPS-SOP-007`):** second-person check on deliverables (Devon Park or Theo Grant checks Lucia Moreno's work); CAPA verification at 30 days or next 3 deliveries; overdue escalation at 5 business days.

### OPS-A Autonomy raises
None. Every step in the `OPS-A` table stays at **A1**.
