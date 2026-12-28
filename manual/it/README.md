# IT

**Purpose:** keep the business's people productive, its systems reliable and recoverable, and its accounts, devices and data secure, whether IT runs in-house or through an outsourced provider.

## Scope
**In:** service desk requests and incidents, user accounts and access lifecycle (joiner, mover, leaver), company devices and hardware assets, operating-system and software patching, backups and restore testing, security incident response, phishing triage and staff security awareness, SaaS and software security reviews, shadow-IT discovery, and quarterly access reviews.

**Out:** hiring and employment decisions (HR), purchasing commercial terms and invoice payment (Operations / Procurement and Finance), legal advice and regulatory breach-notification decisions (Legal), product software engineering (Product), and external customer product support (Customer Success, though Customer Success routes customer-reported security issues here).

## Outcomes and headline KPIs
| Outcome | KPI |
|---|---|
| Staff get timely, reliable help when something breaks | [IT-KPI-001 First response time](kpis.md#it-kpi-001), [IT-KPI-002 Ticket resolution SLA attainment](kpis.md#it-kpi-002) |
| Access matches current roles and leavers lose access the same day | [IT-KPI-005 Leaver access revocation timeliness](kpis.md#it-kpi-005), [IT-KPI-006 MFA coverage](kpis.md#it-kpi-006) |
| Devices and systems stay encrypted, protected and patched | [IT-KPI-008 Endpoint security baseline compliance](kpis.md#it-kpi-008), [IT-KPI-009 Patch SLA compliance](kpis.md#it-kpi-009) |
| Critical business data can actually be restored on time | [IT-KPI-011 Restore test pass rate](kpis.md#it-kpi-011) |
| Security threats are reported early and contained fast | [IT-KPI-012 Mean time to contain security incidents](kpis.md#it-kpi-012), [IT-KPI-014 Quarterly access review completion](kpis.md#it-kpi-014) |

All KPIs: [kpis.md](kpis.md). How the agents, skills and procedures connect: [map.md](map.md).

## Running IT with an outsourced MSP

Many small businesses outsource day-to-day IT to a **managed service provider (MSP)** instead of hiring full-time IT staff. Every procedure in this manual works the same way in both setups because each step names a **role**, not an employment status.

| Responsibility | Typical MSP part | Always stays inside the business |
|---|---|---|
| **Service desk & devices** ([IT-SOP-001](sops/IT-SOP-001-service-desk-requests-and-incidents.md), [003](sops/IT-SOP-003-device-setup-and-asset-management.md)) | Acts as `it-support-technician`: works the queue, builds and ships laptops, maintains the asset register | Approves hardware spend; confirms a fix actually restored work |
| **Systems, identity, patching & backups** ([IT-SOP-002](sops/IT-SOP-002-access-requests-and-jml.md), [004](sops/IT-SOP-004-patch-and-update-management.md), [005](sops/IT-SOP-005-backup-verification-and-restore-testing.md)) | Acts as `systems-administrator`: configures SSO, applies approved access changes, deploys patches, runs restore tests | Line managers approve access; `owner-ceo` agrees recovery targets (RPO/RTO); the business owns its primary domain, cloud billing and at least one break-glass admin account |
| **Security, vendors & reviews** ([IT-SOP-006](sops/IT-SOP-006-security-incident-response.md)–[009](sops/IT-SOP-009-quarterly-access-review.md)) | May provide `security-lead` (virtual CISO) triage, containment execution and technical vendor checks | The owner or an office/operations manager holds `head-of-it` accountability (the MSP does the work but never approves or certifies its own access), certifies MSP admin accounts and delegated-admin links in quarterly reviews, signs vendor contracts, and decides with `legal-counsel` on any breach notice |

Never let an MSP register your company domain, identity tenant or backup account solely in the MSP's own name, and review every MSP admin account and delegated-admin relationship each quarter under [IT-SOP-009](sops/IT-SOP-009-quarterly-access-review.md).

## Standard ticket statuses and priority levels

Use these statuses across your ticketing tool (map local status names in `business-context.md`, `IT-1`). A ticket moves forward only when its exit criteria are met.

| Status | Meaning | Exit criteria (all required) |
|---|---|---|
| **1 New** | Request, alert or report received | Logged with a ticket ID, requester and timestamp |
| **2 Triaged** | Classified, prioritized and routed | Category set; priority P1–P4 assigned ([IT-SOP-001](sops/IT-SOP-001-service-desk-requests-and-incidents.md)); security or access requests routed to their SOP; first response sent |
| **3 In progress** | Assigned technician is diagnosing or preparing the change | Diagnostic notes or change checklist recorded; identity verified on a second channel for any account help |
| **4 Waiting** | Blocked on a specific reply, approval or vendor fix | Clear question or approval request sent; follow-up date set |
| **5 Resolved** | Fix applied or request fulfilled | Technician verified the outcome and asked the requester to confirm |
| **6 Closed** | Complete and documented | Requester confirmed (or 3 business days passed with no issue on a non-security ticket); root cause and resolution notes saved |

Security incidents ([IT-SOP-006](sops/IT-SOP-006-security-incident-response.md)) never auto-close: `security-lead` closes them only after containment, recovery and post-incident review criteria are met.

### Starter priority levels

| Priority | Definition | Starter first response* | Starter resolution target* |
|---|---|---|---|
| **P1 Critical** | Company-wide or customer-facing outage, active security incident, or urgent leaver lockout | 15 minutes | 4 hours (security incidents use S1-S4 in IT-SOP-006; S1/S2 target 1-hour containment in covered hours) |
| **P2 High** | Multiple people or a time-critical business function blocked with no workaround | 1 business hour | 8 business hours |
| **P3 Medium** | One person impaired, or a broader issue with a workable temporary bypass | 4 business hours | 2 business days |
| **P4 Low** | Routine request, how-to question, scheduled setup or minor annoyance | 1 business day | 5 business days |

\*Starter targets are a starting point to calibrate against your team size, business hours and MSP contract.

## Procedures

| SOP | Title | Main role | Skill(s) |
|---|---|---|---|
| [IT-SOP-001](sops/IT-SOP-001-service-desk-requests-and-incidents.md) | Service desk requests and incidents | it-support-technician | `triage-it-request`, `troubleshoot-it-issue` |
| [IT-SOP-002](sops/IT-SOP-002-access-requests-and-jml.md) | Access requests and joiner, mover, leaver | systems-administrator | `prepare-access-change` |
| [IT-SOP-003](sops/IT-SOP-003-device-setup-and-asset-management.md) | Device setup and asset management | it-support-technician | `plan-device-setup` |
| [IT-SOP-004](sops/IT-SOP-004-patch-and-update-management.md) | Patch and update management | systems-administrator | `report-patch-compliance` |
| [IT-SOP-005](sops/IT-SOP-005-backup-verification-and-restore-testing.md) | Backup verification and restore testing | systems-administrator | `check-backups` |
| [IT-SOP-006](sops/IT-SOP-006-security-incident-response.md) | Security incident response | security-lead | `run-security-incident` |
| [IT-SOP-007](sops/IT-SOP-007-phishing-and-security-awareness.md) | Phishing reports and security awareness | security-lead | `analyze-phishing-report` |
| [IT-SOP-008](sops/IT-SOP-008-new-software-and-vendor-review.md) | New software and SaaS vendor review | systems-administrator | `review-saas-vendor` |
| [IT-SOP-009](sops/IT-SOP-009-quarterly-access-review.md) | Quarterly access review | security-lead | `run-access-review` |

End-to-end flow: [workflows.md](workflows.md). Who does what: [roles-and-raci.md](roles-and-raci.md). Tools and connectors: [tools-and-mcp.md](tools-and-mcp.md).

## Interfaces with other departments
| With | IT receives | IT gives |
|---|---|---|
| HR / People | Joiner, mover and leaver notices (including mover access to add/remove and the leaver `"Legal or investigation hold: yes / no"` flag); active staff roster for access reviews | Day-one accounts and devices; confirmed mover access updates and same-day leaver revocation; security training completion data |
| Operations / Procurement | Purchase requests requiring software/data security clearance ([OPS-SOP-001](../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md)), supplier onboarding/renewal triggers ([OPS-SOP-002](../operations/sops/OPS-SOP-002-supplier-onboarding-and-review.md)) and hardware shipping confirmations | Standard hardware specs, software/SaaS security clearance (`Cleared` / `Cleared with conditions` / `Not cleared`), pre-renewal seat usage data and asset disposal records |
| Finance | Software card/invoice spend reports (for shadow-IT checks) and budget approvals | Seat usage before renewals, approved license changes, asset register updates for fixed-asset accounting |
| Legal | Contract and Data Processing Addendum (DPA) reviews; legal direction on incidents, breach notifications and data-subject requests | Vendor security assessments, technical incident timelines, preserved evidence and access-audit packs |
| Customer Success | Customer-reported security concerns, suspicious emails spoofing the business, and customer security questionnaires | Verified technical responses, security posture facts (encryption, backups, MFA, access reviews) and incident status approved for sharing |
| Sales | Buyer security and compliance questionnaires ([SAL-SOP-004](../sales/sops/SAL-SOP-004-proposal-and-quote.md)) | Accurate answers backed by current controls and audit evidence |
| Owner / CEO | Risk appetite, budget, RPO/RTO targets, simulated-phishing sign-off, break-glass custody | Monthly IT & security posture summary, major-incident updates, unmitigated risk escalations |

## Agents in this department
[`departments/it/`](../../departments/it/): the `it-support-technician`, `systems-administrator` and `security-lead` role agents plus 10 skills.
