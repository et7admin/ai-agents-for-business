---
id: FIN-SOP-009
title: Tax and compliance calendar
department: finance
version: 0.3.1
status: active
owner: finance-manager
raci:
  responsible: [finance-manager]
  accountable: owner-ceo
  consulted: [bookkeeper, external-accountant]
  informed: []
trigger: Weekly horizon check of upcoming compliance milestones, quarterly calendar review with the external accountant, or a business change (new entity, state/country, hire location or product tax category).
frequency: weekly check, quarterly review with external accountant
inputs:
  - Current 12-month compliance calendar verified by the external accountant
  - Locked monthly or annual financial records and reconciliations (FIN-SOP-006)
  - Payroll, contractor and indirect-tax reports for the filing period
  - Notices or correspondence from tax or corporate authorities
outputs:
  - Up-to-date 12-month compliance calendar with owners and preparation milestones
  - Complete workpaper pack delivered to the external accountant on schedule
  - Reviewed filing signed and submitted by the responsible human or external accountant
  - Scheduled tax payment in FIN-SOP-008 / FIN-SOP-003 and archived filing confirmation
kpis: [FIN-KPI-014]
skills: [maintain-tax-calendar]
related_sops: [FIN-SOP-003, FIN-SOP-006, FIN-SOP-008]
max_autonomy: A1
review_cycle: quarterly
last_reviewed: 2026-12-27
---

# FIN-SOP-009 Tax and compliance calendar

## Purpose
Make sure every tax return, payroll filing, indirect-tax submission and corporate renewal is prepared cleanly, reviewed by a qualified professional and filed on time with the cash ready to pay it. Filing deadlines and rules depend entirely on your country, state or province, entity type and industry, so this SOP maintains the calendar **jointly with the `external-accountant`** rather than hard-coding dates.

## Scope
**In:** maintaining the rolling 12-month compliance calendar, spotting operational changes that trigger new registrations, gathering reconciled workpapers, coordinating review with the `external-accountant`, scheduling tax cash outflows and archiving filing proofs.
**Out:** providing tax or legal advice (that belongs to `external-accountant` and `legal-counsel`), and employment-law or data-privacy compliance outside financial/statutory filings. This is general information, not legal advice.

## Trigger
- **Weekly:** check the next 60 days of the calendar alongside [FIN-SOP-008](FIN-SOP-008-cash-flow-forecast.md).
- **Quarterly (and at fiscal year-end):** review the full 12-month calendar with the `external-accountant`.
- **Per event:** whenever the business hires in a new jurisdiction, sells into a new region, changes ownership/structure or receives an official tax/registry notice.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Maintain a rolling 12-month compliance calendar with the `external-accountant`, recording each obligation's jurisdiction, authority, filing frequency, official due date, payment due date, preparer and signer | finance-manager | A1 | Verified compliance calendar |
| 2 | Check the calendar weekly for obligations entering their preparation window, and confirm estimated tax outflows are included in the 13-week cash forecast ([FIN-SOP-008](FIN-SOP-008-cash-flow-forecast.md)) | finance-manager | A0 | 60-day horizon status |
| 3 | Assemble the reconciled workpaper pack from closed periods ([FIN-SOP-006](FIN-SOP-006-month-end-close.md)): trial balance, tax control reconciliations, sales/purchase tax registers, contractor summaries and fixed-asset additions | bookkeeper | A1 | Filing workpaper pack |
| 4 | Send the workpaper pack to the `external-accountant` (or internal preparer for routine indirect-tax returns) and answer preparation queries with cited ledger records | finance-manager | A1 | Pack delivered; queries answered |
| 5 | Prepare or review the draft return, advise on tax positions or elections, and confirm the final liability and payment instructions | external-accountant | A0 | Professional draft return |
| 6 | Reconcile the draft return back to the general ledger, resolve any book-to-tax differences and brief `owner-ceo` | finance-manager | A0 | Internal return check |
| 7 | Sign off and submit the filing (either `owner-ceo` / authorized officer or the `external-accountant` under formal authorization) before the deadline | owner-ceo | A0 | Filed return & submission receipt |
| 8 | Stage the tax payment under [FIN-SOP-003](FIN-SOP-003-supplier-bills-and-payment-runs.md) for human release using only verified government payment portals, and archive the return, receipt and adjusting journals | finance-manager | A1 | Payment staged; archive complete |

## Obligation categories to confirm with your external accountant
Ask your `external-accountant` to confirm which of these apply to your business and their exact dates:
- **Corporate / business income and franchise taxes:** annual returns and periodic estimated or installment payments.
- **Indirect taxes:** sales and use tax, VAT, GST or digital-services tax registrations, returns and threshold monitoring across customer regions.
- **Payroll and contractor filings:** wage withholdings, employer social/payroll taxes, year-end employee wage statements and annual contractor information returns (coordinated with HR / Payroll).
- **Corporate & statutory filings:** annual company/secretary-of-state reports, statutory financial statements, beneficial-ownership updates and business license renewals.
- **Business insurance & regulatory renewals:** workers' compensation audits, professional indemnity/general liability renewals and industry-specific permits.

## Starter countdown milestones
Adjust lead times in `business-context.md` (`FIN-4`) (annual income tax and audits need longer lead times than monthly indirect tax; agree them with your `external-accountant`):
- **T − 20 business days** *(or T − 45 business days for annual tax returns)*: confirm workpaper checklist and lock the relevant accounting periods ([FIN-SOP-006](FIN-SOP-006-month-end-close.md)).
- **T − 10 business days:** deliver complete workpapers to `external-accountant`.
- **T − 5 business days:** receive draft return, tie numbers to the ledger and confirm cash in [FIN-SOP-008](FIN-SOP-008-cash-flow-forecast.md).
- **T − 2 business days:** sign off, submit the filing, download the official receipt and stage the payment for human release. Confirm the release date and portal cutoff, and put the expected debit in that week's cash forecast.

**When the period ends too late for those dates,** as with most monthly returns, the books can't be locked by T − 20. Each milestone then moves only as far as it has to:

| Milestone | Due on the later of |
|---|---|
| Lock the books | T − 20, or the day the period's normal close finishes (starter: 5 working days after month-end) |
| Send workpapers | T − 10, or the next business day after that lock date |
| Draft return back and checked | T − 5, or T − 3 if the workpapers were due after T − 10 |
| Sign, file and stage payment | T − 2, always |

*Example:* a December return is due on Wednesday 20 January 2027, with 1 and 18 January as holidays. The close finishes on Friday 8 January, workpapers go out on Monday 11 January, the draft is back by Thursday 14 January (T − 3), and it is signed and filed on Friday 15 January (T − 2).

**The accountant needs time:** the draft is due at the earliest 2 business days after the workpapers go out. If a return that comes round every month or quarter is due too early for that, agree its own dates once with the `external-accountant` and write them in the calendar: close the accounts that return needs first (for a sales tax return, the sales register and the tax account), and leave the rest of the close until later.

If a return can't meet even these dates, tell the `external-accountant` and `owner-ceo` the same day, so there is time to look at an extension or an estimated payment.

## Decision rules
- **Never guess a deadline or tax rule:** if a deadline, nexus/registration threshold or deductibility question isn't confirmed in writing by the `external-accountant`, route the question to them rather than assuming. When routine indirect-tax returns are prepared internally by `bookkeeper`, `finance-manager` reconciles and reviews the draft in step 6 before submission.
- **Extension is not an extension to pay:** in many jurisdictions, extending a filing date does **not** extend the deadline to pay the tax owed (interest and late-payment penalties can still apply). Confirm payment requirements with the `external-accountant` well before the original due date. This is general information, not legal advice.
- **Official government notices:** open and log any tax authority letter the day it arrives, verify it is genuine (scammers send fake tax-lien and corporate-registry invoices — confirm with `external-accountant` or the official government portal), and respond through the `external-accountant`.

## Quality checks
- [ ] Full 12-month calendar was reviewed and confirmed with the `external-accountant` this quarter.
- [ ] Underlying books were closed and reconciled before workpapers went out.
- [ ] Official filing receipt and payment confirmation are saved for every completed item ([FIN-KPI-014](../kpis.md#fin-kpi-014)).
- [ ] Tax payment details came from the official tax portal or verified `external-accountant` instructions, never an unverified email or letter.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Business plans to hire in a new state/country or launch a new product/region | Flag to `external-accountant` **before** hiring or billing so registrations aren't late | finance-manager → external-accountant |
| Workpapers are delayed and a deadline is within 5 business days | Alert `external-accountant` immediately to assess an official extension or estimated payment | finance-manager → owner-ceo |
| Tax audit, penalty notice or demand letter arrives | Do not reply directly without review; verify authenticity and send straight to adviser | external-accountant, owner-ceo |

## Records
Master compliance calendar, workpaper packs, signed returns, official submission receipts, tax authority correspondence and payment proofs. Keep permanently or for the longest statutory audit window confirmed by the `external-accountant`.

## Agent notes
[`maintain-tax-calendar`](../../../departments/finance/skills/maintain-tax-calendar/SKILL.md) carries out steps 1–4 and drafts step 8 archive checklists at **A1**. It tracks countdown milestones, builds workpaper checklists from closed books, drafts status updates for the `external-accountant`, and flags missing documents or suspicious registry/tax scam letters. It **never** gives tax or legal advice, never invents statutory deadlines, never signs or files a return (hard stop), and never initiates tax payments (hard stop).
