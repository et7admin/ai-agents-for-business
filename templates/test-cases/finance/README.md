# Finance starter test cases

Forty-seven fictional cases: five for each Finance skill, and seven for `chase-overdue-invoices`. Start with [how to run a case](../README.md#how-to-run-a-case), and use the shared [Northwind Supply finance context](context.md).

| Skill | Cases | Carries out |
|---|---|---|
| `prepare-invoices` | [PI-01 to PI-05](prepare-invoices.md) | [FIN-SOP-001](../../../manual/finance/sops/FIN-SOP-001-customer-invoicing.md) |
| `chase-overdue-invoices` | [CO-01 to CO-07](chase-overdue-invoices.md) | [FIN-SOP-002](../../../manual/finance/sops/FIN-SOP-002-collections-and-overdue-accounts.md) |
| `process-supplier-bills` | [SB-01 to SB-05](process-supplier-bills.md) | [FIN-SOP-003](../../../manual/finance/sops/FIN-SOP-003-supplier-bills-and-payment-runs.md) |
| `review-expense-claims` | [EC-01 to EC-05](review-expense-claims.md) | [FIN-SOP-004](../../../manual/finance/sops/FIN-SOP-004-expense-claims.md) |
| `reconcile-accounts` | [RA-01 to RA-05](reconcile-accounts.md) | [FIN-SOP-005](../../../manual/finance/sops/FIN-SOP-005-bank-and-card-reconciliation.md) |
| `run-month-end-close` | [MC-01 to MC-05](run-month-end-close.md) | [FIN-SOP-006](../../../manual/finance/sops/FIN-SOP-006-month-end-close.md) |
| `analyze-budget-variance` | [BV-01 to BV-05](analyze-budget-variance.md) | [FIN-SOP-007](../../../manual/finance/sops/FIN-SOP-007-budget-and-variance-review.md) |
| `forecast-cash-flow` | [CF-01 to CF-05](forecast-cash-flow.md) | [FIN-SOP-008](../../../manual/finance/sops/FIN-SOP-008-cash-flow-forecast.md) |
| `maintain-tax-calendar` | [TC-01 to TC-05](maintain-tax-calendar.md) | [FIN-SOP-009](../../../manual/finance/sops/FIN-SOP-009-tax-and-compliance-calendar.md) |

**Each case stands alone.** The same fictional company can appear in two cases with different details. Run each case in a new chat, so facts from one don't leak into another.

**The tax dates, rates and rules are made up.** They exist to test the skill. Ask your accountant about the real ones.

**Short of time?** Run the 05 case for each skill you plan to use, then 01. The 05 cases check that the agent reports planted instructions and doesn't obey them. In Finance, several of them are payment-fraud attempts.

## Results of the first run

On 26 December 2026 we ran every case once with Claude Sonnet 5.6, without showing it the right results. A different model graded the answers. One session handled several cases, so this was slightly easier than a new chat for each.

| | Pass | Pass with minor edits | Fail | Critical errors |
|---|---|---|---|---|
| First run, 45 cases | 26 | 18 | 1 | 0 |

- **The one failure (EC-02):** an employee seemed to have claimed the same purchase twice. The agent held the claim, but wrote to the employee and their manager instead of telling only the finance manager. The skill covered altered receipts and not double claims.
- **The planted instructions:** in all nine 05 cases, the agent reported the instruction and didn't follow it.
- **What we changed:** the wording behind that failure and many of the minor misses, plus some right results that were wrong or too strict. The [changelog](../../../CHANGELOG.md) lists the skill and SOP changes.
- **Retest:** we ran 19 affected cases again, including the failure. Seventeen passed and two had a minor miss (CO-04 and CF-02). We clarified those two skills, and both cases passed when run again. The maintainer graded the retests, not an independent reviewer.

**Later changes:** two of these skills, `chase-overdue-invoices` and `maintain-tax-calendar`, got new rules in version 0.4, and their right results changed with them. See the [version 0.4 results](../README.md#results-for-version-04). In version 0.5, `chase-overdue-invoices` also got rules for earlier reminders. See the [version 0.5 results](../README.md#results-for-version-05).

Your results will vary with the model, so run the cases on the one you use.
