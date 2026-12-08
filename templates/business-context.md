# Business context

<!--
Copy this template to a file named `business-context.md` and fill it in once.
Every skill reads `business-context.md` before doing anything. Leave any field blank if you don't know it yet; agents will ask only when a task needs it.

Where to keep it:
- Keep your filled-in `business-context.md` PRIVATE, ideally outside any cloned repository (for example in your company's private folder or working directory). `.gitignore` also ignores `business-context.md`, `business-context.local.md` and `business-context.restricted.md` as a safety net.
- Paste the department settings files you use under "10. Department settings" below.
- NEVER put restricted fields (`<CODE>-R`: pay bands, individual pay, break-glass accounts, bank details, cash floors) into this shared file, and NEVER upload `business-context.restricted.md` to a shared chat project or custom GPT.
-->

## 1. Company
- **Legal entity name and trading / DBA name:**
- **Registered address and physical postal address** (used on contracts, invoices and marketing email footers):
- **What we do (one sentence):**
- **Business model** (e.g. B2B services, SaaS, agency, field service / trades, distribution / stock-holding, retail):
- **Industry / vertical:**
- **Headcount** (employees and regular contractors):
- **Locations, working hours and time zone(s):**
- **Countries / states where we employ or engage staff:**
- **Countries / regions where our customers are located:**
- **Operating currency and fiscal year start** (e.g. USD, 1 January):
- **Website:**

## 2. What we sell
| Offer | Who it's for | Price / pricing model | Typical deal size | Typical sales cycle |
|---|---|---|---|---|
|  |  |  |  |  |

- **Discount policy** (who can approve what):
- **Contract terms we offer** (length, billing cadence, standard payment terms, renewal / notice window):
- **Current period revenue / pipeline targets** (monthly or quarterly target, and per-seller quota if used):
- **Win/loss review threshold** (e.g. all closed deals above $X, or every Stage 3+ loss):
- **Things we do NOT sell or do:**

## 3. Ideal customer profile (ICP)
- **Company types / industries:**
- **Company size:**
- **Geography:**
- **Buyer titles (economic buyer, champion, users):**
- **Problems we solve for them:**
- **Signs a prospect is a great fit:**
- **Disqualifiers (we walk away if…):**

## 4. Competition and positioning
- **Main competitors and how we differ:**
- **Top 3 reasons customers choose us:**
- **Top 3 reasons we lose:**
- **Common objections and our best answers:**

## 5. Voice and tone
- **How we sound** (e.g. plain and friendly, formal, technical):
- **Words we use / words we avoid:**
- **Email sign-off and signature:**

## 6. Team and roles
Who holds each role (in a small business, one person usually holds several). Role IDs come from the [roles directory](../manual/00-company-foundations/roles-directory.md).

### Executive and Legal
| Role ID | Person / title | Notes |
|---|---|---|
| owner-ceo |  |  |
| legal-counsel |  | Outside counsel firm / contact if no in-house lawyer |

### Sales
| Role ID | Person / title | Notes |
|---|---|---|
| head-of-sales |  |  |
| sales-manager |  |  |
| account-executive |  |  |
| sales-development-rep |  |  |
| solutions-engineer |  |  |
| sales-operations |  |  |

### Marketing
| Role ID | Person / title | Notes |
|---|---|---|
| head-of-marketing |  |  |
| demand-generation-manager |  |  |
| content-marketer |  |  |
| marketing-operations |  |  |
| creative-designer |  |  |

### Customer Support & Success
| Role ID | Person / title | Notes |
|---|---|---|
| head-of-customer-success |  |  |
| customer-success-manager |  |  |
| support-lead |  |  |
| support-agent |  |  |
| onboarding-specialist |  |  |

### HR / People
| Role ID | Person / title | Notes |
|---|---|---|
| head-of-people |  | Internal decision-maker even when an HR / PEO provider advises |
| hr-generalist |  |  |
| recruiter |  |  |
| payroll-administrator |  | Prepares inputs; never releases payroll alone |
| line-manager |  | All people managers across teams |
| employee |  | All staff |

### IT
| Role ID | Person / title | Notes |
|---|---|---|
| head-of-it |  | Internal owner / manager even when an MSP executes |
| it-support-technician |  |  |
| systems-administrator |  |  |
| security-lead |  | Never certifies own or same-MSP admin access |

### Finance & Accounting
| Role ID | Person / title | Notes |
|---|---|---|
| finance-manager |  | Owner in a small business; reviews and approves |
| bookkeeper |  |  |
| accounts-payable-specialist |  |  |
| accounts-receivable-specialist |  |  |
| external-accountant |  | Outside accounting / tax firm |

### Operations
| Role ID | Person / title | Notes |
|---|---|---|
| head-of-operations |  |  |
| project-manager |  |  |
| operations-coordinator |  |  |
| procurement-specialist |  |  |

## 7. Tools we use
| Capability | Tool | Connected to agents? |
|---|---|---|
| CRM |  | yes / no |
| Email |  |  |
| Calendar |  |  |
| Call recording / notes |  |  |
| Helpdesk / ticketing |  |  |
| Marketing automation |  |  |
| Website / CMS |  |  |
| Analytics |  |  |
| HR system / ATS |  |  |
| Payroll |  |  |
| Accounting |  |  |
| Banking |  |  |
| Payments / billing |  |  |
| Expenses / cards |  |  |
| Identity / admin console |  |  |
| Device management |  |  |
| Password manager |  |  |
| Backup |  |  |
| Project management |  |  |
| Purchasing |  |  |
| Proposals / e-signature |  |  |
| Documents / wiki |  |  |
| Chat (Slack / Teams) |  |  |

### CRM pipeline stages (as named in our CRM)
| Our stage name | Maps to repo stage | Starter probability | Criteria notes (ours) |
|---|---|---|---|
|  | 1 Qualified | 10% |  |
|  | 2 Discovery | 20% |  |
|  | 3 Solution | 40% |  |
|  | 4 Proposal | 60% |  |
|  | 5 Commit | 80% |  |
|  | Closed won / Closed lost | 100% / 0% |  |

## 8. Approval limits and autonomy
Default for every skill is **A1 (agent drafts, a human acts)**. Raise individual steps one level at a time only when the evidence in the agent's brief meets the bar you agreed in advance, and set a rate and value cap for any step raised to **A3**. Put the approver's name and the date of that evidence in the **Approver** column. See [governance and autonomy](../manual/00-company-foundations/governance-and-autonomy.md) and [Adopting an agent](../manual/00-company-foundations/adopting-agents.md).

Each department file pasted under section 10 has its own `<CODE>-A Autonomy raises` table. Sales skills also read the baseline table below:

| Action | Allowed autonomy | Rate / value limit (required at A3) | Approver |
|---|---|---|---|
| Log CRM call notes and activities | A1 |  |  |
| Update CRM deal and contact fields | A1 |  |  |
| Suppress opt-outs and hard bounces | A1 |  |  |
| Save weekly forecast snapshots | A1 |  |  |
| Send outreach and follow-up emails | A1 | — (A2 max) |  |
| Book meetings | A1 | — (A2 max) |  |
| Send proposals / quotes within policy | A1 | — (A2 max) |  |
| Offer discounts or non-standard terms | A0 (never by agent) | — (hard stop) |  |

## 9. Compliance notes
- **Privacy and data protection** (e.g. GDPR, UK GDPR, CCPA/CPRA, HIPAA, sector confidentiality rules; privacy / DSAR owner):
- **Data residency and retention** (regions where data must stay, statutory retention floors, active legal holds):
- **Outreach and marketing rules** (opt-out handling, CAN-SPAM, CASL, PECR, TCPA, do-not-call registries, regions we don't cold-contact, call-recording consent):
- **Employment and workplace rules** (work jurisdictions, pay-transparency or automated-screening notice rules, right-to-work and final-pay deadlines):
- **Consumer, billing and sector rules** (cancellation and auto-renewal notice rules, refund rights, e-invoicing / tax rules, licences):
- **Workplace health and safety** (applicable safety regulator, on-site safety lead, incident reporting contacts):
- **Data we must never put into an AI tool:**

## 10. Department settings
Paste in the settings files below for each department your business runs (leave fields blank if you don't know them yet; agents will ask):

- **Sales (`SAL`):** [`templates/business-context/sales.md`](business-context/sales.md)
- **Marketing (`MKT`):** [`templates/business-context/marketing.md`](business-context/marketing.md)
- **Customer Support & Success (`CS`):** [`templates/business-context/customer-success.md`](business-context/customer-success.md)
- **HR / People (`HR`):** [`templates/business-context/hr.md`](business-context/hr.md)
- **IT (`IT`):** [`templates/business-context/it.md`](business-context/it.md)
- **Finance & Accounting (`FIN`):** [`templates/business-context/finance.md`](business-context/finance.md)
- **Operations (`OPS`):** [`templates/business-context/operations.md`](business-context/operations.md)

### Restricted fields (`business-context.restricted.md`)
Some department files list `<CODE>-R Restricted fields` (for example HR pay bands and individual pay, IT break-glass/admin account details and recovery arrangements, and Finance bank account details, cash floors, credit lines and private approval thresholds).
- Save those values in a separate **`business-context.restricted.md`** file with file permissions limited strictly to the roles named in `<CODE>-R` (such as `owner-ceo`, `head-of-people`, `head-of-it` or `finance-manager`).
- **Never** paste restricted fields into the shared `business-context.md`.
- **Never** upload `business-context.restricted.md` to a shared chat project, custom GPT or team-wide agent workspace.
- **Never** commit `business-context.md` or `business-context.restricted.md` to git.
