---
id: IT-SOP-005
title: Backup verification and restore testing
department: it
version: 0.2.1
status: active
owner: head-of-it
raci:
  responsible: [systems-administrator]
  accountable: head-of-it
  consulted: [security-lead, owner-ceo]
  informed: [finance-manager, head-of-operations]
trigger: Daily automated backup job alerts, weekly backup review, quarterly restore-test schedule, or onboarding a new critical business system.
frequency: daily alert check, weekly summary, quarterly restore test
inputs:
  - Critical systems register with agreed recovery objectives (RPO and RTO) in business-context.md (IT-3)
  - Automated backup job logs and storage health alerts
  - Backup encryption, retention and access-isolation configuration
outputs:
  - Signed-off backup scope and RPO/RTO register with owner-ceo
  - Investigated and resolved tickets for every failed or missed backup job
  - Quarterly isolated test-restore report proving actual recovery time and data freshness
  - Backup and restore KPI results (IT-KPI-010, IT-KPI-011)
kpis: [IT-KPI-010, IT-KPI-011]
skills: [check-backups]
related_sops: [IT-SOP-004, IT-SOP-006]
max_autonomy: A2
review_cycle: semiannual
last_reviewed: 2026-12-01
---

# IT-SOP-005 Backup verification and restore testing

## Purpose
Guarantee the business can recover its critical data and systems within an agreed timeframe after hardware failure, accidental deletion, SaaS misconfiguration or ransomware. An untested backup is an assumption, not a recovery plan.

## Scope
**In:** production databases, servers and virtual machines, shared cloud drives and file stores, email and collaboration tenants, critical SaaS data exports, identity/firewall/infrastructure configurations, backup monitoring, and periodic restore drills.
**Out:** full business-continuity facilities planning (Operations), active ransomware containment before recovery is cleared ([IT-SOP-006](IT-SOP-006-security-incident-response.md)), and personal files stored outside approved company folders.

## Trigger
Daily check of automated backup alerts; weekly backup health summary; quarterly scheduled restore test; and whenever a critical system is added or changed.

## Core concepts and the 3-2-1 principle

Agree two numbers in writing with `owner-ceo` for every critical system:
- **Recovery Point Objective (RPO):** the maximum age of data the business can afford to lose (for example, 1 hour for core transactions, 24 hours for shared documents). RPO sets how often backups must run.
- **Recovery Time Objective (RTO):** the maximum time the business can operate without the system while IT restores it (for example, 4 hours for core email/ERP, 24 hours for internal archives). RTO sets how fast the restore mechanism must be.

Design backups around the **3-2-1 backup principle**:
1. Keep at least **3 copies** of critical data (the live production data plus at least two backup copies).
2. Store backups on **2 different storage types or platforms** (so one platform bug or account failure does not wipe out both).
3. Keep at least **1 copy offsite and isolated (immutable or air-gapped from regular admin accounts)** so ransomware or a compromised domain/cloud admin cannot encrypt or delete the backups alongside live systems.

**SaaS shared-responsibility note:** most cloud email, drive, CRM and accounting vendors replicate infrastructure for *their* platform availability, not to undo *your* accidental bulk deletion, malicious insider wipe or bad sync. Decide explicitly for each critical SaaS tool whether built-in retention meets your RPO/RTO or an independent cloud-to-cloud backup is required.

## Procedure

**Scope and daily monitoring**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | List every critical system, its data store, backup method, retention period, encryption status and proposed RPO/RTO | systems-administrator | A1 | Draft backup scope register |
| 2 | Review and approve the RPO, RTO and retention periods for each critical system | owner-ceo | A0 | Agreed RPO/RTO register |
| 3 | Verify backup jobs run encrypted, follow 3-2-1 separation, and restrict backup-vault deletion behind separate MFA-protected credentials or object-lock immutability | security-lead | A0 | Isolation & encryption check |
| 4 | Review automated backup job alerts every business day; open a ticket for any failed, skipped, truncated or unusually small/large backup run | systems-administrator | A2 | Daily check & failure tickets |
| 5 | Fix failed backup jobs within one business day and trigger a verified catch-up run | systems-administrator | A0 | Remediated backup job |
| 6 | Compile a weekly backup health summary showing job success rate ([IT-KPI-010](../kpis.md#it-kpi-010)), storage growth and any RPO exposure | systems-administrator | A1 | Weekly backup summary |

**Quarterly restore testing**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 7 | Select the quarter's test targets (`Priority-A` mission-critical systems rotated so every `Priority-A` system is tested at least semiannually, and `Priority-B` important systems rotated so every system is tested at least annually) and write the isolated test plan | systems-administrator | A1 | Restore test plan |
| 8 | Execute the restore into a **network-fenced test environment** (never over live production, with outbound email/SMTP, webhooks, third-party sync and background jobs blocked and test-data access restricted to the administrator), timing the end-to-end recovery from start to usable application/data | systems-administrator | A0 | Isolated restore run (human hard stop) |
| 9 | Verify data integrity and completeness with a sample check, compare measured recovery time and data timestamp against agreed RTO and RPO, and destroy the temporary test copy securely | systems-administrator | A0 | Pass/fail evidence & sandbox wiped |
| 10 | Record the signed restore-test report ([IT-KPI-011](../kpis.md#it-kpi-011)) and open remediation actions for any RPO/RTO miss | head-of-it | A1 | Signed restore test report |

## Decision rules
- **Restoring data over a live system, deleting backup sets or shortening retention is a [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops):** a human administrator executes it after verifying target paths and approvals.
- **During a suspected security incident ([IT-SOP-006](IT-SOP-006-security-incident-response.md)), never restore over affected systems** until `security-lead` confirms forensic evidence is preserved, the entry vector is closed, and the chosen restore point predates the compromise (or is scanned clean).
- Two consecutive failed scheduled backups or any RPO miss on the same critical system escalate to P2 under [IT-SOP-001](IT-SOP-001-service-desk-requests-and-incidents.md) because RPO is actively drifting.
- A backup alert rule that stops firing silently is as dangerous as a failure: verify during the weekly check that every in-scope system actually reported a recent timestamp, not merely "0 errors".
- Follow data-retention limits in `business-context.md`, section 9. Pause backup expiry immediately if `legal-counsel` issues a legal hold or a leaver hold flag is `yes`, blank, or unclear, and require written confirmation from both `hr-generalist` and `legal-counsel` before shortening retention or deleting backups.

## Quality checks
- [ ] Every critical system has an `owner-ceo`-approved RPO and RTO on record.
- [ ] At least one backup copy is offsite and protected against deletion by standard production admin credentials.
- [ ] Backup encryption keys/passphrases are stored in the company's break-glass vault (custody location recorded in `business-context.restricted.md`, `IT-R`, never the passphrases themselves), separate from the server being backed up.
- [ ] Every failed backup job had a ticket opened and resolved within one business day ([IT-KPI-010](../kpis.md#it-kpi-010)).
- [ ] Quarterly restore tests measured real wall-clock recovery time in an isolated environment ([IT-KPI-011](../kpis.md#it-kpi-011)).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Critical system fails two consecutive scheduled backups or misses RPO | Treat as P2 incident; take manual snapshot/export while fixing job | head-of-it |
| Backup volume drops sharply or shows mass file modification | Treat as possible ransomware or mass deletion; inspect immediately under [IT-SOP-006](IT-SOP-006-security-incident-response.md) | security-lead |
| Quarterly restore test exceeds agreed RTO | Either optimize recovery architecture or agree a revised RTO/budget with leadership | head-of-it, owner-ceo |
| SaaS tool has no native export or third-party backup option | Verify whether any usable manual export or independent backup exists; if none is available, document the recovery gap in the SaaS register ([IT-SOP-008](IT-SOP-008-new-software-and-vendor-review.md)) and refer it to `head-of-it` for a replacement or risk decision | head-of-it |

## Records
Backup scope & RPO/RTO register, weekly health summaries, failure tickets, and quarterly restore-test reports with screenshots/timings, kept for at least 3 years for audits and cyber-insurance renewals.

## Agent notes
[`check-backups`](../../../departments/it/skills/check-backups/SKILL.md) reads backup job logs and the system register to flag failed, stale or silent backup jobs, checks 3-2-1 and RPO gaps, drafts weekly summaries and quarterly restore-test plans (A1), and creates remediation tickets at **A2** after explicit approval. It never runs restores, edits backup schedules, deletes snapshots or accesses raw backup encryption keys.
