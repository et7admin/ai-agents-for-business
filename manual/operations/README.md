# Operations

**Purpose:** deliver what the business sold on scope, on time and to standard, buy from reliable suppliers without waste or fraud, keep people, sites and stock ready for work, and keep the company's procedures sharp as it grows.

> **How this manual handles business types:** these procedures work out of the box for a **services business** (consulting, agencies, trades, managed services, software implementation) and adapt cleanly to field crews. Inventory-specific procedures and steps are marked **for businesses that hold stock**—if your business holds no physical stock, skip [OPS-SOP-006](sops/OPS-SOP-006-inventory-and-reordering.md) and the stock KPIs.

## Scope
**In:** purchase requests and ordering, supplier due diligence and scorecards, project intake and kickoff, project tracking, change control and closure, delivery capacity and scheduling, inventory and reordering (for businesses that hold stock), quality checks and corrective action, facilities, maintenance and workplace health and safety reporting, and company-wide SOP change requests.

**Out:** bill matching, payment runs and accounting entries (Finance), setting up or changing supplier bank details (Finance), contract law and drafting non-standard legal terms (Legal), selling and commercial pricing policy (Sales / owner-ceo), post-delivery customer health and renewals (Customer Success), IT access, security administration and device setup (IT), hiring, payroll and employee discipline (HR).

## Outcomes and headline KPIs
| Outcome | KPI |
|---|---|
| Customer and internal projects finish on time | [OPS-KPI-001 On-time project delivery](kpis.md#ops-kpi-001) |
| Delivery capacity is balanced, not overloaded or idle | [OPS-KPI-006 Delivery capacity utilization](kpis.md#ops-kpi-006) |
| Spend goes through approved purchase orders | [OPS-KPI-007 Purchase order compliance](kpis.md#ops-kpi-007) |
| Work passes quality checks the first time | [OPS-KPI-012 First-time quality pass rate](kpis.md#ops-kpi-012) |
| Company SOPs stay current and trusted | [OPS-KPI-015 SOP review currency](kpis.md#ops-kpi-015) |

All KPIs: [kpis.md](kpis.md). How the agents, skills and procedures connect: [map.md](map.md).

## Standard project stages and health

Use these stages across delivery so everyone means the same thing. Map your project tool's status names to them in `business-context.md` (section 10, `OPS-3`). A project moves forward only when its **exit criteria** are met.

| Stage | Meaning | Exit criteria (all required) |
|---|---|---|
| **1 Intake** | Handed off from sales or approved internally | Handoff package ([SAL-SOP-006](../sales/sops/SAL-SOP-006-closed-deal-handoff.md)) or internal brief checked; scope, exclusions and acceptance criteria clear; project manager assigned ([OPS-SOP-003](sops/OPS-SOP-003-project-intake-and-kickoff.md)) |
| **2 Planned** | Ready to start | Milestones, baseline hours/budget, quality checkpoints and RAID log created; capacity confirmed ([OPS-SOP-005](sops/OPS-SOP-005-capacity-and-scheduling.md)); delivery inputs sent to Customer Success for the customer kickoff ([CS-SOP-005](../customer-success/sops/CS-SOP-005-new-customer-onboarding.md)) or internal kickoff booked |
| **3 Active** | Work in progress | Customer kickoff held ([CS-SOP-005](../customer-success/sops/CS-SOP-005-new-customer-onboarding.md), or internal sponsor kickoff for internal projects); weekly RAG status and RAID log current; any scope, date or price change under formal change control ([OPS-SOP-004](sops/OPS-SOP-004-project-status-change-and-closure.md)) |
| **4 Acceptance** | Ready for sign-off | Deliverables complete and passed internal quality check ([OPS-SOP-007](sops/OPS-SOP-007-quality-and-corrective-action.md)); submitted to customer or sponsor against acceptance criteria |
| **Closed complete** | Accepted and wrapped up | Written acceptance sign-off received; final billing handoff sent to Finance; closure review and lessons learned recorded ([OPS-SOP-004](sops/OPS-SOP-004-project-status-change-and-closure.md)) |
| **On hold / Cancelled** | Paused or stopped | Written confirmation from customer or sponsor; reason recorded; scheduled capacity released; Finance notified |

### Weekly RAG health rules

| Status | Meaning | Required action |
|---|---|---|
| **Green** | On track for agreed scope and milestone dates, projected hours/spend less than 10% over baseline, and no unmitigated blockers | Continue weekly tracking |
| **Amber** | Internal milestone slipping up to 5 business days within contingency (or more than 5 business days only if a dated recovery plan protects all agreed customer dates), hours or spend trending 10–20% over baseline, or a dependency/risk needing action this week | Named recovery plan in the weekly update |
| **Red** | Will miss any agreed customer date (or an internal milestone slips more than 5 business days with no viable recovery plan), exceed baseline hours/budget by more than 20%, fail an acceptance criterion, or has a blocker the project manager cannot clear | Escalate same day to `head-of-operations` (and `customer-success-manager` / `account-executive` on customer work) |

## Procedures

| SOP | Title | Main role | Skill(s) |
|---|---|---|---|
| [OPS-SOP-001](sops/OPS-SOP-001-purchase-requests-and-ordering.md) | Purchase requests and ordering | procurement-specialist | `prepare-purchase-request` |
| [OPS-SOP-002](sops/OPS-SOP-002-supplier-onboarding-and-review.md) | Supplier onboarding and performance review | procurement-specialist | `review-supplier` |
| [OPS-SOP-003](sops/OPS-SOP-003-project-intake-and-kickoff.md) | Project intake and kickoff | project-manager | `kick-off-project` |
| [OPS-SOP-004](sops/OPS-SOP-004-project-status-change-and-closure.md) | Project status, change control and closure | project-manager | `report-project-status`, `assess-change-request` |
| [OPS-SOP-005](sops/OPS-SOP-005-capacity-and-scheduling.md) | Capacity and scheduling | operations-coordinator | `plan-capacity` |
| [OPS-SOP-006](sops/OPS-SOP-006-inventory-and-reordering.md) | Inventory and reordering *(for businesses that hold stock)* | operations-coordinator | `check-reorder-levels` |
| [OPS-SOP-007](sops/OPS-SOP-007-quality-and-corrective-action.md) | Quality checks and corrective action | project-manager, operations-coordinator | `log-quality-issue` |
| [OPS-SOP-008](sops/OPS-SOP-008-facilities-and-internal-requests.md) | Facilities and internal requests | operations-coordinator | `handle-facilities-request` |
| [OPS-SOP-009](sops/OPS-SOP-009-process-improvement-and-sop-changes.md) | Process improvement and SOP change requests | operations-coordinator | `propose-sop-change` |

End-to-end flows: [workflows.md](workflows.md). Who does what: [roles-and-raci.md](roles-and-raci.md). Tools and connectors: [tools-and-mcp.md](tools-and-mcp.md).

## Interfaces with other departments
| With | Operations receives | Operations gives |
|---|---|---|
| Sales | Closed-won handoff packages ([SAL-SOP-006](../sales/sops/SAL-SOP-006-closed-deal-handoff.md)); pipeline demand signals; commercial approval on change requests ([SAL-SOP-004](../sales/sops/SAL-SOP-004-proposal-and-quote.md)) | Delivery feasibility and lead-time input before proposals; commercial change requests; delivery lessons for win/loss |
| Customer Success | Customer health context, escalations and onboarding coordination | Project status, early warning on Red/Amber risks, quality issue containment, clean transition at project closure |
| Finance | Department budgets, spend limits, supplier bank verification, payment status | Approved purchase orders and receipt confirmations for accounts payable; project milestone/completion sign-offs for invoicing; approved stock write-offs |
| IT | Security and data-handling reviews for software/cloud suppliers; account and device provisioning | Purchase requests for approved hardware and software; supplier offboarding notices to revoke access; physical site security requests |
| HR | New-hire start dates, leave records, overtime rules, contractor classification guidance | Staffing capacity gaps, subcontractor requests, workplace health and safety incident reports |
| Legal | Contract templates, review of non-standard supplier or change-order terms, regulatory advice | Supplier contracts with risk summaries; incident facts when legal or regulatory review is needed |
| Owner / CEO | Strategic priorities, capital/spend authority, approval of major governance or autonomy changes | Weekly operations summary, capacity outlook, major supplier or delivery escalations |

## Agents in this department
[`departments/operations/`](../../departments/operations/): the `operations-coordinator`, `project-manager` and `procurement-specialist` role agents plus 10 skills.
