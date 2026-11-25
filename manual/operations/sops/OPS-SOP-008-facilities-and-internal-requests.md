---
id: OPS-SOP-008
title: Facilities and internal requests
department: operations
version: 0.1.0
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
  - Emergency contacts and named workplace safety responsible person (business-context.md)
outputs:
  - Triaged and resolved facilities or internal request within SLA
  - Completed preventive maintenance log
  - Factual hazard, near-miss or incident record routed to the responsible person
  - Corrective actions logged (OPS-SOP-007) and human regulatory-reporting review completed where applicable
kpis: [OPS-KPI-014, OPS-KPI-013]
skills: [handle-facilities-request]
related_sops: [OPS-SOP-001, OPS-SOP-002, OPS-SOP-007, IT-SOP-001]
max_autonomy: A3
review_cycle: quarterly
last_reviewed: 2026-11-25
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
| **P0 Emergency** | Immediate danger to life or health: fire, gas leak, live electrical hazard, severe injury, active violence | **Immediate:** call emergency services and on-site responsible person first | Immediate make-safe by emergency services / trained responder |
| **P1 Urgent / Safety** | Contained safety hazard, workplace injury or illness, near miss, broken exterior lock/access, power/water outage stopping site work | Within 1 hour | Contained same day; incident routed immediately |
| **P2 Standard maintenance** | HVAC fault, non-urgent plumbing/lighting repair, faulty non-IT tool, visitor/site logistics | Within 1 business day | Within 5 business days (or confirmed contractor date) |
| **P3 Routine request** | Office/site supplies, desk or room setup, signage, mail/courier handling | Within 1 business day | Within 3 business days |

## Procedure

**Facilities, internal requests and maintenance**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Check for immediate danger first: if **P0**, stop administrative intake and instruct the person to call emergency services and the on-site responsible person immediately | employee | A0 | Emergency response triggered |
| 2 | Log the request or preventive maintenance task, check whether it belongs to IT or HR (redirecting cleanly if so), and assign priority P1–P3 | operations-coordinator | A3 | Triaged ticket |
| 3 | Carry out routine fixes, or prepare a contractor call-out / purchase request using an approved supplier ([OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md), [OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md)), confirming site safety credentials and insurance | operations-coordinator | A1 | Work order or PR draft |
| 4 | Confirm the work is completed safely, update the preventive maintenance log if applicable, and verify with the requester before closing | operations-coordinator | A2 | Request closed |

**Health and safety hazards, near misses and incidents**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 5 | Once anyone injured has medical care and the area is made safe, record objective facts: date, time, exact location, people involved, witnesses, what happened and immediate make-safe steps taken | operations-coordinator | A1 | Factual incident / hazard record |
| 6 | Route every injury, illness, serious hazard or near miss the same hour to `head-of-operations` (the responsible person) and `head-of-people` | operations-coordinator | A2 | Urgent escalation sent |
| 7 | Review whether statutory recordkeeping, insurer notification or regulatory reporting is required in that site's jurisdiction, consulting `legal-counsel` as needed, and file any required report (human decision and action—hard stop) | head-of-operations | A0 | Human regulatory decision & filing |
| 8 | Investigate root cause and track corrective and preventive actions under [OPS-SOP-007](OPS-SOP-007-quality-and-corrective-action.md) until verified | head-of-operations | A1 | Safety CAPA tracked |

## Regulatory reporting note (jurisdiction-dependent)
Workplace health and safety reporting rules depend on where the work takes place and have strict deadlines. For example, in the United States, federal OSHA rules (29 CFR Part 1904) require every employer covered by the OSH Act, including those partly exempt from record keeping, to report any work-related fatality within 8 hours and any work-related inpatient hospitalization, amputation or loss of an eye within 24 hours of learning of it. Employers must also keep injury and illness logs unless they had 10 or fewer employees at all times during the previous calendar year or their establishment is in a listed low-hazard industry. In Great Britain, RIDDOR 2013 requires the responsible person to report work-related deaths, specified injuries, certain occupational diseases, dangerous occurrences and over-7-day incapacitation injuries to the Health and Safety Executive or local authority. Other countries, states and provinces enforce their own thresholds and timelines. This is general information, not legal advice: record your sites' exact reporting rules and emergency contacts in `business-context.md` (section 9), and have a designated human review every incident.

## Decision rules
- **Life safety comes before forms:** never delay calling emergency services or evacuating a hazard to fill out a ticket.
- **Facts only, minimal medical detail:** record what happened ("slipped on wet loading-bay ramp at 09:15; first aid given; taken to clinic"), not speculation about fault or unnecessary private medical diagnoses.
- **Physical security changes** (new keys, badge access, alarm codes, CCTV) require human approval from `head-of-operations` (and `head-of-it` where access systems connect to IT)—changing access settings is a [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops).
- **Preserve the scene** after a serious incident (once safe) until `head-of-operations` confirms whether an insurer or regulator inspection applies.

## Quality checks
- [ ] Preventive maintenance tasks (fire extinguishers, emergency lighting, first-aid kits, HVAC/equipment servicing) are logged on schedule.
- [ ] Every contractor working on site has current insurance on file ([OPS-SOP-002](OPS-SOP-002-supplier-onboarding-and-review.md)).
- [ ] Every hazard, near miss or injury was routed to `head-of-operations` the same day and linked to a CAPA where needed.
- [ ] Tickets are closed only after completion is confirmed, not when a contractor is booked.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Immediate danger to life, health or fire/gas/structural hazard | Call emergency services immediately, evacuate/make safe per site plan, notify responsible person | Emergency services → head-of-operations, owner-ceo |
| Workplace injury requiring medical treatment or potential reportable event | Route facts immediately; check statutory deadline and insurer notice rules the same day | head-of-operations, head-of-people, legal-counsel |
| Urgent make-safe repair exceeds normal requester spend limit | Follow emergency spend rule in [OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md) with `head-of-operations` approval | head-of-operations |
| Landlord or building management controls the faulty system | Log ticket with building management, track reference number and keep affected staff updated | operations-coordinator → head-of-operations |

## Records
Internal request tickets, preventive maintenance logs, contractor sign-ins and statutory incident/hazard logs (stored with restricted access for personal/health privacy and kept for the statutory retention period in your jurisdiction—often 5+ years for safety logs).

## Agent notes
[`handle-facilities-request`](../../../departments/operations/skills/handle-facilities-request/SKILL.md) checks for immediate danger first—if **P0** or ongoing danger is present, it tells the user at the top of its reply to contact emergency services and the on-site responsible person immediately before anything else. For routine items it logs tickets at **A3** (if allowed), routes notifications at **A2** after approval, and drafts factual incident records, maintenance schedules and [OPS-SOP-001](OPS-SOP-001-purchase-requests-and-ordering.md) requests at **A1**. It **never** decides whether an incident is legally reportable, never contacts regulators or insurers, never approves contractor spend and never changes physical or digital access permissions.
