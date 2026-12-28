---
id: OPS-SOP-007
title: Quality checks and corrective action
department: operations
version: 0.2.1
status: active
owner: head-of-operations
raci:
  responsible: [project-manager, operations-coordinator]
  accountable: head-of-operations
  consulted: [customer-success-manager, procurement-specialist, line-manager, head-of-it, head-of-people, legal-counsel]
  informed: [owner-ceo]
trigger: A deliverable, service job or incoming supplier shipment reaches a scheduled quality checkpoint, or a defect, rework event, near miss or customer quality complaint is raised.
frequency: per checkpoint and per quality event; monthly CAPA review
inputs:
  - Deliverable, completed service checklist or incoming goods against PO/acceptance criteria
  - Quality checklist for the deliverable or job type
  - Defect report, customer complaint or audit finding
outputs:
  - Signed-off quality check (pass or rework list)
  - Logged non-conformance with severity and immediate containment
  - 5-Whys root cause analysis and CAPA plan with owners and due dates
  - Verified effectiveness check before CAPA closure
kpis: [OPS-KPI-012, OPS-KPI-013, OPS-KPI-009]
skills: [log-quality-issue]
related_sops: [OPS-SOP-003, OPS-SOP-004, OPS-SOP-001, OPS-SOP-002, OPS-SOP-008, OPS-SOP-009]
max_autonomy: A3
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# OPS-SOP-007 Quality checks and corrective action

## Purpose
Catch mistakes before the customer sees them, and when something does go wrong, fix the process that allowed it rather than patching the symptom twice. Good quality control blames broken checklists and unclear handoffs, not people.

## Scope
**In:** pre-delivery quality gates on projects and service jobs, incoming inspection on supplier deliveries, non-conformance logging, containment, 5-Whys root cause analysis, corrective and preventive actions (CAPA) and verification.
**Out:** individual employee performance management or discipline (HR / `line-manager`—a hard stop), cybersecurity or data-breach incident response (route immediately to `head-of-it` and `legal-counsel`), issuing customer refunds or credits (Finance / Sales approval).

## Trigger
Every project milestone or service job reaching its pre-delivery gate ([OPS-SOP-003](OPS-SOP-003-project-intake-and-kickoff.md), [OPS-SOP-004](OPS-SOP-004-project-status-change-and-closure.md)), incoming Critical/Standard supplier deliveries ([OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md)), or any reported quality failure or complaint.

## Non-conformance severity levels

| Severity | Definition | Containment & CAPA requirement |
|---|---|---|
| **Critical** | Safety risk, regulatory breach, suspected data exposure, or complete failure of a live customer deliverable | Contain immediately; escalate to `head-of-operations` (and IT/Legal/CS as applicable) within 1 hour; mandatory 5 Whys + verified CAPA |
| **Major** | Deliverable or incoming supplier lot fails an agreed acceptance criterion or PO specification (beyond isolated pre-delivery rework), causes customer-visible rework/delay, or is a Minor defect reaching its 3rd or further occurrence | Contain within 1 business day; mandatory 5 Whys + verified CAPA |
| **Minor** | Isolated internal rework caught at a pre-delivery gate before reaching the customer, or minor cosmetic issue fixed straight away | Fix and log for trend tracking; full CAPA only if a pattern emerges |

## Procedure

**Scheduled quality checkpoint**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Check the deliverable, job or incoming shipment item-by-item against its acceptance criteria, PO specification or service checklist (`operations-coordinator`, or the site receiver named in `business-context.md`, runs incoming-goods and routine service checks; reviewed by someone other than the sole author where team size allows) | project-manager | A1 | Completed quality checklist |
| 2 | Record Pass (clearing Stage 4 Acceptance or receipt) or Fail with specific rework items (`operations-coordinator`, or the site receiver named in `business-context.md`, signs off incoming-goods checks) | project-manager | A0 | Gate sign-off or rework list |

**Non-conformance and CAPA (when a check fails or a defect is reported)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 3 | Log the operational non-conformance (what, where, when, how detected, affected project/customer/supplier, severity)—route any workplace injury to [OPS-SOP-008](OPS-SOP-008-facilities-and-internal-requests.md) and any personal-data or security incident to [IT-SOP-006](../../it/sops/IT-SOP-006-security-incident-response.md) rather than a shared board | operations-coordinator | A3 | Non-conformance log entry |
| 4 | Contain the problem immediately: quarantine defective stock, halt faulty release, or coordinate customer communication with `customer-success-manager` | project-manager | A1 | Containment recorded |
| 5 | Run a **5-Whys** root cause analysis (below) for every Major or Critical issue (including any Minor defect reaching its 3rd or further occurrence, which escalates to Major), focusing on process, training, tool or supplier gaps | project-manager | A1 | Root cause summary |
| 6 | Define and approve **Corrective action** (fixes this instance and checks similar open items) and **Preventive action** (changes the checklist, template, supplier control or SOP via [OPS-SOP-009](OPS-SOP-009-process-improvement-and-sop-changes.md)), each with one owner and a due date (agent may draft; human approves) | head-of-operations | A0 | Approved CAPA plan |
| 7 | If a supplier caused the defect, send evidence to `procurement-specialist` for replacement/credit follow-up, tell accounts payable to hold the supplier bill under [FIN-SOP-003](../../finance/sops/FIN-SOP-003-supplier-bills-and-payment-runs.md) until resolved, and record it against the supplier scorecard ([OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md)) | operations-coordinator | A2 | Supplier quality notice |
| 8 | Carry out the actions and, after a defined check window (e.g. 30 days or the next 3 deliveries), verify the defect has not recurred before closing the CAPA | head-of-operations | A0 | Verified CAPA closed |

## Running a useful 5 Whys
Ask "why did the process allow this?" up to five times until you reach an actionable process change:
- *Bad root cause:* "human error / technician forgot." (Produces "tell people to be careful", which changes nothing.)
- *Good root cause:* "the pre-handover checklist did not include testing the backup restore step, and staging credentials differed from production." (Produces a concrete checklist addition.)

## Decision rules
- **Nothing bypasses a failed gate** without a written waiver from `head-of-operations` documenting why and how any gap will be closed.
- **Data or security exposure** spotted during a quality issue goes immediately to `head-of-it` and `legal-counsel`; do not paste sensitive leaked data into general tickets or AI chats.
- **No CAPA closes on promise alone:** Major and Critical CAPAs stay in *Pending verification* until Step 8 proves the fix worked in practice ([OPS-KPI-013](../kpis.md#ops-kpi-013)).
- **Customer credits, refunds or warranty commitments** require commercial/financial approval—never promise them inside a quality ticket.

## Quality checks
- [ ] Every deliverable reaching Stage 4 Acceptance has a completed pre-delivery checklist.
- [ ] Every Major and Critical non-conformance has containment within its target window, a process-level root cause, and named CAPA owners.
- [ ] Closed Major/Critical CAPAs record dated verification evidence, not just task completion.
- [ ] Recurring themes feed [OPS-SOP-009](OPS-SOP-009-process-improvement-and-sop-changes.md) SOP updates.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Defect involves physical safety hazard or injury | Trigger [OPS-SOP-008](OPS-SOP-008-facilities-and-internal-requests.md) emergency/safety workflow immediately | head-of-operations, head-of-people (and any HR safety contact in `OPS-5`) |
| Defect involves personal data or security incident | Stop spreading affected files; escalate immediately under [IT-SOP-006](../../it/sops/IT-SOP-006-security-incident-response.md) | head-of-it, legal-counsel |
| Customer demands compensation, refund or contract exit | Acknowledge the issue empathetically without admitting legal liability or promising money; escalate | customer-success-manager, head-of-operations, legal-counsel |
| CAPA is overdue by more than 5 business days | Review in the weekly operations meeting and reassign or unblock | head-of-operations |

## Records
Completed quality checklists, non-conformance register, 5-Whys analyses, CAPA plans and verification evidence. Retained for at least 3 years (longer if required by customer contracts or sector rules).

## Agent notes
[`log-quality-issue`](../../../departments/operations/skills/log-quality-issue/SKILL.md) logs operational non-conformance entries (with no injury or personal-data details) at **A3** (step 3, if `business-context.md` `OPS-A` allows), checks deliverables against checklists, suggests severity, drafts containment steps, guides a blame-free 5-Whys analysis and drafts the CAPA and verification plan (steps 1, 4–5 at **A1**, drafting step 6 for human approval at **A0**, and internal supplier alerts at step 7 at **A2** after approval). Passing a release gate, approving a CAPA plan, closing a Major/Critical CAPA, admitting legal liability, promising credits and making any HR/disciplinary judgment are human-only actions.
