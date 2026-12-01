# Finance workflows

## Cash, payables and close (end to end)

```mermaid
flowchart TD
  subgraph O2C["Order to cash"]
    HO["Signed deal handoff<br/>SAL-SOP-006"] --> INV["Prepare & check invoice<br/>FIN-SOP-001"]
    INV --> SENT["Invoice sent"]
    SENT -- "paid on time" --> REC
    SENT -- "past due" --> COL["Collections ladder<br/>FIN-SOP-002"]
    COL -- "dispute" --> DISP["Route to account owner<br/>pause reminders"]
    DISP -- "credit approved (human)" --> CN["Issue credit note<br/>FIN-SOP-001"]
    COL -- "collected" --> REC
  end

  subgraph P2P["Procure to pay & expenses"]
    BILL["Supplier bill arrives"] --> MATCH["3-way match & fraud check<br/>FIN-SOP-003"]
    MATCH -- "bank change?" --> CALL["Phone callback on<br/>independent number (human)"]
    CALL --> APPB["Bill approval by limit<br/>(human)"]
    MATCH -- "matched" --> APPB
    EXP["Expense claim / card spend<br/>FIN-SOP-004"] --> POL["Receipt & policy check"]
    POL --> APPE["Line-manager approval<br/>(human)"]
    APPB --> RUN["Prepare payment run<br/>FIN-SOP-003"]
    APPE --> RUN
    RUN --> REL["Release payment in bank<br/>(authorized human only)"]
    REL --> REC
  end

  REC["Bank & card reconciliation<br/>FIN-SOP-005"] --> CLOSE["Month-end close & lock<br/>FIN-SOP-006"]
  CLOSE --> BVA["Budget vs actual review<br/>FIN-SOP-007"]
  CLOSE --> TAX["Tax & compliance workpapers<br/>FIN-SOP-009"]
  COL --> CF["Rolling 13-week cash forecast<br/>FIN-SOP-008"]
  RUN --> CF
  TAX --> CF
```

## Weekly and monthly rhythm

```mermaid
flowchart LR
  D["Daily / per event:<br/>invoice handoffs (001)<br/>capture bills (003)"] --> W1["Monday:<br/>bank match (005)<br/>AR aging & reminders (002)"]
  W1 --> W2["Mid-week:<br/>expense checks (004)<br/>payment run prep & release (003)"]
  W2 --> W3["Thursday / Friday:<br/>13-week cash forecast (008)<br/>tax calendar check (009)"]
  W3 --> M1["Working days 1–5:<br/>month-end close (006)"]
  M1 --> M2["Working days 6–10:<br/>variance review with owners (007)"]
```

| When | What | SOP | Skill |
|---|---|---|---|
| Within 1–2 business days of closed-won handoff or billing milestone | Verify contract, draft and send invoice | FIN-SOP-001 | `prepare-invoices` |
| Before each recurring billing cycle | Check cancellations, pauses and plan changes | FIN-SOP-001 | `prepare-invoices` |
| Every Monday | Refresh AR aging, pause disputed accounts, draft overdue reminders | FIN-SOP-002 | `chase-overdue-invoices` |
| Daily as bills arrive; payment batch weekly or biweekly | Match bills to POs/receipts, verify bank changes by phone, stage payment run | FIN-SOP-003 | `process-supplier-bills` |
| Weekly (and before month-end cutoff) | Check expense claims and company card receipts against policy | FIN-SOP-004 | `review-expense-claims` |
| Weekly matching; full sign-off at month-end | Match bank, card and processor feeds; investigate unmatched items | FIN-SOP-005 | `reconcile-accounts` |
| Working days 1–5 after month-end (starter target) | Post accruals/prepayments, complete reconciliations, review P&L and balance sheet, lock period | FIN-SOP-006 | `run-month-end-close` |
| Working days 6–10 after month-end; annual budget before year-end | Compare actuals with budget, explain material variances with owners, update reforecast | FIN-SOP-007 | `analyze-budget-variance` |
| Weekly (same day every week) | Roll the 13-week cash forecast forward, check prior-week accuracy, flag cash alerts | FIN-SOP-008 | `forecast-cash-flow` |
| Weekly horizon check; quarterly review with external accountant | Track upcoming filing prep windows, gather workpapers, confirm submissions | FIN-SOP-009 | `maintain-tax-calendar` |

## Where humans must act

These decisions and actions are never delegated to an agent, whatever `business-context.md` says (see [hard stops](../00-company-foundations/governance-and-autonomy.md#hard-stops)):

- **Releasing any payment, transfer, refund or reimbursement** in a bank portal, card platform or payment processor,
- **Verifying supplier or employee bank-detail changes** by calling an independently sourced or previously recorded phone number, and editing bank details in the master file,
- **Approving supplier bills, expense claims, credit notes, payment plans, service holds or bad-debt write-offs**,
- **Voiding or deleting posted ledger transactions**, or reopening a locked accounting period,
- **Signing off the month-end close, annual budget or reforecast**,
- **Giving tax, legal or accounting-standards interpretations, or signing and submitting statutory tax and regulatory filings** (handled by the `external-accountant` or an authorized officer).
