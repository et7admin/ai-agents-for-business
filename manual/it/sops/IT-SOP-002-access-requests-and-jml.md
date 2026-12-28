---
id: IT-SOP-002
title: Access requests and joiner, mover, leaver
department: it
version: 0.3.0
status: active
owner: head-of-it
raci:
  responsible: [systems-administrator, it-support-technician]
  accountable: head-of-it
  consulted: [line-manager, hr-generalist, security-lead, legal-counsel]
  informed: [employee]
trigger: HR notifies IT of a new starter (joiner), role change (mover) or departure (leaver), or an employee/manager requests access to a system, group or shared mailbox.
frequency: per event
inputs:
  - 'Joiner/mover/leaver notice from HR — including mover details (person, old role, new role, effective date, access to add and access to remove) and the leaver "Legal or investigation hold: yes / no" flag — or ad-hoc access ticket'
  - Role-based access baseline and system owner list (business-context.md, IT-2)
  - Written approval from the line-manager or system owner for anything beyond baseline
outputs:
  - Approved access ticket with least-privilege permissions specified
  - Accounts created, adjusted (old access removed on moves) or revoked on time with SSO and MFA enforced
  - Same-day session, token, forwarding-rule and account revocation record for every leaver
  - Updated user/access audit trail for IT-SOP-009
kpis: [IT-KPI-005, IT-KPI-006, IT-KPI-007]
skills: [prepare-access-change]
related_sops: [IT-SOP-001, IT-SOP-003, IT-SOP-008, IT-SOP-009, HR-SOP-004, HR-SOP-006, HR-SOP-008]
max_autonomy: A1
review_cycle: quarterly
last_reviewed: 2026-12-28
---

# IT-SOP-002 Access requests and joiner, mover, leaver

## Purpose
Give people the exact access they need to do their current job on time, and remove access completely the day they leave or change roles. Stale leaver accounts, accumulated mover permissions and accounts without multi-factor authentication (MFA) are among the easiest ways an attacker walks into a small business.

## Scope
**In:** employee, contractor and temporary-worker accounts across the identity provider (SSO), email, cloud storage, business SaaS tools and shared mailboxes; joiner provisioning; mover role adjustments; leaver revocations; temporary privileged access.
**Out:** hardware setup and return ([IT-SOP-003](IT-SOP-003-device-setup-and-asset-management.md)), onboarding unapproved new SaaS tools ([IT-SOP-008](IT-SOP-008-new-software-and-vendor-review.md)), and quarterly access audits ([IT-SOP-009](IT-SOP-009-quarterly-access-review.md)). HR owns employment onboarding and offboarding conversations and triggers IT in writing.

## Trigger
- **Joiner:** HR submits a starter notice (target lead time: at least 5 business days before start date).
- **Mover:** HR (for example from [HR-SOP-006](../../hr/sops/HR-SOP-006-performance-check-ins-and-reviews.md)) or `line-manager` submits a mover notice naming the person, old role, new role, effective date, access to add and access to remove.
- **Leaver:** HR ([HR-SOP-008](../../hr/sops/HR-SOP-008-offboarding.md)) submits a scheduled departure notice with exact final working time and **"Legal or investigation hold: yes / no"**, or an urgent immediate-revocation notice for an involuntary departure.
- **Ad-hoc access request:** an employee or `line-manager` opens a ticket requesting system, folder or admin access.

## Procedure

**Joiners and ad-hoc access requests**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Verify the request came from an authentic HR notice or verified ticket, and check the requested access against the role's standard baseline | it-support-technician | A0 | Baseline comparison |
| 2 | For any access beyond baseline, sensitive data, or admin rights, draft an approval request naming the exact permission, reason and expiry date (for temporary elevations) or review date under [IT-SOP-009](IT-SOP-009-quarterly-access-review.md) (if ongoing) | it-support-technician | A1 | Approval request |
| 3 | Obtain written approval in the ticket from the `line-manager` or system owner (`security-lead` and an internal `head-of-it` also approve any admin role; an MSP never approves its own access) | line-manager | A0 | Recorded approval |
| 4 | Prepare the provisioning checklist (SSO groups, app roles, MFA requirement, license check, device link to [IT-SOP-003](IT-SOP-003-device-setup-and-asset-management.md)) | it-support-technician | A1 | Provisioning checklist |
| 5 | Create or update the account in the identity provider and target apps with least privilege, SSO and mandatory MFA enrollment (never share passwords in tickets or email) | systems-administrator | A0 | Account provisioned (human hard stop) |
| 6 | Send first-day sign-in enrollment instructions to the joiner or manager using a one-time setup flow | it-support-technician | A1 | Welcome instructions |

**Movers (role or team change)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 7 | Consume the HR or verified `line-manager` mover notice and diff the person's current access against the new role baseline to confirm **access to add** and **old-role access to remove**, flagging any separation-of-duties conflict | systems-administrator | A1 | Mover access diff |
| 8 | Confirm effective-date cutover with the outgoing and incoming `line-manager` (any transition overlap lasts at most 10 business days and is disallowed if old and new permissions create a separation-of-duties conflict) | line-manager | A0 | Cutover dates agreed |
| 9 | Apply the new access and remove the old access on the effective date (or agreed cutover date), logging both on the ticket | systems-administrator | A0 | Mover changes executed (human hard stop) |

**Leavers (scheduled and urgent offboarding)**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 10 | Prepare the leaver revocation checklist covering SSO, standalone non-SSO apps, admin roles, active sessions, inbox mail-forwarding rules, mailbox delegates, third-party OAuth app grants, personal access tokens (PATs), API/SSH keys, app passwords, VPN certificates, shared passwords, the HR **"Legal or investigation hold: yes / no"** flag, and device return ([IT-SOP-003](IT-SOP-003-device-setup-and-asset-management.md)). Ask `finance-manager` whether the person can use the **bank, payroll or payment processor** or signs for the bank account. Those logins usually sit outside SSO, so list each one with the person who removes it | systems-administrator | A1 | Leaver runbook |
| 11 | At the agreed departure time (or starting on the HR signal and completing within 1 hour of the urgent HR notice), check the hold flag, disable the SSO account and revoke active sessions and refresh tokens. **Then save a dated copy** of the forwarding rules, mailbox delegates, app grants and sign-in methods, because removing them also removes the evidence. Then reset authentication factors, remove inbox mail-forwarding/redirect rules and mailbox delegates, revoke OAuth app grants, PATs, SSH/API keys, app passwords and VPN certificates, and disable all standalone SaaS accounts | systems-administrator | A0 | Access revoked same day (human hard stop) |
| 12 | Check the **"Legal or investigation hold: yes / no"** flag on the HR leaver notice before converting or deleting a mailbox or deleting accounts, files, or device and mobile app data: if **yes** or blank, preserve everything untouched and ask HR and `legal-counsel`; if confirmed **no**, configure mailbox auto-reply, approved manager delegation or drive ownership transfer per policy and reclaim paid licenses after the retention window | systems-administrator | A0 | Hold honored; data & licenses handled |
| 13 | Verify no active login, forwarding rule or token remains, attach completion timestamps to the ticket, and confirm completion to `hr-generalist` | systems-administrator | A1 | Verified offboarding record |

## Least-privilege and account rules
- **Role-based by default:** assign access through SSO groups tied to roles (`sales-rep`, `finance-staff`), not one-off user overrides.
- **No shared human logins:** every person gets an individual named account. Where a vendor forces a shared login, store it in an enterprise password vault with audit logging and rotate it whenever any member leaves.
- **MFA everywhere:** every human account enforces MFA on first login ([IT-KPI-006](../kpis.md#it-kpi-006)). Phishing-resistant MFA means FIDO2/WebAuthn passkeys or hardware security keys, or smart cards (PIV). Require phishing-resistant MFA on admin and break-glass accounts where supported, and prefer it for all staff; where a tool does not support it yet, use authenticator apps (with number matching where available)—a good second choice, though not phishing-resistant—and avoid SMS.
- **Privileged access is separate and time-bound:** admins use a dedicated admin account separate from their daily email/browsing account, and temporary admin elevations carry an automatic or ticketed expiry date.
- **Separation of duties:** nobody approves their own access, an outsourced MSP never approves its own admin rights (an internal `head-of-it` — the owner or an office/operations manager in a small business — signs off), and incompatible permission combinations (such as supplier setup/bank-detail entry plus payment approval/release) are blocked or escalated before granting. Where one person holds both `security-lead` and `head-of-it`, check `business-context.md` (or ask) whether a second internal approver is required, and always require a different internal approver if that person is the requester or subject.
- **Contractors and guests:** every external account has an internal sponsor and an explicit end date (maximum 90 days before re-confirmation).

## Decision rules
- **Granting, modifying or revoking access is a [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops):** agents prepare checklists and drafts (`A1`), and an authorized human admin executes every console action (`A0`).
- **No "copy Jordan's permissions":** cloning an existing veteran employee copies years of leftover privileges. Always provision from the role baseline plus explicitly approved additions.
- **Approvals must come from the approver in the ticketing or chat workflow,** never from a forwarded screenshot or an unverified email claiming "the CEO said give me admin now". Verify urgent requests on a second channel.
- **Involuntary or contentious departures** are treated as P1 priority: coordinate timing silently with `hr-generalist` so accounts and sessions are killed the moment the HR meeting begins.
- **Legal hold and preservation:** preserve relevant records, including mailboxes, chat, files and devices, once litigation is reasonably foreseeable, and ask `legal-counsel` when unsure (this is general information, not legal advice). If `"Legal or investigation hold"` on the HR leaver notice is `yes` or blank, preserve all mailboxes, accounts and files untouched and ask HR and `legal-counsel` before converting or deleting anything.

## Quality checks
- [ ] Written approval from `line-manager` or system owner is attached before any non-baseline access is granted.
- [ ] Every new account uses SSO where supported and enforces MFA.
- [ ] Mover tickets show old-role permissions removed on the effective date, not only new ones added.
- [ ] Leaver accounts, active sessions, inbox mail-forwarding rules, mailbox delegates, OAuth app grants, PATs/keys and standalone SaaS logins were revoked on the departure day (or within 1 hour for urgent notices), and the legal-hold flag was checked before any mailbox/file conversion or deletion.
- [ ] A dated copy of forwarding rules, delegates, app grants and sign-in methods was saved before they were removed.
- [ ] Bank, payroll and payment-processor logins and signing rights were removed, or somebody confirmed that the person had none.
- [ ] No temporary password or secret was written in the ticket, email or chat.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Urgent leaver is an IT admin, MSP engineer, finance signatory or executive | Have `owner-ceo` remove the person from the bank, payroll and payment processor within the same hour. Also rotate shared vault entries, API keys, DNS/cloud recovery contacts and check audit logs since notice | head-of-it, security-lead |
| HR notifies IT of a leaver after their last day already passed | Revoke immediately, check sign-in and download logs since departure date; escalate any post-exit activity to [IT-SOP-006](IT-SOP-006-security-incident-response.md) | security-lead, head-of-it |
| Requester asks to bypass MFA for an account | Refuse by default; only a documented, time-bound compensating control signed off by security and IT leadership can proceed | security-lead, head-of-it |
| Anyone requests access to inspect another employee's private mailbox or chat | Pause and require written HR and legal sign-off before granting inspection access | hr-generalist, legal-counsel |

## Records
Access tickets, approvals, mover diffs and timestamped leaver revocation checklists in the ticketing tool, retained for at least 3 years to support [IT-SOP-009](IT-SOP-009-quarterly-access-review.md) and external audits.

## Agent notes
[`prepare-access-change`](../../../departments/it/skills/prepare-access-change/SKILL.md) operates strictly up to **A1**: it checks requests against role baselines, flags separation-of-duties or missing-MFA issues, drafts approval requests, builds mover add/remove diffs and produces step-by-step leaver revocation checklists. It never creates, edits or disables accounts, groups, passwords, sessions or MFA settings itself.
