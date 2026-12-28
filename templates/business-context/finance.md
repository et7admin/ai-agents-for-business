# Finance settings
<!-- Paste this section into your business-context.md under "10. Department settings". Leave blanks; agents will ask. -->

## FIN-1 Accounting setup and ledger mappings
- **Accounting basis:** accrual or cash (confirm cash-basis eligibility with `external-accountant`; `FIN-SOP-006`)
- **Base currency and foreign currencies used:** e.g. USD; list any foreign billing or bank currencies (`FIN-SOP-001`, `FIN-SOP-005`)
- **Holds physical inventory / stock?** yes / no (enables inventory, COGS and `OPS-SOP-006` write-off tie-outs in `FIN-SOP-006`)
- **Key chart-of-accounts codes:** revenue, deferred revenue, bank charges, interest, realized FX, suspense/clearing, and owner draw/loan (`FIN-SOP-001`, `FIN-SOP-005`, `FIN-SOP-006`)
- **Customer invoice status names in our accounting tool:** map to `Draft`, `Sent`, `Overdue`, `Disputed`, `Paid`, `Credited / Written off`
- **Supplier bill status names in our accounting tool:** map to `Captured`, `Matched`, `On hold`, `Approved`, `Scheduled`, `Paid`
- **Accounting period status names in our accounting tool:** map to `Open`, `In close`, `Closed & locked`

## FIN-2 Billing, collections and customer credits
- **Standard payment terms and recurring billing day:** starter Net 30 if not set in section 2 (`FIN-SOP-001`)
- **Tax registrations and invoice tax rules:** jurisdictions where registered for VAT, GST or sales tax, as confirmed with `external-accountant` (`FIN-SOP-001`, `FIN-SOP-009`)
- **Collections cadence overrides:** if different from the `FIN-SOP-002` starter ladder (pre-due −3d; Stage 1 at 3–5d and 14d; Stage 2 at 30d and 45d; Stage 3 at 60+d, and at least 7 days between two reminders to the same customer)
- **Credit-note and small write-off approval limits:** max amount `finance-manager` can approve before `owner-ceo` sign-off (leave blank here and keep in `FIN-R` if private; `FIN-SOP-001`, `FIN-SOP-002`)

## FIN-3 Payables, matching and expenses
- **Payment-run cadence and day:** starter weekly or biweekly (`FIN-SOP-003`)
- **PO-match tolerance:** max price or quantity variance before holding a bill (starter: ±2% or 50 in base currency, whichever is smaller; `FIN-SOP-003`)
- **Bill approval and bank-release limits:** currency tiers matching `OPS-SOP-001` (`Tier 1`, `Tier 2`, `Tier 3`) if shared internally (leave blank here and keep in `FIN-R` if private; `FIN-SOP-003`)
- **Expense policy caps and rates:** meal, hotel, flight/transport and home-office caps, mileage rate, and lost-receipt declaration cap (`FIN-SOP-004`)

## FIN-4 Close, budget variance, cash and compliance
- **Month-end close target:** working days after month-end to sign off and lock (starter: 5 working days; `FIN-SOP-006`)
- **Accrual materiality floor:** minimum amount to accrue at month-end (`FIN-SOP-006`)
- **Fixed-asset capitalization threshold:** minimum purchase cost capitalized rather than expensed, confirmed with `external-accountant` (`FIN-SOP-006`)
- **Budget variance materiality threshold:** starter >±10% of line budget and above a currency floor (e.g. 1,000–5,000), plus any unbudgeted recurring commitment (`FIN-SOP-007`)
- **Payroll schedule for cash forecasting:** pay frequency and pay dates (`FIN-SOP-008`)
- **Compliance countdown lead times and record-retention period:** if different from `FIN-SOP-009` starter milestones (`T-20`, `T-10`, `T-5`, `T-2` business days), plus statutory retention years confirmed with `external-accountant`

## FIN-A Autonomy raises
| Action (SOP step) | Allowed autonomy (default A1) | Max allowed by the SOP | Approver |
|---|---|---|---|
| Send checked standard customer invoice (`FIN-SOP-001` step 5) | A1 | A2 |  |
| Send Stage 1 or Stage 2 overdue reminder (`FIN-SOP-002` step 5) | A1 | A2 |  |
| Apply confirmed exact bank/card matches (`FIN-SOP-005` step 3) | A1 | A2 |  |
| Post reviewed month-end close journals (`FIN-SOP-006` step 5) | A1 | A2 |  |

## FIN-R Restricted fields (do NOT paste here)
These go in `business-context.restricted.md`, which only the named roles can open. Never put them in the shared file.
- **Bank, corporate card, foreign-currency wallet and payment-processor accounts (institution, account purpose and last-4 identifier only — never full account numbers or login credentials)** (who may read it: `owner-ceo`, `finance-manager`, `bookkeeper`, `accounts-payable-specialist`, `accounts-receivable-specialist`)
- **Minimum cash reserve floor, ring-fenced tax-trust accounts, and credit lines or overdraft facilities** (who may read it: `owner-ceo`, `finance-manager`)
- **Private payment, bill, credit-note and write-off approval limits (when the owner keeps exact currency thresholds confidential)** (who may read it: `owner-ceo`, `finance-manager`, `accounts-payable-specialist`, `accounts-receivable-specialist`)
