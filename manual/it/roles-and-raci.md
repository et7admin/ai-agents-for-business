# IT roles and RACI

Role IDs come from the [roles directory](../00-company-foundations/roles-directory.md).

## Roles

| Role | Owns | Typical weekly time on | Agent |
|---|---|---|---|
| **head-of-it** | Overall IT reliability, security posture, IT budget, MSP oversight, risk sign-off and break-glass governance | Major incidents, vendor/exception approvals, MSP & KPI review | — (use `systems-administrator` and `security-lead`) |
| **it-support-technician** | Service desk queue, user troubleshooting, standard laptop builds, asset register, first-line phishing intake | Ticket triage, user fixes, new-starter laptops, device returns | [`it-support-technician`](../../departments/it/agents/it-support-technician.md) |
| **systems-administrator** | Identity provider (SSO/MFA), access execution, servers/cloud, patching, backups and SaaS configuration | Access changes, patch rings, daily backup checks, restore tests | [`systems-administrator`](../../departments/it/agents/systems-administrator.md) |
| **security-lead** | Security policy, incident response, phishing defense, awareness training, vendor security review, quarterly access audits | Alert & phishing review, vendor assessments, access reviews, drills | [`security-lead`](../../departments/it/agents/security-lead.md) |

## RACI by procedure

**R** responsible (does the work) · **A** accountable (one per SOP; signs off) · **C** consulted (gives input before) · **I** informed (told after).

| SOP | head-of-it | it-support-technician | systems-administrator | security-lead | employee | line-manager | hr-generalist | procurement-specialist | finance-manager | head-of-operations | customer-success-manager | legal-counsel | owner-ceo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [001 Service desk & incidents](sops/IT-SOP-001-service-desk-requests-and-incidents.md) | **A** | **R** | C | C | I | I |  |  |  |  | I |  | I |
| [002 Access & JML](sops/IT-SOP-002-access-requests-and-jml.md) | **A** | **R** | **R** | C | I | C | C |  |  |  |  | C |  |
| [003 Device & asset management](sops/IT-SOP-003-device-setup-and-asset-management.md) | **A** | **R** | C | C | I | I | I | C | I |  |  | C |  |
| [004 Patch & update management](sops/IT-SOP-004-patch-and-update-management.md) | **A** | C | **R** | C | I |  |  |  |  |  |  |  | I |
| [005 Backup & restore testing](sops/IT-SOP-005-backup-verification-and-restore-testing.md) | **A** |  | **R** | C |  |  |  |  | I | I |  |  | C |
| [006 Security incident response](sops/IT-SOP-006-security-incident-response.md) | **A** | I | **R** | **R** |  |  | C |  | I |  | C | C | C |
| [007 Phishing & awareness](sops/IT-SOP-007-phishing-and-security-awareness.md) | **A** | **R** | **R** | **R** | I |  | C |  | I |  |  |  | I |
| [008 New software & SaaS review](sops/IT-SOP-008-new-software-and-vendor-review.md) | **A** |  | **R** | **R** | I | C |  | C | C |  |  | C | I |
| [009 Quarterly access review](sops/IT-SOP-009-quarterly-access-review.md) | **A** |  | **R** | **R** |  | C | C |  | C |  |  |  | C |

Consulted roles outside IT engage when the procedure needs their authority: `line-manager` for role-access and tool-need approvals, `hr-generalist` for starter/mover/leaver triggers and active-staff rosters, `procurement-specialist` and `finance-manager` for purchasing and renewals, `customer-success-manager` when an outage or security incident touches customers, `legal-counsel` for legal holds, vendor DPAs and potential data breaches, and `owner-ceo` for RPO/RTO targets, incident decisions and certifying `head-of-it` and break-glass access.

## How roles collapse in a small business

Most small businesses do not employ four dedicated IT specialists. The RACI still applies so whoever wears each hat follows the same checks and approvals.

| Team size | Who holds what | Where agents help most |
|---|---|---|
| **Solo / founder-led (1–5)** | The owner or an office/operations manager holds `head-of-it` (and `security-lead`); an outsourced IT provider (MSP) or part-time contractor does `systems-administrator` and `it-support-technician` work, but never approves its own access. | `prepare-access-change`, `plan-device-setup`, `check-backups` and `review-saas-vendor` keep accounts, laptops, backups and tools organized from day one |
| **Small team with MSP (5–25)** | The owner or an office/operations manager holds `head-of-it` accountability; an outsourced MSP performs `it-support-technician` and `systems-administrator` (plus optional virtual `security-lead`), but never holds `head-of-it` or approves its own access. | `triage-it-request` and `analyze-phishing-report` cut noise before tickets hit the MSP; `run-access-review` and `report-patch-compliance` verify the MSP's work |
| **Growing team (25–75)** | One in-house IT generalist or IT manager (`head-of-it` + `it-support-technician`) paired with a `systems-administrator` or co-managed MSP, and a fractional or internal `security-lead`. | All 10 skills standardize checklists, incident logs, vendor reviews and quarterly audit packs |
| **Larger (75+)** | Dedicated help desk, sysadmin and security lead roles. | Consistent triage, change checklists and audit-ready evidence across every ticket and review |

## Separation of duties

- **An outsourced MSP never holds `head-of-it` or approves its own access, exceptions or spend:** in a small business, the owner or an office/operations manager holds `head-of-it` and signs off on MSP admin accounts, delegated-admin links, patch/MFA exceptions and software clearances.
- The person who **requests** access or a new SaaS tool does not **approve** it (`line-manager` or system owner approves), and the admin who **executes** privileged access changes does not approve their own elevation.
- In quarterly access reviews ([IT-SOP-009](sops/IT-SOP-009-quarterly-access-review.md)), **nobody certifies their own admin access**: `head-of-it` reviews the admin accounts and partner delegated-admin links of `systems-administrator`, `security-lead` and every MSP technician, and `owner-ceo` reviews `head-of-it` and break-glass accounts.
- **Backup administration and primary domain/billing ownership** are protected so a single compromised admin session cannot delete both live systems and immutable backups ([IT-SOP-005](sops/IT-SOP-005-backup-verification-and-restore-testing.md)).
- **Agents never approve or execute access, security or destructive changes.** Agents draft plans, checklists and reports; authorized humans approve and execute (see [governance and autonomy](../00-company-foundations/governance-and-autonomy.md)).
