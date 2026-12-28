---
id: IT-SOP-003
title: Device setup and asset management
department: it
version: 0.2.1
status: active
owner: head-of-it
raci:
  responsible: [it-support-technician]
  accountable: head-of-it
  consulted: [systems-administrator, security-lead, procurement-specialist, legal-counsel]
  informed: [employee, line-manager, finance-manager, hr-generalist]
trigger: A new starter needs hardware, an existing device needs replacement or repair, an employee leaves or changes equipment, or a device reaches end of life.
frequency: per event, monthly asset reconciliation
inputs:
  - 'Joiner/replacement hardware request, or HR leaver return notice with the "Legal or investigation hold: yes / no" flag'
  - Standard hardware specs and BYOD policy (business-context.md, IT-2) plus endpoint security baseline (below)
  - Current IT asset register
outputs:
  - Configured, encrypted, MDM-enrolled device with endpoint protection active
  - Updated IT asset register record with serial number, assignee and baseline status
  - Signed or ticket-confirmed employee acceptable-use / handover record
  - Verified return, clean rebuild for reassignment, or documented cryptographic wipe / destruction record
kpis: [IT-KPI-007, IT-KPI-008]
skills: [plan-device-setup]
related_sops: [IT-SOP-001, IT-SOP-002, IT-SOP-004, IT-SOP-006, OPS-SOP-001, HR-SOP-008]
max_autonomy: A2
review_cycle: semiannual
last_reviewed: 2026-12-01
---

# IT-SOP-003 Device setup and asset management

## Purpose
Ensure every person working on company systems uses a known, encrypted, protected device, and account for every laptop, desktop, phone and peripheral from purchase to secure disposal. An untracked or unencrypted laptop turns a routine lost bag into a reportable data incident.

## Scope
**In:** company-owned laptops, desktops, mobile devices, servers/network gear and high-value peripherals; procurement handoff; standard OS build and MDM enrollment; the IT asset register; device returns, reassignments and end-of-life wiping/disposal.
**Out:** negotiating supplier contracts or paying invoices (Operations / Procurement and Finance), user account creation ([IT-SOP-002](IT-SOP-002-access-requests-and-jml.md)), ongoing OS patching ([IT-SOP-004](IT-SOP-004-patch-and-update-management.md)), and lost or stolen active devices (report immediately under [IT-SOP-006](IT-SOP-006-security-incident-response.md)).

## Trigger
HR triggers a new-starter setup (target: at least 5 business days before day one), a device breaks or ages out, HR triggers a leaver return, or the monthly asset reconciliation flags an untracked device.

## Standard endpoint security baseline
Every company computer must pass **all** of these before handover:
1. **Mobile device management (MDM) enrolled** with remote wipe, and remote lock where the tool offers it for that kind of device, tested/active. Many tools, Microsoft Intune among them, can lock phones, tablets and Macs but not Windows PCs. Write down which steps replace it ([IT-SOP-006](IT-SOP-006-security-incident-response.md#decision-rules)).
2. **Full-disk encryption enabled** (using the operating system's built-in full-disk encryption) with recovery keys escrowed automatically in MDM/directory — never stored in plain text in tickets or spreadsheets.
3. **Endpoint protection (EDR/antivirus) installed,** updating and reporting healthy to the console.
4. **Host firewall enabled** and automatic screen lock set (starter baseline: 5–10 minutes idle, password/biometric required on wake).
5. **Standard user account for daily work:** the employee does not run day-to-day apps as an unrestricted local administrator unless an exception is approved by `security-lead` and `head-of-it` (if one person holds both roles, follow `business-context.md` on whether a second internal approver is required, and never allow self-approval).
6. **Current OS and browser updates installed** ([IT-SOP-004](IT-SOP-004-patch-and-update-management.md)) and bloatware removed.

## Procedure

**Procurement handoff and build**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Check clean spare stock in the asset register; if none fits the role spec, send the standard hardware specification to `procurement-specialist` for purchase request and approval under [OPS-SOP-001](../../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md) | it-support-technician | A1 | Stock allocation or purchase spec |
| 2 | On delivery (or direct vendor drop-ship with zero-touch MDM), record asset tag, make, model, serial number, purchase date, warranty end and status `In build` in the asset register | it-support-technician | A1 | Asset register entry |
| 3 | Apply the standard build and verify every item of the endpoint security baseline above | it-support-technician | A0 | Verified baseline device |
| 4 | Send shipping/collection details, day-one setup instructions and the acceptable-use prompt to the employee | it-support-technician | A2 | Handover instructions sent |
| 5 | Confirm day-one sign-in works alongside [IT-SOP-002](IT-SOP-002-access-requests-and-jml.md), log the employee's acceptable-use acknowledgment, and set asset status to `Assigned` with the owner's name | it-support-technician | A2 | Acknowledgment logged; status `Assigned` |

**Return, reassignment and secure disposal**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 6 | On departure or swap, send return instructions and prepaid courier label (if remote), and set asset status to `Pending return` | it-support-technician | A2 | Return initiated |
| 7 | Check the **"Legal or investigation hold: yes / no"** flag on the HR leaver notice before touching storage; if **yes** or blank, quarantine the encrypted device untouched as `Legal hold` and confirm with `hr-generalist` and `legal-counsel` | it-support-technician | A0 | Hold check logged |
| 8 | Only after a confirmed **no** on the hold check, perform a verified cryptographic erase or full wipe and clean OS reinstall before returning to `In stock` | it-support-technician | A0 | Clean spare device (human hard stop) |
| 9 | For end-of-life, damaged or retired devices (confirmed **no** hold), perform cryptographic wipe or physical drive destruction, obtain a wipe log or certified recycler certificate, remove from MDM, and notify `finance-manager` | it-support-technician | A0 | Disposal certificate & asset retired (human hard stop) |
| 10 | Monthly: reconcile active MDM/SSO device sign-ins against the asset register and investigate any unmanaged or missing device | systems-administrator | A0 | Monthly asset reconciliation |

## Required asset register fields
`Asset tag` · `Category` · `Make & model` · `Serial number` · `Hostname` · `Status` (`In build`, `In stock`, `Assigned`, `Pending return`, `Legal hold`, `Lost/stolen`, `Retired/wiped`) · `Assigned user` · `Location` · `Purchase date & cost ref` · `Warranty expiry` · `MDM enrolled (Y/N)` · `Disk encrypted (Y/N)` · `Disposal/wipe reference`.

## Decision rules
- **No unencrypted or unmanaged device accesses confidential company systems.** If personal devices (BYOD) are allowed for email or chat, `business-context.md` (`IT-2`) must say so explicitly and require MFA, screen lock and containerization/app protection.
- **Wiping, factory-resetting or destroying a device is a destructive [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops):** a human technician executes it only after confirming `"Legal or investigation hold: no"` in step 7. Preserve devices and records once litigation is reasonably foreseeable, and ask `legal-counsel` whenever the hold flag is `yes`, blank or uncertain (this is general information, not legal advice).
- **Lost or stolen device = immediate security incident:** do not wait to see if it turns up. Escalate the same hour to [IT-SOP-006](IT-SOP-006-security-incident-response.md) so an admin can **cut off the device** (remote lock, or the replacement steps for a Windows PC) and revoke sessions immediately (triggering a remote **wipe** only when authorized under [IT-SOP-006](IT-SOP-006-security-incident-response.md) after confirming no forensic capture or legal hold applies).
- If a departing employee has not shipped their laptop within 5 business days after exit, cut off the device (remote lock, or the replacement steps in [IT-SOP-006](IT-SOP-006-security-incident-response.md#decision-rules)) and escalate to `hr-generalist` and `head-of-it`.
- Never donate, sell or recycle a company device or drive without a recorded cryptographic wipe or physical destruction record.

## Quality checks
- [ ] Every active device in MDM/EDR appears in the asset register, and vice versa ([IT-KPI-008](../kpis.md#it-kpi-008)).
- [ ] Encryption recovery keys are escrowed in MDM/directory, never pasted into tickets or notes.
- [ ] Joiners whose notice met the 5-business-day lead time had working hardware before day-one start ([IT-KPI-007](../kpis.md#it-kpi-007)).
- [ ] Hold check was recorded before every wipe, rebuild or disposal.
- [ ] Every retired asset has a linked wipe log or certified destruction record.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Device reported lost or stolen (office, home, travel) | Open a security incident immediately, with the severity from its table ([IT-SOP-006](IT-SOP-006-security-incident-response.md)); admin locks device and revokes sessions | security-lead, head-of-it |
| Developer or specialist requests local admin rights | Require business justification, approve time-bound elevation or separate local admin account, log exception | security-lead, head-of-it |
| Leaver refuses or fails to return company hardware | Lock device in MDM, keep encrypted, hand recovery follow-up to HR | hr-generalist, head-of-it |
| Hardware lead times threaten a new starter's day one | Allocate a clean spare laptop temporarily while ordered unit ships | head-of-it |

## Records
Asset register (continuous), handover confirmations, monthly reconciliation notes, and wipe/disposal certificates (retained for at least 3 years, or longer if required by tax/fixed-asset rules in Finance).

## Agent notes
[`plan-device-setup`](../../../departments/it/skills/plan-device-setup/SKILL.md) checks spare inventory exports, drafts procurement specs, standard build checklists, asset register updates, employee handover/return emails and hold-before-wipe checklists. It may send handover or return instructions at **A2** after explicit human approval. It never enrolls/unenrolls MDM, changes security policies, reads recovery keys, or triggers remote lock/wipe.
