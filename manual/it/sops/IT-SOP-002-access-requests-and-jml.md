---
id: IT-SOP-002
title: Access requests and joiner, mover, leaver
department: it
version: 0.1.0
status: active
owner: head-of-it
raci:
  responsible: [systems-administrator, it-support-technician]
  accountable: head-of-it
  consulted: [line-manager, hr-generalist, security-lead]
  informed: [employee]
trigger: HR notifies IT of a new starter (joiner), role change (mover) or departure (leaver), or an employee/manager requests access to a system, group or shared mailbox.
frequency: per event
inputs:
  - Joiner/mover/leaver notice from HR (name, role, manager, start/change/end date and time, employment type) or ad-hoc access ticket
  - Role-based access baseline and system owner list (business-context.md or SaaS catalog)
  - Written approval from the line-manager or system owner for anything beyond baseline
outputs:
  - Approved access ticket with least-privilege permissions specified
  - Accounts created, adjusted (old access removed on moves) or revoked on time with SSO and MFA enforced
  - Same-day session, token and account revocation record for every leaver
  - Updated user/access audit trail for IT-SOP-009
kpis: [IT-KPI-005, IT-KPI-006, IT-KPI-007]
skills: [prepare-access-change]
related_sops: [IT-SOP-001, IT-SOP-003, IT-SOP-008, IT-SOP-009, HR-SOP-004, HR-SOP-008]
max_autonomy: A1
review_cycle: quarterly
last_reviewed: 2026-11-25
---

# IT-SOP-002 Access requests and joiner, mover, leaver

## Purpose
Give people the exact access they need to do their current job on time, and remove access completely the day they leave or change roles. Stale leaver accounts, accumulated mover permissions and accounts without multi-factor authentication (MFA) are among the easiest ways an attacker walks into a small business.

## Scope
**In:** employee, contractor and temporary-worker accounts across the identity provider (SSO), email, cloud storage, business SaaS tools and shared mailboxes; joiner provisioning; mover role adjustments; leaver revocations; temporary privileged access.
**Out:** hardware setup and return ([IT-SOP-003](IT-SOP-003-device-setup-and-asset-management.md)), onboarding unapproved new SaaS tools ([IT-SOP-008](IT-SOP-008-new-software-and-vendor-review.md)), and quarterly access audits ([IT-SOP-009](IT-SOP-009-quarterly-access-review.md)). HR owns employment onboarding and offboarding conversations and triggers IT in writing.

## Trigger
- **Joiner:** HR submits a starter notice (target lead time: at least 5 business days before start date).
- **Mover:** HR or `line-manager` submits a role or department change notice before the effective date.
- **Leaver:** HR submits a scheduled departure notice with exact final working time, or an urgent immediate-revocation notice for an involuntary departure.
- **Ad-hoc access request:** an employee or `line-manager` opens a ticket requesting system, folder or admin access.

## Procedure

**Joiners and ad-hoc access requests**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Verify the request came from an authentic HR notice or verified ticket, and check the requested access against the role's standard baseline | it-support-technician | A0 | Baseline comparison |
| 2 | For any access beyond baseline, sensitive data, or admin rights, draft an approval request naming the exact permission, reason and expiry date | it-support-technician | A1 | Approval request |
| 3 | Obtain written approval in the ticket from the `line-manager` or system owner (`security-lead` and `head-of-it` also approve any admin role) | line-manager | A0 | Recorded approval |
| 4 | Prepare the provisioning checklist (SSO groups, app roles, MFA requirement, license check, device link to [IT-SOP-003](IT-SOP-003-device-setup-and-asset-management.md)) | it-support-technician | A1 | Provisioning checklist |
| 5 | Create or update the account in the identity provider and target apps with least privilege, SSO and mandatory MFA enrollment (never share passwords in tickets or email) | systems-administrator | A0 | Account provisioned (human hard stop) |
| 6 | Send first-day sign-in enrollment instructions to the joiner or manager using a one-time setup flow | it-support-technician | A1 | Welcome instructions |

**Movers (role or team change)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 7 | Diff the person's current access against the new role baseline to list both **permissions to add** and **old-role permissions to remove** | systems-administrator | A1 | Mover access diff |
| 8 | Confirm with the outgoing and incoming `line-manager` any short transition window (maximum 10 business days) before old permissions are removed | line-manager | A0 | Transition dates agreed |
| 9 | Apply the new access and remove the old access on the agreed date, logging both on the ticket | systems-administrator | A0 | Mover changes executed (human hard stop) |

**Leavers (scheduled and urgent offboarding)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 10 | Prepare the leaver revocation checklist covering SSO, standalone non-SSO apps, admin roles, active sessions, OAuth/API tokens, shared passwords, email forwarding and device return ([IT-SOP-003](IT-SOP-003-device-setup-and-asset-management.md)) | systems-administrator | A1 | Leaver runbook |
| 11 | At the agreed departure time (or immediately, within 1 hour, on urgent HR notice), disable the SSO account, revoke active sessions and refresh tokens, reset authentication factors, and disable all standalone SaaS accounts | systems-administrator | A0 | Access revoked same day (human hard stop) |
| 12 | Configure mailbox auto-reply, approved manager delegation or drive ownership transfer per HR/legal instructions, and reclaim paid licenses after the retention window | systems-administrator | A0 | Data & licenses handled |
| 13 | Verify no active login or token remains, attach completion timestamps to the ticket, and confirm completion to `hr-generalist` | systems-administrator | A1 | Verified offboarding record |

## Least-privilege and account rules
- **Role-based by default:** assign access through SSO groups tied to roles (`sales-rep`, `finance-staff`), not one-off user overrides.
- **No shared human logins:** every person gets an individual named account. Where a vendor forces a shared login, store it in an enterprise password vault with audit logging and rotate it whenever any member leaves.
- **MFA everywhere:** every human account enforces MFA on first login ([IT-KPI-006](../kpis.md#it-kpi-006)). Prefer phishing-resistant MFA (passkeys/hardware keys or authenticator apps) over SMS where supported.
- **Privileged access is separate and time-bound:** admins use a dedicated admin account separate from their daily email/browsing account, and temporary admin elevations carry an automatic or ticketed expiry date.
- **Contractors and guests:** every external account has an internal sponsor and an explicit end date (maximum 90 days before re-confirmation).

## Decision rules
- **Granting, modifying or revoking access is a [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops):** agents prepare checklists and drafts (`A1`), and an authorized human admin executes every console action (`A0`).
- **No "copy Jordan's permissions":** cloning an existing veteran employee copies years of leftover privileges. Always provision from the role baseline plus explicitly approved additions.
- **Approvals must come from the approver in the ticketing or chat workflow,** never from a forwarded screenshot or an unverified email claiming "the CEO said give me admin now". Verify urgent requests on a second channel.
- **Involuntary or contentious departures** are treated as P1 priority: coordinate timing silently with `hr-generalist` so accounts and sessions are killed the moment the HR meeting begins.
- Do **not** permanently delete a leaver's mailbox or files during same-day lockout unless `legal-counsel` and HR policy direct it; disable login first and preserve records for retention or legal hold.

## Quality checks
- [ ] Written approval from `line-manager` or system owner is attached before any non-baseline access is granted.
- [ ] Every new account uses SSO where supported and enforces MFA.
- [ ] Mover tickets show old-role permissions removed, not only new ones added.
- [ ] Leaver accounts, active sessions, OAuth grants and standalone SaaS logins were revoked on the departure day (or within 1 hour for urgent notices).
- [ ] No temporary password or secret was written in the ticket, email or chat.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Urgent leaver is an IT admin, MSP engineer, finance signatory or executive | Also rotate shared vault entries, API keys, DNS/cloud recovery contacts and check audit logs since notice | head-of-it, security-lead |
| HR notifies IT of a leaver after their last day already passed | Revoke immediately, check sign-in and download logs since departure date; escalate any post-exit activity to [IT-SOP-006](IT-SOP-006-security-incident-response.md) | security-lead, head-of-it |
| Requester asks to bypass MFA for an account | Refuse by default; only a documented, time-bound compensating control signed off by security and IT leadership can proceed | security-lead, head-of-it |
| Line manager asks to read a current or departing employee's private messages | Pause; require HR and legal sign-off under company policy before granting mailbox/chat inspection | hr-generalist, legal-counsel |

## Records
Access tickets, approvals, mover diffs and timestamped leaver revocation checklists in the ticketing tool, retained for at least 3 years to support [IT-SOP-009](IT-SOP-009-quarterly-access-review.md) and external audits.

## Agent notes
[`prepare-access-change`](../../../departments/it/skills/prepare-access-change/SKILL.md) operates strictly up to **A1**: it checks requests against role baselines, flags separation-of-duties or missing-MFA issues, drafts approval requests, builds mover add/remove diffs and produces step-by-step leaver revocation checklists. It never creates, edits or disables accounts, groups, passwords, sessions or MFA settings itself.
