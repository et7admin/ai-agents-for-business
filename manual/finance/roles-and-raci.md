# Finance roles and RACI

Role IDs come from the [roles directory](../00-company-foundations/roles-directory.md).

## Roles

| Role | Owns | Typical weekly time on | Agent |
|---|---|---|---|
| **finance-manager** | Financial controls, close sign-off, management pack, budget vs actuals, 13-week cash forecast, compliance calendar | Close review, cash forecast, variance analysis, bill and credit approvals | [`finance-manager`](../../departments/finance/agents/finance-manager.md) |
| **bookkeeper** | General ledger accuracy, bank and card reconciliations, accruals, prepayments and close schedules | Matching feeds, investigating variances, month-end workpapers | [`bookkeeper`](../../departments/finance/agents/bookkeeper.md) |
| **accounts-receivable-specialist** | Customer invoicing, recurring billing checks, cash application, overdue reminders and dispute routing | Issuing invoices, aging review, chasing overdue accounts | [`accounts-receivable-specialist`](../../departments/finance/agents/accounts-receivable-specialist.md) |
| **accounts-payable-specialist** | Supplier bill verification, PO matching, supplier phone callbacks, expense audits and payment-run drafts | Checking bills and receipts, routing approvals, building payment batches | [`accounts-payable-specialist`](../../departments/finance/agents/accounts-payable-specialist.md) |
| **external-accountant** | Tax filings, statutory year-end accounts, accounting and tax advice | Periodic reviews, tax returns, year-end close | — (outside professional) |

## RACI by procedure

**R** responsible (does the work) · **A** accountable (one per SOP; signs off) · **C** consulted (gives input before) · **I** informed (told after).

| SOP | finance-manager | bookkeeper | accounts-receivable-specialist | accounts-payable-specialist | external-accountant | owner-ceo | account-executive | customer-success-manager | procurement-specialist | head-of-operations | line-manager | employee |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [001 Customer invoicing](sops/FIN-SOP-001-customer-invoicing.md) | **A** |  | **R** |  | C | C | C | C |  |  |  |  |
| [002 Collections & overdue](sops/FIN-SOP-002-collections-and-overdue-accounts.md) | **A** |  | **R** |  | C | C | C | C |  |  |  |  |
| [003 Supplier bills & payment runs](sops/FIN-SOP-003-supplier-bills-and-payment-runs.md) | **A** |  |  | **R** |  | C |  |  | C | C | C |  |
| [004 Expense claims](sops/FIN-SOP-004-expense-claims.md) | **A** |  |  | **R** | C | I |  |  |  |  | C | C |
| [005 Bank & card reconciliation](sops/FIN-SOP-005-bank-and-card-reconciliation.md) | **A** | **R** | C | C |  | I |  |  |  |  |  |  |
| [006 Month-end close](sops/FIN-SOP-006-month-end-close.md) | **A** | **R** | C | C | C | I |  |  |  |  |  |  |
| [007 Budget & variance review](sops/FIN-SOP-007-budget-and-variance-review.md) | **R** |  |  |  |  | **A** | C |  |  | C | C |  |
| [008 Cash flow forecast](sops/FIN-SOP-008-cash-flow-forecast.md) | **R** | C | C | C |  | **A** | C |  |  | C |  |  |
| [009 Tax & compliance calendar](sops/FIN-SOP-009-tax-and-compliance-calendar.md) | **R** | C |  |  | C | **A** |  |  |  |  |  |  |

Note: on SOP 007 and SOP 008, `account-executive` represents Sales input where a small business has no separate `head-of-sales`; in larger teams `head-of-sales` or `sales-manager` provides the revenue plan and weekly commit forecast.

## How roles collapse in a small business

One person often wears three or four finance hats. Keep the RACI anyway: it shows where an independent check is still required.

| Team size | Who holds what | Where agents help most |
|---|---|---|
| **Solo / founder-led (1–3)** | The owner holds `owner-ceo` and `finance-manager` (a bookkeeper or outsourced accountant prepares the work; the owner reviews and approves). A part-time or outsourced bookkeeper holds `bookkeeper`, `accounts-receivable-specialist` and `accounts-payable-specialist`. An outside firm is `external-accountant`. | `prepare-invoices`, `chase-overdue-invoices` and `reconcile-accounts` draft routine work at A1 so the owner only reviews and approves |
| **Small team (4–15)** | The owner holds `finance-manager` (reviewing and approving bills, reconciliations and the monthly pack, and releasing payments); an office manager or part-time bookkeeper prepares day-to-day AR, AP and reconciliations; the external accountant handles tax and year-end. | `process-supplier-bills` and `review-expense-claims` catch mismatches and missing receipts before the owner's weekly payment review; `forecast-cash-flow` keeps a 13-week view live |
| **Growing team (15–50)** | A dedicated `finance-manager` (or controller) plus a `bookkeeper` who splits AR and AP, with an `external-accountant` for tax. | `run-month-end-close` and `analyze-budget-variance` shorten the close and give department leads clear variance packs |
| **Larger (50+)** | Separate `accounts-receivable-specialist`, `accounts-payable-specialist`, `bookkeeper` and `finance-manager`. | Consistent controls, audit trails and segregation across high transaction volume |

## Separation of duties

Money is lost most often when one person can invent a payee, approve the bill and send the cash. Enforce these splits:

- **Supplier setup vs payment release:** whoever enters or changes a supplier's bank details in the accounting or banking system must not approve or release any payment to that supplier.
- **Invoicing vs credit notes and write-offs:** the person who issues customer invoices and applies cash does **not** approve credit notes or bad-debt write-offs on their own.
- **Expense claimant vs approver:** nobody approves their own expense claim or company card spend. Line-manager claims go to `owner-ceo`; when `owner-ceo` also holds `finance-manager`, `bookkeeper` flags owner card and expense items onto an owner-spend/draw schedule for `external-accountant` review (otherwise `finance-manager` reviews them in the month-end pack).
- **Reconciliation preparer vs reviewer:** the person who reconciles bank and card accounts (`bookkeeper`) is not the person who signs off the reconciliation (`finance-manager` or `owner-ceo`).
- **How small businesses compensate when one bookkeeper does AR, AP and reconciliations:**
  1. Only the `owner-ceo` (never the bookkeeper) releases bank payments; in a business too small to separate bank-detail entry from payment approval, the owner reviews every bank-detail change and approves the next payment run, and the bank's dual approval is switched on where available.
  2. Before releasing a payment run, the owner inspects the underlying bills and any phone-verification log (confirmed via an independently sourced number) for new or changed bank details.
  3. Bank statements go directly to the owner (read-only login or downloaded PDF) for a monthly five-minute spot-check against the signed reconciliation, alongside the accounting system's audit log of credit notes, voided invoices and manual journals.
- **Agents never hold approval or release authority.** Moving money, approving exceptions and changing bank details are human actions (see [governance](../00-company-foundations/governance-and-autonomy.md#hard-stops)).
