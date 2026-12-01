# Operations workflows

## Delivery: handoff to closure (end to end)

```mermaid
flowchart TD
  HO["Closed-won handoff (SAL-SOP-006)<br/>or approved internal request"] --> INT["Project intake & gap check<br/>OPS-SOP-003"]
  INT --> CAP{"Capacity available?<br/>OPS-SOP-005"}
  CAP -- "Shortfall" --> RES["Rebalance, approve overtime<br/>or onboard approved subcontractor"]
  RES --> PLAN
  CAP -- "Confirmed" --> PLAN["Stage 2 Planned:<br/>milestones, RAID, quality gates"]
  PLAN --> KO["Customer kickoff led by CS (CS-SOP-005)<br/>with Ops plan, or internal kickoff (OPS-SOP-003)"]
  KO --> ACT["Stage 3 Active:<br/>weekly RAG & RAID<br/>OPS-SOP-004"]
  ACT -- "Scope / date / price ask" --> CR["Assess change request<br/>OPS-SOP-004"]
  CR -- "Commercial impact" --> SAL["Sales prices & gets signature<br/>SAL-SOP-004 (human)"]
  SAL --> ACT
  CR -- "Schedule / internal only" --> HOO["head-of-operations approves<br/>(human)"]
  HOO --> ACT
  ACT --> QC{"Quality check passed?<br/>OPS-SOP-007"}
  QC -- "Non-conformance" --> CAPA["Contain, 5 Whys & CAPA<br/>OPS-SOP-007"]
  CAPA --> QC
  QC -- "Passed" --> ACC["Stage 4 Acceptance:<br/>customer / sponsor sign-off"]
  ACC --> CL["Closed complete:<br/>notify Finance & Customer Success,<br/>closure review"]
  CL -- "Recurring process gap" --> IMP["SOP change request<br/>OPS-SOP-009"]
```

## Procurement and stock flow

```mermaid
flowchart LR
  NEED["Purchase request (OPS-SOP-001)<br/>or reorder alert (OPS-SOP-006)"] --> QUO["Catalog check & quotes<br/>per spend tier (OPS-SOP-001)"]
  QUO --> SEC{"Software or data?<br/>IT-SOP-008"}
  SEC -- "Yes" --> ITC["IT security & data review<br/>(cleared / conditions / not cleared)"]
  ITC --> SUP{"Approved supplier?<br/>OPS-SOP-002"}
  SEC -- "No" --> SUP
  SUP -- "New supplier" --> DD["Due diligence, HR contractor check<br/>& contract review (OPS-SOP-002)"]
  DD --> FINB["Finance verifies bank details<br/>via independent callback (FIN-SOP-003)"]
  FINB --> APP
  SUP -- "Approved" --> APP["Human spend approval<br/>per OPS-SOP-001 matrix"]
  APP --> PO["Issue PO & place order<br/>(human hard stop)"]
  PO --> REC["Confirm receipt & quality<br/>OPS-SOP-001 / OPS-SOP-007"]
  REC --> AP["Match PO + receipt & pay<br/>FIN-SOP-003"]
```

## Weekly, monthly and quarterly rhythm

```mermaid
flowchart LR
  D["Daily:<br/>facilities & safety triage (OPS-SOP-008)<br/>purchase requests (OPS-SOP-001)"] --> M["Monday:<br/>capacity & schedule view (OPS-SOP-005)<br/>reorder check if holding stock (OPS-SOP-006)"]
  M --> W["Mid-week:<br/>project RAG & RAID updates<br/>OPS-SOP-004"]
  W --> R["Weekly ops review:<br/>Red/Amber projects, capacity,<br/>open CAPAs & urgent spend"]
  R --> MO["Monthly:<br/>ops KPIs, cycle counts (OPS-SOP-006),<br/>CAPA verification (OPS-SOP-007)"]
  MO --> Q["Quarterly:<br/>supplier scorecards (OPS-SOP-002)<br/>& SOP review (OPS-SOP-009)"]
```

| When | What | SOP | Skill |
|---|---|---|---|
| Within 1 business day of closed-won handoff | Check handoff, confirm capacity, build delivery plan and hand dates to CS kickoff (`CS-SOP-005`) | OPS-SOP-003 | `kick-off-project` |
| Same hour (urgent/safety) or within 1 business day (standard) | Triage facilities, maintenance and safety reports | OPS-SOP-008 | `handle-facilities-request` |
| Per purchase need | Validate request, check quotes policy, prepare approval and PO draft | OPS-SOP-001 | `prepare-purchase-request` |
| Before using a new supplier, and 60–90 days before the contract notice deadline | Supplier due diligence pack or performance scorecard | OPS-SOP-002 | `review-supplier` |
| Monday | Rolling 4–8 week capacity check and schedule conflict proposals | OPS-SOP-005 | `plan-capacity` |
| Weekly (businesses that hold stock) | Check stock against reorder points and plan cycle counts | OPS-SOP-006 | `check-reorder-levels` |
| Weekly before the operations review | Project RAG status, burn check and RAID log update | OPS-SOP-004 | `report-project-status` |
| Whenever scope, dates or deliverables change | Quantify impact, route commercial changes to sales, draft CR | OPS-SOP-004 | `assess-change-request` |
| At quality gates or when a defect/complaint occurs | Log non-conformance, draft 5 Whys and CAPA plan | OPS-SOP-007 | `log-quality-issue` |
| At project completion | Acceptance checklist, billing handoff and lessons learned | OPS-SOP-004 | `report-project-status` |
| Quarterly, or after 3+ recurring issues / a critical gap | Propose redlined SOP update with impact check | OPS-SOP-009 | `propose-sop-change` |

## Where humans must act

These decisions and actions stay with a human, whatever the autonomy settings in `business-context.md` say (see [hard stops](../00-company-foundations/governance-and-autonomy.md#hard-stops)):

- **Approving spend, issuing binding purchase orders, placing orders with suppliers, and signing or accepting supplier contracts or terms** ([OPS-SOP-001](sops/OPS-SOP-001-purchase-requests-and-ordering.md), [OPS-SOP-002](sops/OPS-SOP-002-supplier-onboarding-and-review.md)),
- **Verifying and entering supplier bank or payment details** (done out-of-band by Finance, never by Operations or an agent),
- **Committing delivery dates, scope, acceptance criteria or prices to a customer** ([OPS-SOP-003](sops/OPS-SOP-003-project-intake-and-kickoff.md), [OPS-SOP-004](sops/OPS-SOP-004-project-status-change-and-closure.md)),
- **Approving overtime or engaging subcontractors** ([OPS-SOP-005](sops/OPS-SOP-005-capacity-and-scheduling.md)),
- **Approving inventory write-offs or irreversible record deletions** ([OPS-SOP-006](sops/OPS-SOP-006-inventory-and-reordering.md)),
- **People or disciplinary decisions** arising from quality or safety investigations ([OPS-SOP-007](sops/OPS-SOP-007-quality-and-corrective-action.md), [OPS-SOP-008](sops/OPS-SOP-008-facilities-and-internal-requests.md)),
- **Emergency response and deciding whether a health and safety incident is reportable to a regulator, or filing any regulatory report** ([OPS-SOP-008](sops/OPS-SOP-008-facilities-and-internal-requests.md)),
- **Approving changes to SOPs, RACI accountability or autonomy levels** ([OPS-SOP-009](sops/OPS-SOP-009-process-improvement-and-sop-changes.md)).
