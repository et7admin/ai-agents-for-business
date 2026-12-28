# Business context: Northwind Supply HR (fictional)

A filled-in example of [`business-context.md`](../../business-context.md) and its [HR settings](../../business-context/hr.md) for the [HR starter test cases](README.md). Every company, person, number, date and rule is made up.

**For the test:** today is **Tuesday, 9 June 2026**, unless the case gives another date. No connectors are available. Each case stands alone. When a case shows records, treat them as everything the search returned. Use only the facts needed for that case. Ask for a missing fact or leave a placeholder. Never request a restricted file when a single approved value will do.

**Dates:** Where the policy leaves the counting convention open, accept a consistent count starting on the event date or the following day. For advance notice, accept either full business days between dates or business days through the start date. An answer can simply say whether notice is sufficient when both counts give the same decision. Apply holidays to business days and use calendar days for onboarding milestones.

## 1. Company
- **Legal entity:** Northwind Supply LLC
- **Postal address:** 100 Example Street, Albany, NY 12207, USA
- **Website:** northwindsupply.example
- **What we do:** we supply packaging materials and keep customers' packaging stock at the right level.
- **Headcount:** 48 (all staff work in New York State)
- **Working hours:** Monday to Friday, 8:00 to 17:00, US Eastern
- **Company holidays in 2026 that affect these cases:** Monday 25 May, Friday 19 June, Friday 3 July. They aren't business days. (Full 10-day list in HR-2.)
- **Currency and fiscal year:** USD, starts 1 January

## 2. What we sell

| Offer | Price | Billing |
|---|---|---|
| Essentials Supply Plan | $1,500 a month | Monthly in advance |
| Managed Replenishment | $3,500 a month for the first site, plus $1,000 a month for each extra site | Monthly in advance |
| Replenishment setup | $2,500 once per site | Invoiced on signature |
| Packaging Line Audit | $4,800 once | Invoiced on signature |

- **Terms and territory:** Net 30 payment terms. 12 or 24 month contracts, renewing for 12 months with 60 days' notice. Customers are in NY, NJ, CT, PA and MA.

## 5. Voice and tone
Plain, friendly and brief. Sign off with "Thanks," then the sender's name and "Northwind Supply".

## 6. Team and roles

| Role | Person | Reports to |
|---|---|---|
| owner-ceo and head-of-people | Priya Nair | |
| hr-generalist and payroll-administrator | Hannah Weiss | Priya Nair |
| recruiter | Claire Bennett (also backs up Hannah Weiss on routine HR admin) | Priya Nair |
| finance-manager | Grace Lin | Priya Nair |
| bookkeeper and accounts-receivable-specialist | Nadia Flores (backs up payroll prep if Hannah Weiss is out) | Grace Lin |
| accounts-payable-specialist | Tom Becker | Grace Lin |
| external-accountant | Helen Cho, Cho & Reed CPAs (helen@choreed.example) | |
| head-of-operations | Raj Patel (line manager of Mia Torres, Lucia Moreno, Aisha Khan, Ben Ortiz and the warehouse team, including Marco Silva; on-site safety lead) | Priya Nair |
| procurement-specialist | Mia Torres | Raj Patel |
| project-manager | Lucia Moreno | Raj Patel |
| onboarding-specialist | Aisha Khan | Raj Patel |
| customer-success-manager | Ben Ortiz | Raj Patel |
| head-of-sales | Dana Brooks | Priya Nair |
| sales-manager | Marcus Webb | Dana Brooks |
| account-executive | Jordan Lee (NY, CT, MA) and Elena Ruiz (NJ, PA) | Marcus Webb |
| sales-development-rep | Sam Carter | Marcus Webb |
| solutions-engineer | Theo Grant | Dana Brooks |
| sales-operations | Kim Osei | Dana Brooks |
| head-of-it and security-lead | Omar Haddad | Priya Nair |
| legal-counsel | Outside counsel, reached through Priya Nair. Independent employment counsel: David Morales (see HR-2). | |

- **Line managers:** Priya Nair, Grace Lin, Raj Patel, Dana Brooks, Marcus Webb and Omar Haddad.

## 7. Tools we use
No connectors are active for agents.
- **HR system (HRIS) and ATS:** BambooHR (includes MFA-protected employee self-service for tax, bank and emergency details)
- **Payroll:** Gusto
- **Email, calendar, SSO, devices and documents:** Google Workspace (Gmail, Calendar, Drive, SSO and device management)
- **Chat:** Slack
- **E-signature:** DocuSign
- **Background checks:** Beacon Screening
- **Other company tools:** HubSpot (CRM), QuickBooks Online (accounting)

## 8. Approval limits and autonomy
Every HR action is at **A1**: the agent drafts and a person acts. Nothing has been raised to A2 or A3 (`HR-A`), including ATS logging.
- **Headcount and pay ceilings:** Grace Lin checks budget and peers; Priya Nair approves.
- **Job descriptions, screening criteria, panels and in-band standard offers:** Priya Nair.
- **Out-of-band offers (base, bonus or sign-on):** Grace Lin and Priya Nair. **Non-standard employment terms:** outside counsel and Priya Nair.
- **Individual-contractor classification (`HR-SOP-001` step 9):** Priya Nair with outside counsel before Operations sets up the supplier.
- **Promotions, role or manager moves, pay changes and handbook updates:** Priya Nair (Grace Lin checks budget; outside counsel reviews handbook edits).
- **Routine PTO:** the employee's `line-manager`. **Statutory or extended leave:** Priya Nair with outside counsel.
- **Payroll runs:** Hannah Weiss prepares; Grace Lin reviews, approves and submits. Priya Nair approves and submits if Grace is out or for any item affecting Grace.
- **Staff expense limits (matching Finance):** client meals $75 a person, travel meals $60 a day, hotels $220 a night before tax, economy flights only, mileage $0.65 a mile, lost-receipt declaration up to $75. Submit within 7 days; stale after 60 days.

## 9. Compliance notes
- **Never put into an AI tool:** full bank account or routing numbers, card numbers, government ID documents, Social Security numbers, tax forms, medical records, health information, background-check reports, or restricted pay and complaint files (`HR-R`).
- **Work location:** all staff work in New York State.
- **Call recording:** only with everyone's explicit consent; keep transcripts for 12 months. Never record confidential medical or complaint calls.
- **Privacy and safety:** Priya Nair owns privacy and data requests (with Omar Haddad on security). Raj Patel is on-site safety lead under federal OSHA and New York workplace safety rules.

## 10. HR settings

### HR-1 Hiring and applicant tracking
- **Eligible hiring and payroll locations:** New York State only (no payroll registration or EOR outside NY). Warehouse and operations roles are on-site in Albany, NY. Office, finance, HR, IT and sales roles are hybrid in Albany (3 days on-site, 2 days remote) or NY-state remote; field account executives travel across NY, NJ, CT, PA and MA while employed in NY.
- **ATS stages:** standard 7 stages (`1 Open requisition`, `2 Applied / Sourced`, `3 Screen`, `4 Interview`, `5 Offer`, `Hired`, `Closed - not selected / withdrawn`).
- **Pay-range disclosure and benefits summary:** approved pay ranges appear on every job posting; never ask salary history. Standard hours: 40 a week, M-F 8:00 to 17:00 Eastern. Benefits shown to candidates: 15 days PTO, 7 paid sick days, 10 paid holidays, health/dental/vision (company pays 80% of employee premium, starts first of month after 30 days) and 401(k) with 3% match after 90 days. Standard hiring flow (3 to 4 weeks): 25-minute recruiter screen, 2 to 3 structured interviews (optional exercise, usually 45 to 60 minutes, with shorter exercises allowed and a 60-minute maximum. Never assign unpaid live work), consented references and written offer.
- **Approved templates:** Google Drive `HR/Approved-Templates/NY-2026/` (reviewed by counsel Jan 2026): `NY-Offer-Letter-Exempt.docx`, `NY-Offer-Letter-NonExempt.docx` (includes NY pay notice), `NY-At-Will-Employment-Agreement.docx` and `NY-Confidentiality-and-IP-Agreement.docx`. Offers are valid for 5 business days.
- **References and background checks:** 2 professional references after explicit written consent (current employer only after a conditional offer and explicit consent). Post-offer checks via Beacon Screening follow federal FCRA disclosure, written authorization and pre-adverse-action rules plus NY Article 23-A: criminal checks for Finance, Operations/Warehouse, IT and managers; motor vehicle checks for drivers and field roles; no credit checks.
- **Accommodations and privacy notice:** hiring accommodations go to Hannah Weiss (`hr@northwindsupply.example`, `555-0118`). Privacy notice is at `northwindsupply.example/careers/privacy`; send it to passively sourced candidates at first contact and within 1 month.
- **Hiring time targets:** first human reply to applicants within 3 business days; review thin pipelines after 2 weeks; submit interview scorecards within 24 hours and before debrief.

### HR-2 Onboarding, handbook, leave and reviews
- **Employee handbook:** Google Drive `Company-Shared/HR/Northwind-Employee-Handbook-v2.4.pdf`, version 2.4, effective 1 January 2026, with the New York State Addendum (v2.4, effective 1 January 2026). Reply to policy questions within 8 business hours (1 business day). Collect acknowledgments within 30 days.
- **Independent complaints and whistleblowing contact:** David Morales, Morales Employment Law LLP (`david@moraleslaw.example`, `555-0142`). Any complaint or whistleblowing report implicating Priya Nair (`owner-ceo` / `head-of-people`) routes only to David Morales, bypassing Priya completely, with routing logged in restricted `HR-R` files. Complaints about Hannah Weiss bypass Hannah and go to Priya Nair and David Morales.
- **Onboarding baseline and trainings:** start pre-boarding within 1 business day of signed offer. Submit the IT starter request to Omar Haddad at least 5 business days before start and confirm ready 2 business days before start. Week-one orientation owner: Hannah Weiss. Standard tools: laptop, Google Workspace, Slack, BambooHR and SSO/MFA (plus HubSpot for sales, QuickBooks Online for finance, and badge, handheld, inventory tracker and safety gear for warehouse/ops). Required trainings: security awareness (`IT-SOP-007`) within 14 calendar days; NY harassment-prevention training within 30 days (and annually); Day 1 warehouse/field safety briefing (Raj Patel) before floor work. Documented check-ins at Day 30, Day 60 and Day 90 (within 5 business days of each milestone); Priya Nair confirms `Active` status at Day 90.
- **Leave and absence rules:** 15 days of PTO a year (up to 5 unused days carry over), asked for at least 10 business days ahead; managers decide within 2 business days; planned leave over 3 working days needs a coverage handoff note. Sick days are separate from PTO and paid (7 days / 56 hours a year). Sick self-certification limit: 3 working days in a row; HR takes over on the 4th working day (and on day 1 for hospital/surgery, long-term condition/disability, mental health, pregnancy, work injury, caregiving or other HR-SOP-007 step 6 reasons). Bereavement: 3 paid days for immediate family (routed to HR). Jury duty and voting leave follow NY law (routed to HR). 2026 NY paid holidays (10 days, not business days): 1 Jan, 19 Jan, 16 Feb, 25 May, 19 June, 3 July, 7 Sep, 26 Nov, 27 Nov, 25 Dec.
- **Performance reviews:** semiannual (June/July and December), plus weekly or biweekly 1:1s. Ratings: `Exceeds expectations`, `Meets expectations`, `Developing / inconsistent`, `Below expectations`. Live review conversation: 45 to 60 minutes. Human-approved PIPs run 30 to 60 days with weekly check-ins. Any role, team or manager move requires an IT mover notice to Omar Haddad before the effective date.

### HR-3 Payroll and offboarding rules
- **Pay frequency and cutoff:** biweekly (every second Friday). Pay periods run Monday to Sunday and end the Sunday before payday (for example, 25 May to 7 June pays on Friday 12 June 2026). Next pay dates: 12 June, 26 June, 10 July, 24 July, 7 August, 21 August, 4 September 2026. Input cutoff: 3 business days before payday (Tuesday 12:00 Eastern); cutoff reminder goes out 2 business days earlier.
- **Proration day-count rule:** working days in the biweekly pay period (10 working days per period; annual salary divided by 260 working days). Paid holidays while employed count as paid working days. Hourly non-exempt staff are paid actual hours worked, with 1.5x overtime over 40 hours worked in a Monday-to-Sunday workweek.
- **Payroll variance flags:** more than 5% total gross change vs the prior run, or more than 10% individual gross change without a logged approved change, needs written explanation before Grace Lin signs off.
- **Notice, final pay and hardware return:** employment is at-will; requested voluntary notice is 2 weeks (4 weeks for managers). Final pay is paid by the next regular payday. Accrued unused PTO is paid out at separation unless terminated for documented gross misconduct (confirm involuntary exits with outside counsel); unused sick leave is not paid out. Return hardware on-site on the last day or by prepaid insured courier within 5 business days (never deduct unreturned hardware from wages without counsel sign-off). Cancel company cards with Grace Lin on the last day. Priya Nair records the hold decision with counsel. If the report implicates Priya, Hannah uses the independent contact in HR-2. Omar preserves the device and records while a hold is in force or the decision is pending.

### HR-4 Employment and hiring compliance
- **Jurisdiction:** New York State (Albany County, outside NYC). Show pay ranges on all postings; never ask salary history. We do not hire in NYC, so NYC Local Law 144 does not currently apply; check with counsel before any NYC hire.
- **Right-to-work and hire notice:** US Form I-9 (Section 1 by Day 1; Hannah Weiss inspects documents for Section 2 within 3 business days of Day 1; stored separately from personnel files). Issue NY Wage Theft Prevention Act written pay notice at hire.
- **Sick and statutory leave:** Priya checks New York sick-leave rules with outside counsel. Northwind is a private employer. Its headcount stayed below 50 throughout 2025 and 2026. Priya and counsel track headcount and apply NY Paid Family Leave, ADA, PWFA, USERRA and NY workers' compensation rules. Report any possible work injury to Hannah Weiss, Priya Nair, outside counsel and the workers' compensation insurer the same day (state no legal deadline as fact without counsel).
- **Record retention:** ATS hiring records 2 years; Form I-9 3 years from hire or 1 year after exit (whichever is later); payroll, personnel and offboarding records 7 years (matching Finance); medical, accommodation and complaint records stay strictly in restricted `HR-R` files separate from general records.
