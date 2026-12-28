# Business context: Northwind Supply IT (fictional)

These are independent practice cases for the fictional company Northwind Supply. Use the records in the current case.

**For the test:** today is **Tuesday, 9 June 2026**, unless the case gives another date. No connectors are available. When a case shows records, treat them as everything the search returned. Where a case needs a restricted value from `IT-R`, such as break-glass account custody or admin account maps, the case gives it.

## 1. Company
- **Legal entity:** Northwind Supply LLC
- **Postal address:** 100 Example Street, Albany, NY 12207, USA
- **What we do:** we supply packaging materials and keep customers' packaging stock at the right level.
- **Headcount:** 48 (46 employees and 2 regular warehouse contractors, based in Albany with field reps across NY, NJ, CT, PA and MA)
- **Working hours:** Monday to Friday, 8:00 to 17:00, US Eastern
- **Company holidays in 2026 that affect these cases:** Monday 25 May, Friday 19 June, Friday 3 July. They aren't business days.
- **Currency and fiscal year:** USD, starts 1 January

## 2. What we sell

| Offer | Price | Billing |
|---|---|---|
| Essentials Supply Plan | $1,500 a month | Monthly in advance |
| Managed Replenishment | $3,500 a month for the first site, plus $1,000 a month for each extra site | Monthly in advance |
| Replenishment setup | $2,500 once per site | Invoiced on signature |
| Packaging Line Audit | $4,800 once | Invoiced on signature |

- **Payment terms:** Net 30 (30 calendar days after invoice date).
- **Contract terms:** 12 or 24 months. Renews for 12 months unless either side gives 60 days' notice.

## 5. Voice and tone
Plain, friendly and brief. Sign off with "Thanks," then the sender's name and "Northwind Supply".

## 6. Team and roles

| Role | Person | Reports to |
|---|---|---|
| owner-ceo | Priya Nair | |
| head-of-it and security-lead | Omar Haddad | Priya Nair |
| it-support-technician | Miles Vance, Keystone IT Partners (our IT provider) | Omar Haddad |
| systems-administrator | Dev Malik (primary) and Owen Walsh (deputy), Keystone IT Partners | Omar Haddad |
| hr-generalist | Hannah Weiss | Priya Nair |
| finance-manager | Grace Lin | Priya Nair |
| bookkeeper and accounts-receivable-specialist | Nadia Flores | Grace Lin |
| accounts-payable-specialist | Tom Becker | Grace Lin |
| external-accountant | Helen Cho, Cho & Reed CPAs (helen@choreed.example) | |
| head-of-operations | Raj Patel | Priya Nair |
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
| legal-counsel | Outside counsel, reached through Priya Nair | |

- **Line managers:** each person's manager in the table above. Priya Nair manages department heads and Hannah Weiss.
- **Budget owners:** Raj Patel for stock, delivery, repairs and warehouse staff. Dana Brooks for sales and marketing. Omar Haddad for software. Grace Lin for everything else, including standard hardware.
- **Deputies and separation of duties:** Priya Nair acts as deputy when Omar Haddad or Grace Lin is unavailable or affected. Priya Nair certifies Omar Haddad's accounts and break-glass accounts in quarterly reviews, and gives the second internal sign-off whenever a rule needs both `security-lead` and `head-of-it` and Omar is the requester or subject. Omar Haddad certifies all Keystone IT Partners accounts and partner links. Keystone never approves its own access, exceptions or spend.
- **Strategic accounts:** Harrowgate Foods and Bluepeak Fulfillment.

## 7. Tools we use
No tools are connected to agents.

| Capability | Tool |
|---|---|
| Identity and SSO | Microsoft Entra ID (Microsoft 365 Business Premium) |
| Email, files and IT wiki | Microsoft 365 (Exchange Online, SharePoint, OneDrive) |
| Chat | Slack (`#it-help` for requests, `#it-status` for alerts and outages) |
| Ticketing / service desk | Freshservice (`support.keystone-it.example`, `helpdesk@northwindsupply.example`) |
| Device and patch management | Microsoft Intune (laptops and phones), Keystone RMM (server and firewall) |
| Endpoint protection (EDR) | Microsoft Defender for Business |
| Password manager | 1Password Business |
| Backup | Veeam (server) and Dropsuite (Microsoft 365) |
| CRM / Accounting / HR | HubSpot CRM, QuickBooks Online, Gusto |
| Warehouse and stock ERP | StockTrack ERP (hosted on Albany Windows server) |

## 8. Approval limits and autonomy
- Every IT action is at **A1**: the agent drafts and a person acts. Nothing has been raised to A2 or A3 (`IT-A`).
- **Purchasing and spend sign-off:** IT issues security clearance (`Cleared`, `Cleared with conditions`, or `Not cleared`) and does not approve spend outside Finance limits. A PO is needed above $500, except a service under a signed contract. Up to $5,000: budget owner. Above $5,000 and up to $20,000, or unbudgeted: budget owner plus Grace Lin. Above $20,000, or any new multi-year commitment: Priya Nair.

## 9. Compliance notes
- **Never put into an AI tool:** passwords, MFA codes or seeds, recovery codes, private keys, session tokens, API keys, full bank account or card numbers, ID documents, health information, or confidential vendor audit reports under NDA.
- **Call recording:** only with everyone's agreement. Keep transcripts for 12 months.
- **Record retention:** IT tickets, patch logs and phishing/training logs for 12 months; access tickets, asset/disposal certificates, backup/restore logs, quarterly access reviews and SaaS reviews (plus 3 years post-exit) for 3 years; security incident records and financial records for 7 years.
- **Legal holds:** if the HR leaver notice marks legal hold as `yes` or leaves it blank, preserve mailboxes, files, backups and devices untouched and ask Hannah Weiss and outside legal counsel.

## 10. IT settings

### IT-1 Service desk, MSP and verification
- **IT operating model and MSP contact:** co-managed. Omar Haddad owns IT internally. Keystone IT Partners runs L1 service desk and L2 administration via Freshservice (`helpdesk@northwindsupply.example`). Keystone covers Monday to Friday, 8:00 to 18:00 US Eastern, and urgent security calls at any time on its emergency line (`555-0190`).
- **Priority SLA targets (starter targets):** P1 Critical: 15 minutes response / 4 hours resolution (1 hour containment for security). P2 High: 1 business hour / 8 business hours. P3 Medium: 4 business hours / 2 business days. P4 Low: 1 business day / 5 business days. L1 escalates to `systems-administrator` after 30 minutes on P1/P2 or 60 minutes on P3 without a clear fix path. Unresponsive non-security tickets in Waiting get 2 follow-ups over 5 business days before closure; Resolved non-security tickets close after 3 business days with no reply. Security incidents never auto-close.
- **Ticket status mapping and status channel:** `1 New` = Open, `2 Triaged` = Triaged, `3 In progress` = In Progress, `4 Waiting` = Pending, `5 Resolved` = Resolved, `6 Closed` = Closed. Staff status channel: `#it-status` in Slack.
- **Second-channel identity verification rule:** for a password lockout with intact MFA, verify on the user's directory phone number or live video. For any MFA reset or recovery-factor change, require live video against the HR record or an in-person check **plus** `line-manager` confirmation (never a phone call alone). Omar Haddad also confirms for admin, finance or executive accounts (Priya Nair confirms for Omar's account).

### IT-2 Access baselines, devices and SaaS catalog
- **Primary domain and MFA standard:** `northwindsupply.example`. Admin and break-glass accounts require phishing-resistant MFA (FIDO2 hardware security keys or passkeys). Standard staff use passkeys or Microsoft Authenticator with number matching (no SMS MFA without a signed, time-bound exception from Omar Haddad). Admins use dedicated admin accounts separate from daily email accounts. Contractor and guest accounts need an internal sponsor and a max 90-day end date.
- **Role-based access baselines (Entra ID SSO groups):**
  - `all-staff`: Microsoft 365, Slack, 1Password Business, Gusto self-service.
  - `sales`: `all-staff` + HubSpot CRM (standard rep), SharePoint Sales.
  - `operations-cs`: `all-staff` + StockTrack ERP (role-scoped), HubSpot (view/CS), SharePoint Operations.
  - `finance`: `all-staff` + QuickBooks Online (Nadia Flores AR/bookkeeping; Tom Becker AP bill entry only; Grace Lin review/approval; Priya Nair bank payment release, so no one can both edit supplier bank details and release payments), SharePoint Finance.
  - `hr`: `all-staff` + Gusto HR/payroll admin (Hannah Weiss; Priya Nair approves payroll release), SharePoint HR.
  - `it-admin`: dedicated admin accounts for Entra ID, Intune, Defender, Freshservice, backups and StockTrack server (Keystone via named technician accounts and GDAP partner link).
- **Approved SaaS catalog and system owners** (master list in SharePoint `IT/SaaS-Catalog`; Tier 3 and Tier 4 systems plus Entra ID, Keystone RMM/EDR and GDAP links are in scope for quarterly access reviews, run the first working week of each quarter and completed within 15 business days):

| System | Data tier | Business owner | Auth | Cancellation notice |
|---|---|---|---|---|
| Microsoft 365 / Entra ID | 4 Restricted | Omar Haddad | SSO + MFA | 30 days (1 Nov) |
| QuickBooks Online | 4 Restricted | Grace Lin | SSO + MFA | Monthly (no lock-in) |
| Gusto | 4 Restricted | Hannah Weiss | Standalone + MFA | Monthly (no lock-in) |
| 1Password Business | 4 Restricted | Omar Haddad | SSO + MFA | 30 days (1 Dec) |
| Veeam and Dropsuite Backup | 4 Restricted | Omar Haddad | Separate MFA | 30 days (1 Oct) |
| StockTrack ERP (Albany server) | 3 Confidential | Raj Patel | SSO + MFA | 60 days (1 Oct) |
| HubSpot CRM | 3 Confidential | Kim Osei | SSO + MFA | 60 days (1 Aug) |
| Slack | 3 Confidential | Omar Haddad | SSO + MFA | 30 days (1 Sep) |
| Freshservice | 2 Internal | Omar Haddad | SSO + MFA | 30 days (15 Nov) |

- **Standard hardware models and shipping:** Dell Latitude 5450 (Windows 11 Pro, 16 GB RAM, 512 GB SSD) for standard roles; Dell Latitude 5550 (32 GB RAM, 512 GB SSD) for finance and operations power users; company-managed iPhone 15 for field reps. Keystone holds 3 clean spare Latitude 5450 laptops in Albany; new orders go through Mia Torres under OPS-SOP-001 and ship zero-touch with Windows Autopilot / Intune. Endpoint baseline: Intune MDM, BitLocker full-disk encryption (keys escrowed in Entra ID/Intune), Defender for Business, host firewall, 5-minute idle screen lock, standard non-admin daily login, current OS/browser updates. Starter lead time: 5 business days. Unreturned leaver laptops are locked in Intune 5 business days after exit.
- **Personal device (BYOD) policy:** no unmanaged personal devices on confidential systems. Personal smartphones may run Outlook, Slack and Microsoft Authenticator only with MFA, screen lock and Intune app protection (no local file downloads).

### IT-3 Patching and backup recovery
- **Patch windows and pilot ring:** starter severity targets: Emergency 48 to 72 hours, Critical 7 calendar days, High 14 calendar days, Medium 30 calendar days, Low/Feature next monthly or quarterly window. Managed browsers auto-update with a 48-hour restart prompt. Pilot ring: Omar Haddad's laptop, 1 IT test laptop, 3 volunteer endpoints (Theo Grant, Kim Osei, Lucia Moreno) and the StockTrack staging VM; 24 to 48 hour soak (2 to 4 hours for emergencies). Monthly maintenance window: third Thursday of each month, 19:00 to 22:00 US Eastern. Exception caps: max 30 days for Critical/High, 90 days for Medium.
- **Critical systems RPO and RTO register (approved by Priya Nair):** 3-2-1 backups with an immutable offsite copy and separate MFA-protected backup admin credentials. Quarterly isolated restore tests run in a network-fenced sandbox (Priority-A tested at least semiannually; Priority-B at least annually).

| System | Priority | RPO | RTO | Backup method / SaaS decision |
|---|---|---|---|---|
| StockTrack ERP and Albany file server | Priority-A | 4 hours | 4 hours | Veeam: local NAS + immutable offsite cloud |
| Microsoft 365 (Exchange, SharePoint, OneDrive) | Priority-A | 24 hours | 4 hours | Dropsuite independent cloud-to-cloud backup |
| QuickBooks Online | Priority-A | 24 hours | 8 hours | Vendor cloud + daily encrypted export to immutable cloud |
| HubSpot CRM | Priority-B | 24 hours | 24 hours | Weekly encrypted export to immutable cloud |
| Gusto | Priority-B | 24 hours | 24 hours | Vendor retention + monthly archive in SharePoint (via Dropsuite) |

### IT-4 Incident response and security awareness
- **Out-of-band incident channel:** if email, chat or sign-in may be compromised, we use the phone tree on the printed emergency sheet (with an SMS group backup for Priya Nair, Omar Haddad, Grace Lin and Dev Malik).
- **Cyber-insurance and external incident contacts:** Beacon Mutual Cyber Insurance, policy `#BM-CYB-2026-4418`, 24/7 breach hotline `555-0199` (on the printed emergency sheet). Approved incident-response counsel: Beacon Mutual's breach counsel panel via the hotline and outside `legal-counsel` (reached through Priya Nair). Company bank fraud desk: Hudson Valley Commercial Bank (use the number on our bank statement or card, never a number in a suspicious email or attachment).
- **Warning script for a hacked mailbox (approved by Priya Nair and outside legal counsel):** "This is [Name] calling from Northwind Supply. We are checking an issue with one of our email accounts, so please do not pay any recent invoice or use any new bank details sent by email until we confirm them with you by phone on a known number. We will call you back once we have checked our records."
- **Security awareness and phishing simulations:** training runs through our Microsoft 365 training module, required within 14 calendar days of joining and annually each October, tracked monthly with Hannah Weiss (target 95% or higher). Phishing simulations run twice a year (April and October) only after written sign-off from Omar Haddad and Priya Nair. No simulation is approved for June 2026.

### IT-A Autonomy raises
None. Every IT action remains at **A1**.
