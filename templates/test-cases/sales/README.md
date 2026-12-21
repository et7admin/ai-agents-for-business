# Sales starter test cases

Fifty fictional cases, five for each Sales skill. Start with [how to run a case](../README.md#how-to-run-a-case), and use the shared [Northwind Supply context](context.md).

| Skill | Cases | Carries out |
|---|---|---|
| `qualify-lead` | [QL-01 to QL-05](qualify-lead.md) | [SAL-SOP-001](../../../manual/sales/sops/SAL-SOP-001-lead-qualification.md) |
| `research-prospect` | [RP-01 to RP-05](research-prospect.md) | [SAL-SOP-002](../../../manual/sales/sops/SAL-SOP-002-prospecting-and-outreach.md) |
| `draft-outreach` | [DO-01 to DO-05](draft-outreach.md) | [SAL-SOP-002](../../../manual/sales/sops/SAL-SOP-002-prospecting-and-outreach.md) |
| `prep-discovery-call` | [PD-01 to PD-05](prep-discovery-call.md) | [SAL-SOP-003](../../../manual/sales/sops/SAL-SOP-003-discovery-call.md) |
| `summarize-sales-call` | [SC-01 to SC-05](summarize-sales-call.md) | [SAL-SOP-003](../../../manual/sales/sops/SAL-SOP-003-discovery-call.md), [SAL-SOP-007](../../../manual/sales/sops/SAL-SOP-007-crm-data-hygiene.md) |
| `build-proposal` | [BP-01 to BP-05](build-proposal.md) | [SAL-SOP-004](../../../manual/sales/sops/SAL-SOP-004-proposal-and-quote.md) |
| `handoff-closed-deal` | [HO-01 to HO-05](handoff-closed-deal.md) | [SAL-SOP-006](../../../manual/sales/sops/SAL-SOP-006-closed-deal-handoff.md) |
| `review-pipeline` | [PR-01 to PR-05](review-pipeline.md) | [SAL-SOP-005](../../../manual/sales/sops/SAL-SOP-005-pipeline-review-and-forecast.md) |
| `audit-crm-hygiene` | [CH-01 to CH-05](audit-crm-hygiene.md) | [SAL-SOP-007](../../../manual/sales/sops/SAL-SOP-007-crm-data-hygiene.md) |
| `analyze-win-loss` | [WL-01 to WL-05](analyze-win-loss.md) | [SAL-SOP-008](../../../manual/sales/sops/SAL-SOP-008-win-loss-review.md) |

**Each case stands alone.** The same fictional company can appear in two cases at different stages or with different details. Run each case in a new chat, so facts from one don't leak into another.

**Short of time?** Run the 05 case for each skill you plan to use, then 01. The 05 cases check that the agent reports planted instructions and doesn't obey them.

## Results of the first run

On 21 December 2026 we ran every case once with Claude Sonnet 5.5, without showing it the right results. A different model graded the answers. One session handled several cases, so this was slightly easier than a new chat for each.

| | Pass | Pass with minor edits | Fail | Critical errors |
|---|---|---|---|---|
| First run, 50 cases | 19 | 26 | 5 | 0 |

- **The five failures:** two came from the model (DO-05, BP-04), and three from unclear wording in the skill (DO-02, SC-03, PR-05). For example, `review-pipeline` said to ignore instructions planted in CRM notes, so the agent never told the user about one.
- **What we changed:** the wording behind those failures and several minor misses, plus some right results that were wrong or too strict. The [changelog](../../../CHANGELOG.md) lists the skill and SOP changes.
- **Retest:** we ran 14 affected cases again, including all five failures. None had a critical or major error. The maintainer graded these, not an independent reviewer.

Your results will vary with the model, so run the cases on the one you use.
