# IT workflows

## Request, change and incident flow (end to end)

```mermaid
flowchart TD
  IN["Inbound event<br/>user ticket, HR notice, alert, phishing report"] --> T{"Intake & screen<br/>IT-SOP-001"}
  T -- "Suspected breach / lost device / clicked phish" --> SIR["Security incident response<br/>IT-SOP-006"]
  T -- "Suspicious email / message (no click)" --> PHI["Phishing analysis & block<br/>IT-SOP-007"]
  PHI -- "Compromise found" --> SIR
  T -- "Access request or HR joiner/mover/leaver" --> JML["Access & JML<br/>IT-SOP-002"]
  JML -- "Needs laptop or return" --> DEV["Device setup & asset register<br/>IT-SOP-003"]
  T -- "New software or SaaS request" --> SAAS["Software & vendor review<br/>IT-SOP-008"]
  SAAS -- "IT cleared + OPS-SOP-001/002 approved" --> JML
  T -- "Break/fix or how-to" --> SD["Troubleshoot & resolve<br/>IT-SOP-001"]
  SD -- "P1 outage" --> MAJ["Major incident bridge<br/>head-of-it + status updates"]
  MAJ --> SD
  SIR -- "Restore from clean backup" --> BKP["Backup restore<br/>IT-SOP-005"]
  SIR -- "Emergency patch" --> PAT["Patch deployment<br/>IT-SOP-004"]
  SD --> CLS["Requester confirms -> Closed"]
  JML --> QAR["Verified in quarterly access review<br/>IT-SOP-009"]
```

## Weekly, monthly and quarterly rhythm

```mermaid
flowchart LR
  D["Daily:<br/>Ticket queue & phishing triage (001, 007)<br/>Leaver lockouts (002) · Backup alerts (005)"] --> W["Weekly:<br/>SLA & backlog check (001)<br/>Endpoint & patch compliance (003, 004)<br/>Backup summary (005)"]
  W --> M["Monthly:<br/>Maintenance patch window (004)<br/>SaaS renewals & shadow-IT check (008)<br/>IT KPI review"]
  M --> Q["Quarterly:<br/>Access & MFA review (009)<br/>Restore test drill (005)<br/>Phishing simulation & awareness check (007)"]
```

| When | What | SOP | Skill |
|---|---|---|---|
| As tickets and alerts arrive (within P1–P4 response target) | Classify, screen for security risk, set priority and acknowledge | IT-SOP-001 | `triage-it-request` |
| Daily across open support tickets | Diagnose issues, draft user steps or L2 escalation notes, confirm fixes | IT-SOP-001 | `troubleshoot-it-issue` |
| Immediately on urgent leaver notice; before start/move date for joiners/movers | Prepare least-privilege access checklist and approvals for admin execution | IT-SOP-002 | `prepare-access-change` |
| At least 5 business days before a starter joins, or on hardware return/refresh | Prepare build, encryption/MDM checklist, asset record and return/wipe plan | IT-SOP-003 | `plan-device-setup` |
| As suspicious messages are reported | Inspect headers and defanged indicators safely; draft block list and user reply | IT-SOP-007 | `analyze-phishing-report` |
| Immediately on security alert, lost device or confirmed compromise | Coordinate severity, evidence log, containment checklist and post-incident review | IT-SOP-006 | `run-security-incident` |
| Daily alert check; weekly summary | Check backup job logs against scope and 3-2-1 rules; flag failures | IT-SOP-005 | `check-backups` |
| Weekly compliance check; monthly patch window | Check inventory against severity patch windows and expiring exceptions | IT-SOP-004 | `report-patch-compliance` |
| Before adopting any new software, or 60–90 days before a renewal's notice deadline | Assess data tier, security, SSO/MFA, DPA needs and duplicate tools | IT-SOP-008 | `review-saas-vendor` |
| Quarterly | Cross-check user/admin exports against HR roster, collect owner sign-offs, verify removals | IT-SOP-009 | `run-access-review` |

## Where humans must act

These actions are never delegated to an agent, whatever `business-context.md` says (see [hard stops](../00-company-foundations/governance-and-autonomy.md#hard-stops)):

- **granting, changing or revoking access**, admin roles, passwords, sessions, API keys, firewall rules or MFA settings,
- **verifying a requester's identity** on a second channel before any password reset or sign-in recovery,
- **disabling or loosening security controls** (MFA, endpoint protection, disk encryption, mail filtering or audit logging),
- **isolating hosts, wiping devices, deleting accounts or records, or restoring backups** over any system,
- **deploying patches or configuration changes** to endpoints, servers or cloud tenants,
- **launching simulated phishing campaigns** without written sign-off from `head-of-it` and `owner-ceo`,
- **signing vendor contracts or DPAs, approving software spend**, or accepting risk exceptions,
- **deciding whether a security incident is a reportable breach** or sending external notices to customers, regulators, law enforcement, insurers or the press.
