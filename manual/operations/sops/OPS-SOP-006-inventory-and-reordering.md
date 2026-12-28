---
id: OPS-SOP-006
title: Inventory and reordering
department: operations
version: 0.3.0
status: active
owner: head-of-operations
raci:
  responsible: [operations-coordinator]
  accountable: head-of-operations
  consulted: [procurement-specialist, finance-manager]
  informed: [project-manager, customer-success-manager, owner-ceo]
trigger: Weekly stock and reorder check, an item crossing its reorder point, a stock-out event, or a scheduled monthly/quarterly cycle count (for businesses that hold stock).
frequency: weekly reorder check, monthly/quarterly cycle counts
inputs:
  - Current stock ledger (on-hand, allocated/reserved and on-order quantities per SKU)
  - Historical consumption rate and upcoming project/order demand
  - Supplier lead times and minimum order quantities (OPS-SOP-002)
  - Physical cycle count sheets
outputs:
  - Updated ABC classification and reorder points
  - Purchase requests triggered under OPS-SOP-001 for items at or below reorder point
  - Stock-out containment and customer/project impact alerts
  - Completed cycle counts, variance investigations and human-approved adjustments
kpis: [OPS-KPI-010, OPS-KPI-011, OPS-KPI-009]
skills: [check-reorder-levels]
related_sops: [OPS-SOP-001, OPS-SOP-002, OPS-SOP-007, FIN-SOP-006]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-28
---

# OPS-SOP-006 Inventory and reordering

> **For businesses that hold stock:** use this procedure if your business holds products for sale, spare parts, field consumables or assembly materials. Pure services businesses with no physical stock may skip this SOP.

## Purpose
Keep critical parts and products in stock without tying up cash in dead inventory, and keep the stock ledger honest through regular blind cycle counts rather than disruptive once-a-year scrambles.

## Scope
**In:** stocked products, raw materials, spare parts and field consumables; ABC item classification; reorder point calculation; stock-out response; cycle counting; variance investigation and stock write-off requests.
**Out:** placing supplier purchase orders ([OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md)), IT laptop/device asset tracking (IT), and accounting valuation methodology and year-end financial postings (Finance).

## Trigger
Every Monday for reorder checks (or daily if order volume is high), immediately when an item hits zero available stock, and on the monthly/quarterly cycle-count calendar.

## Item classification (ABC) and count cadence
Classify active SKUs at least twice a year by annual usage value or operational criticality:
- **Class A (critical / top ~70–80% of usage value or job-stopping parts):** count **monthly**; tight variance tolerance (e.g. ±1% or 0 units on high-value items).
- **Class B (moderate value / steady movers):** count **quarterly**; moderate tolerance (e.g. ±3%).
- **Class C (low-cost consumables / fasteners / packaging):** count **semiannually**; two-bin or simple visual reorder rules work well.

## Reorder formulas
- **Available stock** = `On hand − Reserved for jobs/orders` (excludes unreceived open POs; hits a stock-out when `≤ 0`, tracked in [OPS-KPI-010](../kpis.md#ops-kpi-010))
- **Inventory position** = `Available stock + On open approved PO` (compared against the reorder point so open POs are not ordered twice)
- **Reorder point** = `Average daily usage × (Supplier lead time + Days between checks) + Safety stock`
  - **Days between checks** is 7 for a weekly check and 1 for a daily one. An item just above its reorder point waits until the next check, so the stock has to last that long too.
  - Count usage and both numbers of days the same way: all in calendar days, or all in working days.
  - Example: 12 a day, 7 days' lead time, a weekly check and 30 safety stock give `12 × (7 + 7) + 30 = 198`. Without the days between checks it would be 114, and the shelf could be empty before the delivery comes.

Set **safety stock** higher for Class A items and suppliers with variable lead times. Recalculate reorder points quarterly or when demand shifts noticeably (`OPS-4`).

## Procedure

**Reordering and stock-outs**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Compare available stock (for stock-outs) and inventory position (for reorders) against reorder points across active SKUs, factoring in upcoming project or seasonal demand | operations-coordinator | A0 | Reorder report |
| 2 | Draft a purchase request under [OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md) for every SKU whose inventory position is at or below its reorder point, using the confirmed replenishment target, minimum order quantity and pack size (if no target is set, propose a provisional quantity with its basis or ask before ordering) | procurement-specialist | A1 | Draft purchase request(s) |
| 3 | If an active SKU hits a stock-out (`Available stock ≤ 0`) or threatens a committed job, check substitutes/other locations, ask `procurement-specialist` for expedited supplier options, and alert affected `project-manager` or `customer-success-manager` the same day | operations-coordinator | A2 | Stock-out alert & options |

**Cycle counting and adjustments**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 4 | Generate a **blind** cycle count sheet (SKU, location and unit of measure, *without* printing system quantity) for the items due this period, using an automated export or someone other than the physical counter so the counter does not see system quantities | operations-coordinator | A1 | Blind count sheet |
| 5 | Count the physical stock while movements in that bin are paused, and record exact quantities | operations-coordinator | A0 | Completed count sheet |
| 6 | Compare physical counts with system quantities; for any variance outside tolerance, have a different person recount the bin independently before any adjustment | operations-coordinator | A0 | Variance report |
| 7 | Investigate confirmed variances (unlogged job usage, receiving error, damage, shrinkage) and log damaged/defective stock under [OPS-SOP-007](OPS-SOP-007-quality-and-corrective-action.md) | operations-coordinator | A1 | Root-cause & write-off request |
| 8 | Approve stock adjustments and any damaged/obsolete write-off (human decision; co-approved by `finance-manager` above the write-off threshold in `OPS-4`) | head-of-operations | A0 | Signed-off adjustment approval |
| 9 | Post the approved adjustment entry in the stock ledger (never delete historical records) and send the approved write-off summary to `finance-manager` for the month-end close ([FIN-SOP-006](../../finance/sops/FIN-SOP-006-month-end-close.md)) | operations-coordinator | A0 | Ledger reconciled |

## Decision rules
- **Never order automatically:** crossing a reorder point creates a draft purchase request for [OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md); a human approves spend and places the order.
- **Blind counts are mandatory:** counters must count what is on the shelf, not confirm a number printed on paper.
- **Separation of count and write-off:** the person who counted a bin may not approve writing off missing stock from it. If `head-of-operations` counted the bin, route that approval to the alternate approver named in `OPS-4` or ask `finance-manager` to identify an authorized independent replacement for `head-of-operations`. `finance-manager` must still co-approve every write-off above the `OPS-4` threshold.
- **Dead and expiring stock:** review items with zero movement in 180+ days (or approaching shelf-life expiry) quarterly with `head-of-operations` and `finance-manager` before reordering similar SKUs.

## Quality checks
- [ ] Reorder points use supplier lead times confirmed within the last 6 months.
- [ ] Every Class A item was counted on schedule this month ([OPS-KPI-011](../kpis.md#ops-kpi-011)).
- [ ] Variances outside tolerance had a recount and a written reason before adjustment.
- [ ] Every stock write-off has human approval on file and was shared with Finance.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Stock-out blocks an active customer project or order | Notify PM/CS immediately; present substitute or expedite cost options before promising a new date | head-of-operations, customer-success-manager |
| Repeated unexplained shrinkage or suspected theft | Secure the storage area and escalate privately; do not accuse individuals | head-of-operations, finance-manager |
| Supplier discontinues a critical Class A part or doubles lead time | Source and onboard an alternate supplier ([OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md)) and adjust safety stock | procurement-specialist, head-of-operations |

## Records
Reorder reports, blind count sheets, variance investigations, write-off approvals and stock adjustment audit logs. Retain inventory adjustment and write-off records per Finance's tax/audit retention schedule.

## Agent notes
[`check-reorder-levels`](../../../departments/operations/skills/check-reorder-levels/SKILL.md) calculates available stock, inventory position and reorder points, flags items to reorder or at stock-out risk, generates blind cycle-count lists, compares count sheets against system exports, and drafts [OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md) purchase requests and adjustment requests (steps 1–2, 4 and 6–7 at **A0/A1**, internal stock-out alerts at step 3 at **A2** after approval). Placing supplier orders, approving write-offs, editing financial ledgers and deleting stock history are human actions ([hard stops](../../00-company-foundations/governance-and-autonomy.md#hard-stops)).
