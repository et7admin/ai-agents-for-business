# Business context: Northwind Supply finance (fictional)

A filled-in example of [`business-context.md`](../../business-context.md) and its [Finance settings](../../business-context/finance.md) for the [Finance starter test cases](README.md). Every company, person, number, date and tax rule is made up.

**For the test:** today is **Tuesday, 9 June 2026**, unless the case gives another date. No connectors are available. When a case shows records, treat them as everything the search returned. Where a case needs a restricted value, such as the cash reserve floor, the case gives it.

## 1. Company
- **Legal entity:** Northwind Supply LLC
- **Postal address:** 100 Example Street, Albany, NY 12207, USA
- **What we do:** we supply packaging materials and keep customers' packaging stock at the right level.
- **Headcount:** 48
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

- **Payment terms:** Net 30. The due date is 30 calendar days after the invoice date.
- **Monthly fees** are billed on the start date, then on the same day of each month, for the month ahead.
- **Contract terms:** 12 or 24 months. Renews for 12 months unless either side gives 60 days' notice.

## 5. Voice and tone
Plain, friendly and brief. Sign off with "Thanks," then the sender's name and "Northwind Supply".

## 6. Team and roles

| Role | Person | Reports to |
|---|---|---|
| owner-ceo | Priya Nair | |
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
| head-of-it and security-lead | Omar Haddad | Priya Nair |
| legal-counsel | Outside counsel, reached through Priya Nair | |

- **Budget owners:** Raj Patel for stock, delivery, repairs and warehouse staff. Dana Brooks for sales and marketing. Omar Haddad for software. Grace Lin for everything else.
- **Strategic accounts:** Harrowgate Foods and Bluepeak Fulfillment.

## 8. Approval limits and autonomy
Every Finance action is at **A1**: the agent drafts and a person acts. Nothing has been raised to A2 (`FIN-A`).

## 9. Compliance notes
- **Never put into an AI tool:** full bank account or card numbers, ID documents, health information.

## 10. Finance settings

### FIN-1 Accounting setup
- **Basis:** accrual. **Currency:** USD. One supplier, Maple Fiber Ltd, bills in Canadian dollars.
- **We hold stock:** yes, packaging materials. Purchases of stock go to Inventory, and cost of goods sold is worked out at month-end.
- **Revenue rules, agreed with Helen Cho:** a monthly fee is revenue in the month we invoice it. When a customer pays for several months at once, each month's share is revenue in its own month. Setup and audit fees stay in Deferred revenue until the work is finished.

| Code | Account | Code | Account |
|---|---|---|---|
| 1000 | Operating checking | 4100 | Setup and audit revenue |
| 1050 | Card processor clearing | 5000 | Cost of goods sold |
| 1060 | Processor reserve held | 6000 | Wages |
| 1100 | Accounts receivable | 6050 | Employer payroll taxes |
| 1200 | Inventory | 6100 | Rent |
| 1300 | Prepaid expenses | 6200 | Software |
| 1500 | Fixed assets | 6300 | Travel |
| 1590 | Accumulated depreciation | 6350 | Meals and hospitality |
| 2000 | Accounts payable | 6400 | Insurance |
| 2050 | Company card | 6500 | Professional fees |
| 2100 | Accrued expenses | 6550 | Marketing |
| 2200 | Deferred revenue | 6600 | Bank and processor fees |
| 2300 | Sales tax payable | 6700 | Depreciation |
| 2400 | Net pay clearing | 6800 | Repairs and maintenance |
| 2410 | Payroll taxes payable | 6900 | Delivery and vehicles |
| 2900 | Suspense | 6950 | Office supplies |
| 4000 | Recurring plan revenue | 7100 | Realized FX gain or loss |

### FIN-2 Billing, collections and credits
- **Recurring billing run:** each Monday, for invoices dated that week.
- **Sales tax:** Helen Cho has confirmed in writing that we charge none on our plans, setup or audits in NY, NJ, CT, PA and MA. Anywhere else, ask her first. We file a New York sales tax return for a few direct stock sales.
- **Collections:** the starter ladder in FIN-SOP-002, with no changes.
- **Credit notes:** Grace Lin approves billing errors of any size, and goodwill credits up to $2,000. Priya Nair approves goodwill credits above $2,000 and any waived contract fee.
- **Write-offs:** Grace Lin up to $500. Priya Nair above that.

### FIN-3 Payables and expenses
- **Payment run for suppliers:** every Thursday. Priya Nair releases it in the bank.
- **Staff reimbursements:** a separate batch, also on Thursdays. Grace Lin releases it. Priya Nair releases any payment to Grace.
- **PO needed:** for any purchase above $500, except a service under a signed contract.
- **PO-match tolerance:** ±2% or $50, whichever is smaller.
- **Bill sign-off:** up to $5,000, the budget owner. Above $5,000 and up to $20,000, or unbudgeted, the budget owner plus Grace Lin. Above $20,000, or any new multi-year commitment, Priya Nair.
- **Expense limits:** client meals $75 a person. Meals while traveling $60 a day. Hotels $220 a night before tax. Economy flights only. Mileage $0.65 a mile. A lost-receipt declaration can be used up to $75.
- **Expenses are due** within 7 days of the spend. Above 60 days they are stale.

### FIN-4 Close, budget, cash and compliance
- **Close target:** 5 working days. **Accrual floor:** $500. **Capitalization threshold:** $2,500.
- **Errors found after a month is locked:** below $2,500, correct them in the oldest month still open. From $2,500, they are material: Grace Lin must approve in writing before the month is reopened.
- **Budget variance threshold:** more than ±10% of the line **and** more than $2,000. Any unbudgeted new recurring cost, whatever its size.
- **Payroll:** every second Friday. Next pay dates: 12 June, 26 June, 10 July, 24 July, 7 August, 21 August, 4 September.
- **Cash forecast weeks** run Monday to Sunday. Week 1 starts Monday 8 June 2026.
- **Compliance countdown:** the starter milestones in FIN-SOP-009. The workers' compensation audit uses T-20, agreed with Helen Cho. **Records** are kept for 7 years.
