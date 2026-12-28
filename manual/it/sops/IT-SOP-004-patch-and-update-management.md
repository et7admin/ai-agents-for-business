---
id: IT-SOP-004
title: Patch and update management
department: it
version: 0.2.1
status: active
owner: head-of-it
raci:
  responsible: [systems-administrator]
  accountable: head-of-it
  consulted: [security-lead, it-support-technician]
  informed: [employee, owner-ceo]
trigger: Monthly scheduled patch cycle, weekly endpoint/server compliance check, or an out-of-band critical security advisory.
frequency: weekly check, monthly maintenance window, per emergency advisory
inputs:
  - Complete hardware and software inventory (endpoints, servers/cloud workloads, network appliances, browsers)
  - Vendor patch releases and security advisories
  - Approved maintenance windows and pilot group list (business-context.md, IT-3)
  - Current patch exception register
outputs:
  - Tested updates deployed across pilot and production rings within severity targets
  - User reboot/maintenance notices sent before disruptive updates
  - Time-bound, compensated exception records for any deferred patch
  - Monthly patch compliance report (IT-KPI-009)
kpis: [IT-KPI-008, IT-KPI-009]
skills: [report-patch-compliance]
related_sops: [IT-SOP-003, IT-SOP-005, IT-SOP-006]
max_autonomy: A2
review_cycle: semiannual
last_reviewed: 2026-12-01
---

# IT-SOP-004 Patch and update management

## Purpose
Close known security vulnerabilities across laptops, servers, browsers and network gear before attackers exploit them, without breaking day-to-day operations through untested reboots. Most successful opportunistic attacks exploit vulnerabilities for which a vendor patch was already available.

## Scope
**In:** operating systems (Windows, macOS, Linux, iOS, Android), web browsers, productivity and line-of-business desktop apps, company-managed servers/containers/virtual machines, hypervisors, VPN/firewall/Wi-Fi firmware, and self-hosted software.
**Out:** vendor-managed multi-tenant SaaS backends (covered by vendor oversight in [IT-SOP-008](IT-SOP-008-new-software-and-vendor-review.md)), custom application code dependencies owned by a product engineering team, and unmanaged personal devices.

## Trigger
- **Weekly:** automated or manual review of patch compliance across all in-scope assets.
- **Monthly:** scheduled maintenance window following major vendor release cycles.
- **Emergency (out-of-band):** vendor or government security advisory flagging an **actively exploited** or critical internet-facing vulnerability affecting an asset we run.

## Starter patch cadence by severity

Calibrate these **starter timings** against your risk profile, regulatory obligations and MSP contract in `business-context.md` (`IT-3`).

| Severity tier | Typical examples | Starter deployment target* | Rollout approach |
|---|---|---|---|
| **Emergency** | Actively exploited vulnerability (zero-day in the wild) or critical internet-facing firewall/VPN/server flaw | Within **48–72 hours** of patch availability | Immediate pilot check + expedited push; apply compensating control at once if patch is unavailable |
| **Critical** | Remote code execution, privilege escalation or critical OS/browser security update (not yet seen exploited) | Within **7 calendar days** | Automatic browser/OS security ring + enforced reboot deadline |
| **High** | Important security update across endpoints, servers or core apps | Within **14 calendar days** | Pilot ring (24–48h soak) → broad deployment |
| **Medium** | Moderate security patches and stability bug fixes | Within **30 calendar days** | Monthly patch cycle |
| **Low / Feature** | Minor updates, non-security feature upgrades, major OS version upgrades | **Next scheduled monthly or quarterly window** | Tested pilot group first; hold major OS jumps 30–60 days if business apps need vendor certification |

\*Starter targets are a starting point to calibrate, not universal legal mandates.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Reconcile the patch tool's device and server list against the asset register ([IT-SOP-003](IT-SOP-003-device-setup-and-asset-management.md)) so offline or missing agents are visible | systems-administrator | A0 | Reconciled scope list |
| 2 | Review new advisories and pending updates, classify severity using the table above, and flag any emergency/critical exposures | systems-administrator | A0 | Prioritized patch plan |
| 3 | Confirm a current backup or snapshot exists ([IT-SOP-005](IT-SOP-005-backup-verification-and-restore-testing.md)) and document the rollback step before patching any server or network appliance | systems-administrator | A0 | Pre-patch backup & rollback check |
| 4 | Deploy updates to the **pilot ring** (IT devices plus 5%–10% representative volunteers or staging servers) and monitor tickets for 24–48 hours (shortened to 2–4 hours for emergencies) | systems-administrator | A0 | Pilot validation (human-executed) |
| 5 | Send plain-language maintenance or reboot notice to affected staff before enforced restarts | systems-administrator | A2 | Maintenance notice sent |
| 6 | Roll out approved patches to production rings with a grace period followed by an enforced restart deadline | systems-administrator | A0 | Production deployment (human-executed) |
| 7 | Follow up on non-compliant or offline endpoints after the deadline; assist stuck devices via [IT-SOP-001](IT-SOP-001-service-desk-requests-and-incidents.md) | it-support-technician | A2 | Overdue follow-up tickets |
| 8 | For any patch that cannot be applied on time, record a time-bound exception with compensating controls for sign-off by `security-lead` and `head-of-it` | systems-administrator | A1 | Approved exception entry |
| 9 | Publish the monthly patch compliance report ([IT-KPI-009](../kpis.md#it-kpi-009)), overdue count, unsupported end-of-life software list and expiring exceptions | systems-administrator | A1 | Monthly compliance report |

## Exception rules
Every deferred patch needs a written entry in the exception register containing:
- affected asset(s) and vulnerability/patch ID,
- business reason patching would break operations right now,
- **compensating control** (for example: network isolation, disabling the vulnerable feature, restricting access behind VPN/MFA, heightened EDR monitoring),
- **expiry date** (maximum 30 days for Critical/High, 90 days for Medium) and remediation plan,
- sign-off by both `security-lead` and an internal `head-of-it` (the owner or an office/operations manager in a small business; an MSP never approves its own patch exceptions; if one person holds both roles, follow `business-context.md` on whether a second internal approver is required, and never allow self-approval).

Expired exceptions automatically count as non-compliant in [IT-KPI-009](../kpis.md#it-kpi-009) until patched or re-approved.

## Decision rules
- **Pushing patches, firmware updates or server reboots is human-executed (`A0`):** an agent never triggers deployments or restarts.
- **Browsers auto-update continuously:** configure managed browsers to apply security updates automatically and prompt for restart within 48 hours.
- **No server patch without a verified backup or snapshot** from the past 24 hours ([IT-SOP-005](IT-SOP-005-backup-verification-and-restore-testing.md)).
- If a pilot patch breaks a critical business app, halt broad rollout immediately, open an exception with compensating controls, and test the vendor's workaround.
- **End-of-life (EOL) operating systems or hardware** that no longer receive security updates from the vendor must be isolated from general network/internet access if kept running, with documented risk acceptance from `security-lead` and `owner-ceo` and a funded replacement plan within 30 days.
- If threat intelligence or logs indicate an unpatched system may already have been exploited before patching, **stop before rebooting or wiping** and escalate to [IT-SOP-006](IT-SOP-006-security-incident-response.md) so evidence is preserved.

## Quality checks
- [ ] Patch inventory was reconciled against the IT asset register so missing agents were caught.
- [ ] Pre-patch backup and rollback notes existed before server or firewall maintenance.
- [ ] Pilot ring completed before broad rollout (or emergency fast-track was approved by `head-of-it`).
- [ ] Every overdue Critical/High asset either has a follow-up ticket or a current signed exception with a compensating control.
- [ ] Monthly compliance score ([IT-KPI-009](../kpis.md#it-kpi-009)) shows both patched % and long-offline devices separately.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Zero-day actively exploited on an internet-facing VPN, firewall or server | Treat as P1; check immediately for local compromise, and if indicators are present, contain and preserve evidence under [IT-SOP-006](IT-SOP-006-security-incident-response.md) before any firmware change or reboot; otherwise apply vendor mitigation or patch immediately | security-lead, head-of-it |
| Patch causes outage or boot failure during rollout | Halt rollout, execute rollback plan, open P1/P2 incident under [IT-SOP-001](IT-SOP-001-service-desk-requests-and-incidents.md) | head-of-it |
| Employee repeatedly postpones or blocks security restarts past deadline | Notify user and `line-manager`; enforce scheduled restart window | head-of-it |
| Legacy software requires an unsupported EOL operating system | Isolate from general network/internet, document risk acceptance and replacement date | security-lead, owner-ceo |

## Records
Monthly patch compliance reports, emergency patch tickets, server maintenance logs, and the patch exception register, retained for at least 12 months.

## Agent notes
[`report-patch-compliance`](../../../departments/it/skills/report-patch-compliance/SKILL.md) reconciles inventory and patch exports (step 1), flags overdue devices by severity tier and expired exceptions (steps 2 and 8), and drafts rollout notices, user reminder messages and the monthly compliance report (steps 5, 7 and 9). Sending user reminders or creating follow-up tickets is **A2** at most, after explicit approval. It never deploys updates, edits MDM policies or reboots machines.
