---
id: OPS-SOP-009
title: Process improvement and SOP change requests
department: operations
version: 0.3.1
status: active
owner: head-of-operations
raci:
  responsible: [operations-coordinator]
  accountable: head-of-operations
  consulted: [employee, line-manager, head-of-sales, head-of-marketing, head-of-customer-success, head-of-people, head-of-it, finance-manager, legal-counsel, owner-ceo]
  informed: [project-manager, procurement-specialist]
trigger: Anyone in the company proposes a change to an SOP, KPI or linked agent skill; a CAPA (OPS-SOP-007) or win/loss review (SAL-SOP-008) recommends a process change; or a scheduled quarterly SOP review falls due.
frequency: per change request and quarterly review
inputs:
  - The current SOP, KPI definition and linked skill(s)
  - Evidence for the change (CAPAs, project closure lessons, agent draft edit patterns, regulatory or tool changes)
  - Company governance rules (governance-and-autonomy.md)
outputs:
  - Impact-checked redline of the SOP (and any linked KPI or skill)
  - Approval from the SOP owner (and owner-ceo for major/autonomy changes)
  - Version bump and updated last_reviewed date synced across manual and plugin files
  - Rollout note and training confirmation for affected roles
kpis: [OPS-KPI-015, OPS-KPI-013]
skills: [propose-sop-change]
related_sops: [OPS-SOP-007, OPS-SOP-004, SAL-SOP-008]
max_autonomy: A1
review_cycle: semiannual
last_reviewed: 2026-12-07
---

# OPS-SOP-009 Process improvement and SOP change requests

## Purpose
Give anyone in the business a simple, disciplined way to improve any SOP across this manual without breaking accountability, cross-department handoffs or agent safety guardrails. Procedures that cannot evolve get ignored; procedures edited casually create contradictions and unsafe automation.

## Scope
**In:** **company-wide**—applies to creating, updating or retiring any SOP across every department (whether maintained in a wiki/drive or in `manual/<dept>/sops/`), plus synchronized updates to KPI definitions, RACI tables and agent skills, and the quarterly SOP review ([operating rhythm](../../00-company-foundations/operating-rhythm.md)).
**Out:** one-off exceptions on a single deal or project (use that SOP's own escalation table), ad-hoc edits to `business-context.md` data fields that don't alter procedures (though raising autonomy in `business-context.md` section 8 or `<DEPT>-A` follows [governance and autonomy](../../00-company-foundations/governance-and-autonomy.md#raising-a-steps-level)).

## Trigger
A team member spots a broken or outdated step, agents repeatedly need the same manual edit on a draft, a CAPA ([OPS-SOP-007](OPS-SOP-007-quality-and-corrective-action.md)) or monthly win/loss review ([SAL-SOP-008](../../sales/sops/SAL-SOP-008-win-loss-review.md)) recommends a process change, or an SOP reaches its `review_cycle` date.

## Version bump rules
Per [governance and autonomy](../../00-company-foundations/governance-and-autonomy.md#ownership-and-review), bump `version` (`MAJOR.MINOR.PATCH`) according to the highest-impact change in the update:

| Change type | Version bump | Required approver |
|---|---|---|
| **Patch** (`0.1.0` → `0.1.1`): typos, clearer wording, examples or formatting—no step, rule or autonomy change | Patch | SOP `owner` |
| **Minor** (`0.1.0` → `0.2.0`): added, removed or reordered step, non-`accountable` RACI change (`responsible`, `consulted`, `informed`), new decision rule, checklist item, input/output or KPI link | Minor | SOP `owner` + `accountable` role (if different), consulting affected departments |
| **Major** (`0.1.0` → `1.0.0` or `1.x` → `2.0.0`): change to an approval limit, SOP `owner`, RACI `accountable` role, step autonomy or `max_autonomy`, or retiring an SOP | Major | SOP `owner` + `owner-ceo` (and `legal-counsel` if compliance-related) |

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Submit a change proposal naming the SOP ID, what is going wrong or changing, the evidence (incident count, CAPAs, tool/regulatory change or scheduled review) and the proposed fix | employee | A1 | Change request |
| 2 | Check the trigger threshold: confirm either 3+ occurrences (pattern, not anecdote), a safety, fraud, legal or hard-stop gap, an approved tool/regulatory/process change, or a scheduled `review_cycle` review | operations-coordinator | A0 | Triage decision |
| 3 | Run the **traceability and safety impact check** (below): RACI roles, hard stops, autonomy caps, KPIs, linked skills and downstream departments | operations-coordinator | A1 | Impact check |
| 4 | Draft the SOP redline and matching skill, RACI or KPI edits. Propose the version bump and use the confirmed review date for `last_reviewed`, leaving a placeholder while that date is unknown. | operations-coordinator | A1 | Redlined draft pack |
| 5 | Consult roles or departments affected by changed handoffs (and `legal-counsel` if legal/regulatory text changes) | operations-coordinator | A1 | Consultation notes |
| 6 | Review and approve (or reject with reasons) the redline—for an SOP in another department, that SOP's named `owner` (usually the department head) approves changes to it; `owner-ceo` co-approves any Major change | head-of-operations | A0 | Human owner approval |
| 7 | Publish the approved change: manual-only users update the SOP page, matching RACI/KPI tables and any uploaded chat-pack knowledge files in their wiki or shared drive (no Node.js required); repository maintainers run `npm run check` so generated files rebuild with zero validation errors | operations-coordinator | A0 | Published SOP & synced references |
| 8 | Announce the change to everyone in the SOP's RACI: 3-bullet summary of what changed, why, when it takes effect, and any walkthrough needed for Minor/Major updates | operations-coordinator | A1 | Rollout note & training log |

## Traceability and safety impact checklist
Before any SOP change goes for approval, check all seven items:
1. **Hard stops intact:** no step touching signing, moving money, out-of-policy pricing, people decisions, legal/regulatory statements, irreversible deletion, access/security settings or executive/regulator first contact is above `A1` ([governance](../../00-company-foundations/governance-and-autonomy.md#hard-stops)).
2. **Autonomy aligned:** every step's autonomy is `≤ max_autonomy`, and every linked skill's `metadata.sop_steps` lists the exact steps it covers with `metadata.autonomy` equal to the highest listed step. Autonomy rises one level at a time, backed by weeks of clean output.
3. **Roles valid:** every role in the step table exists in `roles.yaml` (or is a custom role confirmed in `business-context.md` section 6), appears in the SOP's `raci` (with exactly one `accountable` role), and matches the department's `roles-and-raci.md` row.
4. **Skills and agents synchronized:** if procedure steps, decision rules or outputs changed, linked `SKILL.md` files (including `**Approvals:**` for A2+ and `**Sensitive documents:**` where applicable) and role agents mirror the update.
5. **IDs permanent:** retired SOPs keep their ID with `status: retired`; numbers are never reused.
6. **Quarterly review hygiene:** during the quarterly review ([OPS-KPI-015](../kpis.md#ops-kpi-015)), update `last_reviewed` only after confirming with practitioners that the written steps match reality.
7. **Agent test cases rerun:** for a change to an SOP an agent supports or to its linked skill, the agent's named owner reruns its [test cases](../../../templates/agent-test-cases.md) against the bar in its [agent brief](../../../templates/agent-brief.md) before the change goes live, and records the result in the brief ([Adopting an agent](../../00-company-foundations/adopting-agents.md#5-keep-it-working)).

## Decision rules
- **One anecdote is a watch item, not an SOP rewrite**—unless it exposed a safety hazard, fraud vector, legal breach or missing hard stop.
- **No SOP change loosens company governance:** department SOPs may tighten [governance-and-autonomy.md](../../00-company-foundations/governance-and-autonomy.md), never weaken it.
- **Lower autonomy immediately on customer-facing agent errors:** if an A2/A3 step caused an external mistake, drop its live setting in `business-context.md` (section 8 / `<DEPT>-A`) and tighten connector write permissions back to `A1` the same day while investigating under [OPS-SOP-007](OPS-SOP-007-quality-and-corrective-action.md).

## Quality checks
- [ ] Change proposal cites concrete evidence, an approved tool/regulatory change or a scheduled review.
- [ ] All seven items in the traceability and safety impact checklist passed.
- [ ] Version number was bumped using the Patch / Minor / Major rule, and linked RACI/KPI/skill files were synced (for repository maintainers, `npm run check` passed with 0 errors).
- [ ] Affected people were notified (and briefed live for Major changes).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Urgent safety, security or fraud flaw found in an SOP | Issue an immediate interim halt/instruction from `head-of-operations` and the affected SOP's `owner`, then complete formal redline within 2 business days | head-of-operations, SOP owner, owner-ceo |
| Two departments disagree on a handoff step | Escalate with both options and the KPI/customer impact | owner-ceo |
| Someone asks to raise a hard-stop step to A2 or A3 | Decline; explain that hard stops stay human under company governance | head-of-operations → owner-ceo |

## Records
Change request, impact check, approval record, version history (wiki/drive history or git log) of the SOP/skill change and rollout communications.

## Agent notes
[`propose-sop-change`](../../../departments/operations/skills/propose-sop-change/SKILL.md) operates strictly at **A1** (steps 1–5 and 8): it evaluates evidence against the 3-incident / critical-gap / scheduled-review rule, runs the seven-point traceability, hard-stop and agent-test check, calculates the Patch/Minor/Major version bump, and drafts exact redlines for the SOP (plus any affected `SKILL.md`, RACI row or KPI) and a 3-bullet rollout announcement. An agent **never** approves or publishes changes to SOPs, governance rules or autonomy settings on its own.
