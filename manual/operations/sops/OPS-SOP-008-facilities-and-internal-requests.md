---
id: OPS-SOP-008
title: Facilities and internal requests
department: operations
version: 0.2.1
status: active
owner: head-of-operations
raci:
  responsible: [operations-coordinator]
  accountable: head-of-operations
  consulted: [employee, line-manager, procurement-specialist, head-of-people, legal-counsel]
  informed: [head-of-it, owner-ceo]
trigger: An employee reports a workplace, site, equipment or facilities request, a scheduled preventive maintenance task comes due, or a workplace hazard, near miss or health and safety incident occurs.
frequency: per event, plus scheduled maintenance calendar
inputs:
  - Internal request, maintenance alert, hazard report or incident details
  - Site/equipment maintenance schedule and approved facilities contractors (OPS-SOP-002)
  - Emergency contacts and named workplace safety responsible person (business-context.md, OPS-5)
outputs:
  - Triaged and resolved facilities or internal request within SLA
  - Completed preventive maintenance log
  - Factual hazard, near-miss or incident record stored in restricted safety records and routed to the responsible person
  - Corrective actions logged (OPS-SOP-007) and human regulatory-reporting review completed where applicable
kpis: [OPS-KPI-014, OPS-KPI-013]
skills: [handle-facilities-request]
related_sops: [OPS-SOP-001, OPS-SOP-002, OPS-SOP-007, IT-SOP-001]
max_autonomy: A3
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# OPS-SOP-008 Facilities and internal requests

## Purpose
Keep offices, work sites, vehicles and shared equipment safe, maintained and running smoothly so staff can focus on their jobs—and ensure every workplace hazard, near miss or injury is made safe, recorded accurately and escalated to the responsible person without delay.

## Scope
**In:** office and site requests, preventive and reactive maintenance, physical workspace setup, non-IT equipment/tools, and workplace health and safety hazard, near-miss and incident reporting.
**Out:** IT accounts, laptops, software and network support (route to IT), HR leave, payroll or employee-relations matters (route to HR), purchasing approval above limits ([OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md)), and legal determinations on regulatory incident reporting (made by `head-of-operations` / `owner-ceo` with `legal-counsel`).

## Trigger
A request, maintenance reminder, hazard report or workplace incident arrives through any channel, or a scheduled inspection/maintenance date is reached.

## Priority levels and response targets

| Priority | Examples | First response | Resolution / containment target |
|---|---|---|---|
| **P0 Emergency** | Immediate danger to life or health: fire, gas leak, live electrical hazard, active severe injury, unconscious person, active violence | **Immediate:** call emergency services and on-site responsible person first | Immediate make-safe by emergency services / trained responder |
| **P1 Urgent / Safety** | Contained safety hazard, workplace injury or illness once immediate danger is contained (phone leadership immediately if serious or beyond first aid), near miss, broken exterior lock/access, power/water outage stopping site work | Within 1 hour | Contained same day; incident routed immediately |
| **P2 Standard maintenance** | HVAC fault, non-urgent plumbing/lighting repair, faulty non-IT tool, visitor/site logistics | Within 1 business day | Within 5 business days (or confirmed contractor date) |
| **P3 Routine request** | Office/site supplies, desk or room setup, signage, mail/courier handling | Within 1 business day | Within 3 business days |

## Procedure

**Facilities, internal requests and maintenance**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Check for immediate danger first: if **P0**, stop administrative intake and instruct the person to call emergency services and the on-site responsible person immediately | employee | A0 | Emergency response triggered |
| 2 | Check whether the request belongs to IT or HR (redirecting cleanly if so), route any workplace injury, illness, serious hazard or near miss directly to Step 5 (never to a shared board or channel), escalate non-injury P1 site outages or exterior lock failures within 1 hour to `head-of-operations` (and building management if landlord-owned) as a draft rather than auto-logging at A3, and log routine P2–P3 facilities or preventive maintenance tasks | operations-coordinator | A3 | Triaged P2–P3 ticket or urgent/safety handoff |
| 3 | Carry out routine fixes, or prepare a contractor call-out / purchase request using an approved supplier ([OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md), [OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md)), confirming site safety credentials and insurance | operations-coordinator | A1 | Work order or PR draft |
| 4 | Confirm the work is completed safely, update the preventive maintenance log if applicable, and verify with the requester before closing | operations-coordinator | A2 | Request closed |

**Health and safety hazards, near misses and incidents**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 5 | Once anyone injured has medical care and the area is made safe, record objective facts in the restricted safety log (`OPS-5`—never a shared ticket board or group chat): date, time, exact location, people involved, witnesses, what happened and immediate make-safe steps taken | operations-coordinator | A1 | Factual incident / hazard record |
| 6 | Route every injury, illness, serious hazard or near miss the same hour to `head-of-operations` (the responsible person), `head-of-people` and any HR safety contact named in `OPS-5`. For any fatality, hospitalization, amputation, eye loss, unconsciousness, serious injury, or workplace injury requiring medical treatment beyond first aid (or any potential reportable event), have a person phone `head-of-operations` and `owner-ceo` immediately after emergency services | operations-coordinator | A2 | Urgent escalation sent; immediate phone call made for serious or medical-treatment injury |
| 7 | Review whether statutory recordkeeping, insurer notification or regulatory reporting is required in that site's jurisdiction, consulting `legal-counsel` as needed, and file any required report (human decision and action—hard stop) | head-of-operations | A0 | Human regulatory decision & filing |
| 8 | Investigate root cause and track corrective and preventive actions under [OPS-SOP-007](OPS-SOP-007-quality-and-corrective-action.md) until verified | head-of-operations | A1 | Safety CAPA tracked |

## Regulatory reporting note (jurisdiction-dependent)
Workplace health and safety reporting rules depend on where the work takes place and have strict deadlines. In the US (federal OSHA), report a work-related fatality within 8 hours, and report an in-patient hospitalization, amputation or loss of an eye within 24 hours (state-plan states may add rules). In Great Britain, the responsible person must notify work-related deaths and specified serious injuries without delay and file required reports under RIDDOR (check HSE guidance, or RIDDOR NI in Northern Ireland, for current thresholds and deadlines). Other countries, states and provinces enforce their own reporting and injury-log rules. This is general information, not legal advice: record your sites' reporting rules and emergency contacts in `business-context.md` (section 9 and `OPS-5`), and have a designated human review every incident.

## Decision rules
- **Life safety comes before forms:** never delay calling emergency services or evacuating a hazard to fill out a ticket.
- **Never log injuries or near misses to shared boards or channels:** workplace injuries, illnesses and near misses involve personal health data—never auto-log them at `A3` or post them to shared ticket boards or group channels; store them only in the restricted safety log (`OPS-5`).
- **Facts only, no medical details in AI tools:** record operational facts and minimum high-level care status ("slipped on wet loading-bay ramp at 09:15; first aid given; taken to clinic"), not speculation about fault or private medical diagnoses, symptoms, procedures or treatment records. Keep medical details out of AI tools and in the restricted safety log only.
- **Physical security changes** (new keys, badge access, alarm codes, CCTV) require human approval from `head-of-operations` (and `head-of-it` where access systems connect to IT)—changing access settings is a [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops).
- **Preserve the scene** after a serious incident (once safe) until `head-of-operations` confirms whether an insurer or regulator inspection applies.

## Quality checks
- [ ] Preventive maintenance tasks (fire extinguishers, emergency lighting, first-aid kits, HVAC/equipment servicing) are logged on schedule.
- [ ] Every contractor working on site has current insurance on file ([OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md)).
- [ ] Every hazard, near miss or injury was routed to `head-of-operations` and `head-of-people` within the hour and linked to a CAPA where needed.
- [ ] Tickets are closed only after completion is confirmed, not when a contractor is booked.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Immediate danger to life, health or fire/gas/structural hazard | Call emergency services immediately, evacuate/make safe per site plan, notify responsible person | Emergency services → head-of-operations, owner-ceo |
| Workplace injury requiring medical treatment or potential reportable event | Phone `head-of-operations` and `owner-ceo` immediately (even if scene is now safe), route restricted factual record same hour, and check statutory/insurer deadlines the same day | head-of-operations, owner-ceo, head-of-people, legal-counsel |
| Urgent make-safe repair exceeds normal requester spend limit | Follow emergency spend rule in [OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md) with `head-of-operations` approval | head-of-operations |
| Landlord or building management controls the faulty system | Log ticket with building management, track reference number and keep affected staff updated | operations-coordinator → head-of-operations |

## Records
Internal request tickets, preventive maintenance logs, contractor sign-ins and statutory incident/hazard logs (stored with restricted access for personal/health privacy and kept for the statutory retention period in your jurisdiction—often 5+ years for safety logs).

## Agent notes
[`handle-facilities-request`](../../../departments/operations/skills/handle-facilities-request/SKILL.md) checks for immediate danger first: if **P0** or ongoing danger is present, it tells the user at the top of its reply to contact emergency services and the on-site responsible person immediately, and for any serious injury (fatality, hospitalization, amputation, eye loss, unconsciousness) or workplace injury requiring medical treatment beyond first aid (or potential reportable event) it instructs the user to phone `head-of-operations` and `owner-ceo` immediately even if the scene is contained. For routine P2–P3 facilities items it logs tickets at **A3** (step 2, if `business-context.md` `OPS-A` allows)—never logging injuries or near misses at A3 or to shared boards—drafts maintenance requests and factual restricted incident records at **A1** (steps 3 and 5), and sends approved escalations at **A2** (step 6). It **never** decides whether an incident is legally reportable, never contacts regulators or insurers, never approves contractor spend and never changes physical or digital access permissions.
