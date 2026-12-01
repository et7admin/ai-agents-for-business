# Operations roles and RACI

Role IDs come from the [roles directory](../00-company-foundations/roles-directory.md).

## Roles

| Role | Owns | Typical weekly time on | Agent |
|---|---|---|---|
| **head-of-operations** | Delivery capacity, on-time quality, supplier base, workplace safety, internal procedures | Weekly ops review, escalations, spend/schedule approvals, supplier and SOP sign-off | — (use `operations-coordinator` and `project-manager`) |
| **project-manager** | Customer and internal projects on scope, time, budget and quality | Kickoffs, weekly RAG and RAID updates, change requests, quality gates, closures | [`project-manager`](../../departments/operations/agents/project-manager.md) |
| **operations-coordinator** | Scheduling, stock counts, facilities, maintenance, internal requests, SOP change admin | Capacity board, cycle counts, workplace tickets, safety logs, SOP updates | [`operations-coordinator`](../../departments/operations/agents/operations-coordinator.md) |
| **procurement-specialist** | Purchase requests, competitive quotes, purchase orders, supplier onboarding and scorecards | Quotes, PO prep, due diligence packs, supplier reviews and renewals | [`procurement-specialist`](../../departments/operations/agents/procurement-specialist.md) |

## RACI by procedure

**R** responsible (does the work) · **A** accountable (one per SOP; signs off) · **C** consulted (gives input before) · **I** informed (told after).

| SOP | head-of-operations | project-manager | operations-coordinator | procurement-specialist | employee | line-manager | head-of-sales | account-executive | head-of-marketing | head-of-customer-success | customer-success-manager | onboarding-specialist | finance-manager | accounts-payable-specialist | head-of-it | head-of-people | legal-counsel | owner-ceo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [001 Purchase requests & ordering](sops/OPS-SOP-001-purchase-requests-and-ordering.md) | **A** |  | C | **R** | C | C |  |  |  |  |  |  | C | I | C |  |  | C |
| [002 Supplier onboarding & review](sops/OPS-SOP-002-supplier-onboarding-and-review.md) | **A** |  |  | **R** |  |  |  |  |  |  |  |  | C | **R** | C | C | C | I |
| [003 Project intake & kickoff](sops/OPS-SOP-003-project-intake-and-kickoff.md) | **A** | **R** | C |  |  |  |  | C |  |  | C | C | I |  |  |  |  |  |
| [004 Project status, change & closure](sops/OPS-SOP-004-project-status-change-and-closure.md) | **A** | **R** | I |  |  |  |  | C |  |  | C |  | C |  |  |  |  | I |
| [005 Capacity & scheduling](sops/OPS-SOP-005-capacity-and-scheduling.md) | **A** | C | **R** | C |  | C |  | I |  |  | I |  | I |  |  |  |  |  |
| [006 Inventory & reordering](sops/OPS-SOP-006-inventory-and-reordering.md) | **A** | I | **R** | C |  |  |  |  |  |  | I |  | C |  |  |  |  | I |
| [007 Quality checks & corrective action](sops/OPS-SOP-007-quality-and-corrective-action.md) | **A** | **R** | **R** | C |  | C |  |  |  |  | C |  |  |  | C | C | C | I |
| [008 Facilities & internal requests](sops/OPS-SOP-008-facilities-and-internal-requests.md) | **A** |  | **R** | C | C | C |  |  |  |  |  |  |  |  | I | C | C | I |
| [009 Process improvement & SOP changes](sops/OPS-SOP-009-process-improvement-and-sop-changes.md) | **A** | I | **R** | I | C | C | C |  | C | C |  |  | C |  | C | C | C | C |

Notes on consulted roles:
- On **SOP 001**, `head-of-it` is consulted for software, cloud or hardware purchases ([IT-SOP-008](../it/sops/IT-SOP-008-new-software-and-vendor-review.md)); `operations-coordinator` is consulted on workplace and stock purchases; `line-manager`, `finance-manager` and `owner-ceo` are consulted when spend crosses their approval tier.
- On **SOP 002**, `head-of-people` (with `legal-counsel`) is consulted before engaging any individual or single-person contractor; `head-of-it` is consulted when a supplier provides software or handles company or customer data ([IT-SOP-008](../it/sops/IT-SOP-008-new-software-and-vendor-review.md)); `legal-counsel` reviews contracts and data-processing terms; Finance (`finance-manager` / `accounts-payable-specialist`) verifies and sets up supplier bank details under [FIN-SOP-003](../finance/sops/FIN-SOP-003-supplier-bills-and-payment-runs.md).
- On **SOP 003**, `onboarding-specialist` and `customer-success-manager` receive Operations' delivery plan and milestone dates to lead the single customer-facing kickoff under [CS-SOP-005](../customer-success/sops/CS-SOP-005-new-customer-onboarding.md).
- On **SOP 007** and **SOP 008**, `head-of-people` and `legal-counsel` are consulted on workplace injuries, serious hazards and regulatory reporting questions, and `head-of-it` is consulted on suspected personal-data or security incidents.
- On **SOP 009**, `head-of-operations` is accountable for running the company-wide change process, while each department head (`head-of-sales`, `head-of-marketing`, `head-of-customer-success`, `head-of-people`, `head-of-it`, `finance-manager`) is consulted, and the named `owner` of each SOP (usually that department head) approves changes to it; `owner-ceo` co-approves changes that raise `max_autonomy` or alter company-wide governance.

## How roles collapse in a small business

One person can wear all four hats. Keep the RACI anyway: it makes clear which steps need a second pair of eyes when you have one, and where extra care is needed when you don't.

| Team size | Who holds what | Where agents help most |
|---|---|---|
| **Solo / founder-led (1–3)** | The owner is `head-of-operations`, `project-manager` and `procurement-specialist`. A part-time admin or the owner is `operations-coordinator`. | `kick-off-project` and `report-project-status` keep client work structured; `prepare-purchase-request` and `review-supplier` keep quotes and supplier checks organized |
| **Small team (4–15)** | Owner or senior delivery lead is `head-of-operations`. Team leads act as `project-manager`. An office manager is `operations-coordinator` and `procurement-specialist`. | `plan-capacity` spots overload before dates slip; `assess-change-request` stops unpaid scope creep; `handle-facilities-request` keeps internal requests from interrupting delivery |
| **Growing team (15–50)** | Dedicated head of operations, one or two project managers, an operations coordinator, and a part-time or full-time buyer. | All 10 skills, moving status logging and routine ticket triage to A2/A3 once drafts prove reliable |
| **Larger (50+)** | Separate project delivery, procurement, inventory/warehouse, quality and facilities specialists. | Uniform intake, change control, supplier due diligence and CAPA discipline across teams and sites |

## Separation of duties

- **Requesting, approving, bank setup and paying are split:** the person who requests a purchase does not approve spend above their own limit, and Operations never sets up or edits supplier bank details. Finance confirms new or changed supplier bank details by phoning a number from an independent source, and whoever enters or changes a supplier's bank details in the accounting or banking system must not approve or release any payment to that supplier (in a business too small to separate them, the owner reviews every bank-detail change and approves the next payment run, with bank dual approval switched on where available).
- **Receiving vs ordering:** where headcount allows, the person who confirms goods or service receipt (`OPS-SOP-001`) is the requester or site receiver, not the buyer who placed the PO, and Finance matches PO + receipt + invoice before paying.
- **Stock counts vs stock write-offs:** the person who runs a physical count (`OPS-SOP-006`) does not approve their own inventory write-off; `head-of-operations` (with `finance-manager` above the write-off threshold) approves adjustments.
- **Quality review:** where possible, pre-delivery quality checks (`OPS-SOP-007`) are performed by someone who did not produce the deliverable alone.
- **Agents never approve:** spend, supplier contracts, customer scope/date/price changes, overtime, write-offs, regulatory filings and SOP changes are always approved by a human (see [governance](../00-company-foundations/governance-and-autonomy.md)).
