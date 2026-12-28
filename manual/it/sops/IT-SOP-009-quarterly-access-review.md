---
id: IT-SOP-009
title: Quarterly access review
department: it
version: 0.2.1
status: active
owner: security-lead
raci:
  responsible: [security-lead, systems-administrator]
  accountable: head-of-it
  consulted: [line-manager, hr-generalist, finance-manager, owner-ceo]
  informed: []
trigger: First week of each calendar quarter (or more frequently for high-risk admin roles if set in business-context.md, IT-2).
frequency: quarterly
inputs:
  - User, role, admin-privilege, partner delegated-admin, MSP RMM/EDR technician, tenant OAuth grant, last-login and MFA exports from the identity provider and critical apps
  - Current active employee and contractor roster from HR
  - Approved SaaS catalog and system-owner list (business-context.md, IT-2; IT-SOP-008)
  - Previous quarter's access review exceptions and break-glass / admin account map (business-context.restricted.md, IT-R)
outputs:
  - Cross-checked discrepancy list (orphaned leavers, stale accounts, missing MFA, excess admins, partner/MSP access, unowned service accounts)
  - Line-item owner attestations (Keep, Modify, Revoke) with separation of duties enforced
  - Executed and verified access removals/downgrades
  - Dated, audit-ready quarterly access review evidence pack (IT-KPI-014, IT-KPI-006)
kpis: [IT-KPI-006, IT-KPI-014]
skills: [run-access-review]
related_sops: [IT-SOP-002, IT-SOP-008, HR-SOP-008]
max_autonomy: A2
review_cycle: annual
last_reviewed: 2026-12-01
---

# IT-SOP-009 Quarterly access review

## Purpose
Catch any missed offboarding, leftover role move, forgotten contractor, unmonitored admin account or missing multi-factor authentication (MFA) across the business's critical systems, and preserve clean proof for customer security questionnaires and audits. Even disciplined day-to-day execution of [IT-SOP-002](IT-SOP-002-access-requests-and-jml.md) drifts without a periodic reconciliation against the HR roster.

## Scope
**In:**
- the primary identity provider / SSO directory and all global, domain or billing admin roles,
- **MSP technician, partner delegated-admin, remote-management (RMM/EDR) and external consultant accounts**,
- emergency **break-glass** admin accounts,
- Tier-3 Confidential and Tier-4 Restricted applications from [IT-SOP-008](IT-SOP-008-new-software-and-vendor-review.md) (especially banking/accounting, HR/payroll, CRM, cloud infrastructure, source-code repositories and backup consoles),
- external guest/partner shares, tenant third-party OAuth app grants, and non-human service accounts / API tokens.

**Out:** routine day-to-day access requests ([IT-SOP-002](IT-SOP-002-access-requests-and-jml.md)), public read-only resources, and Tier-1/Tier-2 low-risk tools that authenticate strictly via SSO (covered automatically when SSO is reviewed, though seats are still checked at renewal under [IT-SOP-008](IT-SOP-008-new-software-and-vendor-review.md)).

## Trigger
Scheduled on the first working week of each quarter, completing end-to-end within 15 business days.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Confirm the quarter's in-scope systems list from the SaaS catalog and obtain the current active staff + contractor roster from `hr-generalist` | security-lead | A0 | Confirmed scope & HR roster |
| 2 | Export date-stamped user and admin lists from SSO, every in-scope standalone app, cloud partner delegated-admin links, MSP RMM/EDR consoles and tenant OAuth grants, showing username/email, role/permission level, account type, MFA status and last sign-in date | systems-administrator | A0 | Timestamped system & partner exports |
| 3 | Cross-check every export against the HR roster and flag orphaned leavers, accounts inactive 60+ days, accounts missing MFA, admin privileges, partner/MSP delegated-admin links, expired contractor accounts and unowned service accounts | security-lead | A0 | Flagged discrepancy report |
| 4 | If any **active account belonging to a past leaver** or an **unrecognized admin account** is found, revoke it the same day ([IT-SOP-002](IT-SOP-002-access-requests-and-jml.md)) and check sign-in logs for post-departure activity ([IT-SOP-006](IT-SOP-006-security-incident-response.md)) | systems-administrator | A0 | Immediate revocation & log check (human hard stop) |
| 5 | Send each system owner or `line-manager` their review table requiring an explicit `Keep`, `Modify (specify new role)` or `Revoke` decision per row | security-lead | A2 | Attestation sheets sent |
| 6 | System owners and `line-manager` reviewers record line-item decisions with no self-review (route a non-IT system owner's or manager's own row to their `line-manager`, or `owner-ceo` if they report to the CEO; an internal `head-of-it` certifies `systems-administrator`, `security-lead`, MSP and partner delegated-admin accounts; `owner-ceo` certifies `head-of-it` and break-glass accounts) | line-manager | A0 | Signed-off owner attestations |
| 7 | Execute every `Revoke` and `Modify` decision, enforce missing MFA, and reclaim freed paid seats (notify `finance-manager` where billing changes) within 5 business days of sign-off | systems-administrator | A0 | Remediations executed (human hard stop) |
| 8 | Re-export or inspect updated admin consoles to verify every approved change was actually applied, and archive the complete dated evidence pack ([IT-KPI-014](../kpis.md#it-kpi-014), [IT-KPI-006](../kpis.md#it-kpi-006)) | head-of-it | A1 | Verified audit evidence pack |

## What to flag automatically in step 3
1. **Orphaned leaver or expired contractor (critical):** active login whose email/name is not on the HR active employee or active contractor list, or whose contractor end date has passed or is missing.
2. **Missing MFA:** any human account (especially admin or standalone SaaS) where MFA is `Disabled` or `Not enrolled`.
3. **Privileged, MSP or delegated-admin role:** every super-admin, billing admin, security admin, database admin, MSP technician, RMM/EDR admin, cloud partner delegated-admin link or broad tenant OAuth grant is highlighted for explicit justification, never buried among standard users.
4. **Stale account:** no login in 60+ days (disable or reclaim license unless on approved parental/medical leave confirmed with HR).
5. **Leftover mover access:** employee whose department on the HR roster no longer matches the system's department (for example, a former SDR who moved to Operations still holding CRM export rights).
6. **Service accounts & API keys:** any non-human account or integration token with no named human owner or with password/key rotation older than policy (starter baseline: 12 months).
7. **Break-glass accounts:** verify against `business-context.restricted.md` (`IT-R`) that there are at most 1–2 emergency accounts, credentials are sealed in the company vault, phishing-resistant MFA/hardware key works, and **zero** routine logins occurred during the quarter.

## Decision rules
- **No self-review of access:** no reviewer certifies their own account or privileged access. Route a non-IT system owner's or manager's own row to their `line-manager` (or `owner-ceo` if they report to the CEO). An internal `head-of-it` (the owner or an office/operations manager in a small business) certifies IT staff, MSP technicians and partner delegated-admin links; `owner-ceo` certifies `head-of-it` and break-glass accounts.
- **Silence is not approval:** a blank row or a blanket "looks good" email without line-item decisions fails the quality check. Escalate overdue reviewers after 5 business days.
- **Changing or revoking access is a [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops):** agents prepare diffs and remediation tickets (`A1`), and `systems-administrator` executes changes (`A0`).
- Do **not** disable an employee on approved extended leave without checking with `hr-generalist` first; coordinate temporary account suspension where HR policy requires it.
- Keep raw exports unmodified alongside the review decisions so an external auditor or enterprise customer can see both the "before" snapshot and the "after" verification.

## Quality checks
- [ ] Every in-scope Tier-3/Tier-4 system and SSO directory had a date-stamped export attached.
- [ ] Active HR staff and contractor rosters were reconciled line by line against every export.
- [ ] Any orphaned leaver account found was disabled the same day and checked for post-exit logins.
- [ ] Separation of duties held: no reviewer certified their own privileged access.
- [ ] 100% of `Revoke` and `Modify` items were verified in the target system before closing the review ([IT-KPI-014](../kpis.md#it-kpi-014)).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Orphaned leaver account shows logins or downloads after their exit date | Open an immediate security incident under [IT-SOP-006](IT-SOP-006-security-incident-response.md) and notify HR/Legal | security-lead, head-of-it |
| MSP has unnamed shared admin logins or former MSP staff still enabled in our tenant | Require named accounts immediately, disable stale MSP accounts same day, raise formally with MSP account manager | head-of-it |
| System owner misses attestation deadline twice | Escalate to `head-of-it` and `owner-ceo`; suspend non-essential stale accounts pending confirmation | head-of-it |
| Critical SaaS plan cannot export a user/MFA list | Capture dated admin-screen evidence manually and log the gap in the SaaS catalog ([IT-SOP-008](IT-SOP-008-new-software-and-vendor-review.md)) | security-lead |

## Records
Quarterly evidence folder (scope list, raw dated exports, discrepancy report, signed owner attestations, remediation tickets and post-change verification), retained for at least 3 years for SOC 2 / ISO / customer audits.

## Agent notes
[`run-access-review`](../../../departments/it/skills/run-access-review/SKILL.md) reconciles CSV user exports against the HR roster (step 3), highlights every orphaned leaver, missing-MFA user, admin account, self-review conflict and stale login, builds per-owner attestation tables and remediation checklists (A1), and sends review requests/reminders at **A2** only after human approval. It never disables accounts, changes roles or edits MFA settings itself.
