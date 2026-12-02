# Finance & Accounting

**Purpose:** bill accurately, collect cash on time, pay legitimate obligations safely, keep the books reconciled and decision-ready, and give leadership clear visibility into cash runway, budget performance and compliance obligations.

## Scope
**In:** customer invoicing, credit notes and verified refund execution, accounts receivable collections, supplier bill verification and payment-run preparation, employee expense claims and company card checks, bank and clearing reconciliations, month-end close and management reporting, annual budgeting and monthly variance review, rolling 13-week cash flow forecasting, and maintaining the tax and compliance calendar with the external accountant.

**Out:** setting product list prices or commercial strategy (owner-ceo), negotiating sales deals (Sales), purchasing negotiations and vendor selection (Operations / Procurement), running payroll calculations or compensation decisions (HR / People), provisioning finance software access or MFA (IT), legal contract drafting (Legal), and giving formal tax, audit, legal or investment advice (external-accountant / legal-counsel).

## Outcomes and headline KPIs
| Outcome | KPI |
|---|---|
| Invoices go out fast and match the contract | [FIN-KPI-001 Time to invoice](kpis.md#fin-kpi-001), [FIN-KPI-002 Invoice accuracy rate](kpis.md#fin-kpi-002) |
| Customer cash arrives on time | [FIN-KPI-003 Days sales outstanding](kpis.md#fin-kpi-003), [FIN-KPI-004 Overdue receivables share](kpis.md#fin-kpi-004) |
| Suppliers are paid safely and on schedule | [FIN-KPI-006 On-time supplier payment rate](kpis.md#fin-kpi-006) |
| Books close cleanly and on schedule | [FIN-KPI-009 Unreconciled items over 7 days](kpis.md#fin-kpi-009), [FIN-KPI-010 Days to close](kpis.md#fin-kpi-010) |
| Leadership sees cash and budget risks early | [FIN-KPI-011 Operating expense variance to budget](kpis.md#fin-kpi-011), [FIN-KPI-013 Days cash on hand](kpis.md#fin-kpi-013) |
| Statutory filings are never missed | [FIN-KPI-014 On-time compliance filing rate](kpis.md#fin-kpi-014) |

All KPIs: [kpis.md](kpis.md). How the agents, skills and procedures connect: [map.md](map.md).

## Standard transaction and period statuses

Map your accounting system's statuses to these in `business-context.md` (`FIN-1`). A record moves forward only when its **exit criteria** are met.

### Customer invoice statuses
| Status | Meaning | Exit criteria (all required) |
|---|---|---|
| **Draft** | Prepared from signed handoff or billing schedule | Line items, prices, tax treatment, PO number and due date match the signed contract ([FIN-SOP-001](sops/FIN-SOP-001-customer-invoicing.md)) |
| **Sent** | Delivered to the customer's billing contact | Delivery logged; due date active |
| **Overdue** | Unpaid past due date; enters reminder ladder | Cash received and matched, payment plan approved, dispute opened, or write-off approved ([FIN-SOP-002](sops/FIN-SOP-002-collections-and-overdue-accounts.md)) |
| **Disputed** | Customer raised a billing or delivery issue; reminders paused | Account owner and finance resolve the issue via clarification or approved credit note |
| **Paid** | Cash received and matched in bank reconciliation | Cleared against bank or payment-processor statement ([FIN-SOP-005](sops/FIN-SOP-005-bank-and-card-reconciliation.md)) |
| **Credited / Written off** | Reduced or closed without collection | Written approval from finance-manager or owner-ceo on record |

### Supplier bill statuses
| Status | Meaning | Exit criteria (all required) |
|---|---|---|
| **Captured** | Bill received and logged | Checked for duplicates and verified supplier record ([FIN-SOP-003](sops/FIN-SOP-003-supplier-bills-and-payment-runs.md)) |
| **Matched** | Passed PO, receipt and bank-detail checks | Routed to the budget or amount approver |
| **On hold** | Price/quantity mismatch, missing PO, or unverified bank change | Exception resolved, or phone verification completed on an independently sourced number |
| **Approved** | Human approver signed off the bill | Eligible for the next scheduled payment run |
| **Scheduled** | Included in a draft payment batch | Authorized human releases funds in the bank portal |
| **Paid** | Funds released and remittance sent | Matched to bank statement ([FIN-SOP-005](sops/FIN-SOP-005-bank-and-card-reconciliation.md)) |

### Accounting period statuses
| Status | Meaning | Exit criteria |
|---|---|---|
| **Open** | Current trading month; routine transactions posted | Month ends |
| **In close** | Sub-ledgers cut off; accruals and reconciliations underway | All [FIN-SOP-006](sops/FIN-SOP-006-month-end-close.md) checklist items complete |
| **Closed & locked** | Signed off by finance-manager; prior-period edits blocked | Reopened only by finance-manager with a written reason |

## Procedures

| SOP | Title | Main role | Skill(s) |
|---|---|---|---|
| [FIN-SOP-001](sops/FIN-SOP-001-customer-invoicing.md) | Customer invoicing | accounts-receivable-specialist | `prepare-invoices` |
| [FIN-SOP-002](sops/FIN-SOP-002-collections-and-overdue-accounts.md) | Collections and overdue accounts | accounts-receivable-specialist | `chase-overdue-invoices` |
| [FIN-SOP-003](sops/FIN-SOP-003-supplier-bills-and-payment-runs.md) | Supplier bills and payment runs | accounts-payable-specialist | `process-supplier-bills` |
| [FIN-SOP-004](sops/FIN-SOP-004-expense-claims.md) | Expense claims | accounts-payable-specialist | `review-expense-claims` |
| [FIN-SOP-005](sops/FIN-SOP-005-bank-and-card-reconciliation.md) | Bank and card reconciliation | bookkeeper | `reconcile-accounts` |
| [FIN-SOP-006](sops/FIN-SOP-006-month-end-close.md) | Month-end close | bookkeeper | `run-month-end-close` |
| [FIN-SOP-007](sops/FIN-SOP-007-budget-and-variance-review.md) | Budget and monthly variance review | finance-manager | `analyze-budget-variance` |
| [FIN-SOP-008](sops/FIN-SOP-008-cash-flow-forecast.md) | Cash flow forecast | finance-manager | `forecast-cash-flow` |
| [FIN-SOP-009](sops/FIN-SOP-009-tax-and-compliance-calendar.md) | Tax and compliance calendar | finance-manager | `maintain-tax-calendar` |

End-to-end flow: [workflows.md](workflows.md). Who does what: [roles-and-raci.md](roles-and-raci.md). Tools and connectors: [tools-and-mcp.md](tools-and-mcp.md).

## Interfaces with other departments
| With | Finance receives | Finance gives |
|---|---|---|
| Sales | Closed-won billing details ([SAL-SOP-006](../sales/sops/SAL-SOP-006-closed-deal-handoff.md)), requests for non-standard payment terms, weekly sales commit forecast ([SAL-SOP-005](../sales/sops/SAL-SOP-005-pipeline-review-and-forecast.md)) | Customer credit checks, payment-term approvals, invoice status, commissionable cash-collection confirmation |
| Customer Success | Service dispute context, cancellation or downgrade notices, failed-payment context, refund requests | Overdue account alerts, approved credit notes, account payment history |
| HR / People | Approved payroll summary, starter/leaver dates, benefit deductions, headcount plan | Payroll journal posting, payroll cash funding in the 13-week forecast, employee expense reimbursements |
| Operations / Procurement | Approved purchase orders, proof of goods or services received, vendor contracts | Supplier setup checks, payment status, project and vendor spend actuals |
| IT | Role-based access, MFA enforcement and audit logs on finance and banking tools | Software spend actuals, approval before new tool renewals, immediate alerts on suspected phishing |
| External Accountant | Tax advice, statutory filing preparation, year-end adjustments, compliance deadline updates | Reconciled trial balance, clean close workpapers, supporting schedules |
| Owner / CEO | Approval limits, strategic targets, release of major payments, sign-off on budgets and write-offs | Monthly management pack, variance explanations, weekly 13-week cash forecast and cash alerts |

## Agents in this department
[`departments/finance/`](../../departments/finance/): the `accounts-receivable-specialist`, `accounts-payable-specialist`, `bookkeeper` and `finance-manager` role agents plus 9 skills.
