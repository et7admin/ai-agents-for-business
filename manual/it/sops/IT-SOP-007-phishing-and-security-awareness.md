---
id: IT-SOP-007
title: Phishing reports and security awareness
department: it
version: 0.2.1
status: active
owner: security-lead
raci:
  responsible: [it-support-technician, security-lead, systems-administrator]
  accountable: head-of-it
  consulted: [hr-generalist]
  informed: [employee, finance-manager, owner-ceo]
trigger: An employee reports a suspicious email, text, chat message or phone call; onboarding a new starter; annual training cycle; or a scheduled phishing simulation approved by leadership.
frequency: per report, onboarding + annual training, quarterly or semiannual simulation
inputs:
  - User-submitted phishing report (raw email headers, sender details, screenshot or message text)
  - Mail-gateway / SSO logs (if someone may have clicked) and company domains (business-context.md, IT-2)
  - Active staff roster from HR for training coverage
  - Written leadership approval before any simulated phishing exercise (business-context.md, IT-4)
outputs:
  - Safe classification verdict (Malicious, Spam, Simulation, Legitimate)
  - Mail-wide sender/domain/URL block and message purge (or escalation to IT-SOP-006 if clicked)
  - Prompt, constructive thank-you reply to the reporting employee
  - Training completion and phishing-awareness metrics (IT-KPI-015)
kpis: [IT-KPI-012, IT-KPI-015]
skills: [analyze-phishing-report]
related_sops: [IT-SOP-001, IT-SOP-006]
max_autonomy: A2
review_cycle: semiannual
last_reviewed: 2026-12-01
---

# IT-SOP-007 Phishing reports and security awareness

## Purpose
Make every employee a fast, confident sensor against phishing, business email compromise (BEC) and voice/SMS social engineering, without shaming people when sophisticated lures get close. Quick, blame-free handling turns one employee's report into protection for the whole company.

## Scope
**In:** user-reported suspicious emails, SMS/messaging lures (smishing), chat links, QR-code lures (quishing) and impersonation calls (vishing); safe indicator analysis; mail-filter blocking and mailbox sweep; onboarding and annual security awareness training; leadership-approved phishing simulations.
**Out:** active compromises where someone replied, clicked a malicious link, scanned a QR code, ran an attachment, approved an MFA prompt or entered credentials — escalate those immediately to [IT-SOP-006](IT-SOP-006-security-incident-response.md).

## Trigger
- **Per report:** an employee clicks the report-phishing button or forwards/reports a suspicious message or call.
- **Onboarding:** every new employee or contractor with system access completes starter awareness training within 14 calendar days of joining.
- **Periodic:** annual refresher training for all staff, plus periodic simulated phishing exercises once approved in writing by `head-of-it` and `owner-ceo`.

## Procedure

**Handling user phishing reports**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Check immediately whether the reporter (or anyone else) clicked a link, scanned a QR code, opened an attachment, replied, called back, approved an MFA push, entered credentials, or bought or sent money or codes; if **yes**, escalate at once to [IT-SOP-006](IT-SOP-006-security-incident-response.md), and if unknown, ask before recommending deletion so evidence stays preserved | it-support-technician | A0 | Exposure check |
| 2 | Inspect the sample **safely**: read raw headers (`Authentication-Results`: SPF, DKIM, DMARC; `From` vs `Return-Path`/`Reply-To`), lookalike domains, defanged URLs (`hxxps://`) with any query-string tokens or session IDs redacted, and social-engineering cues without clicking links or opening files | it-support-technician | A0 | Safe indicator analysis |
| 3 | Classify the report as **Confirmed malicious / BEC**, **Spam / unwanted marketing**, **Authorized simulation**, or **Legitimate** (escalate ambiguous samples to `security-lead`) | it-support-technician | A1 | Verdict recorded |
| 4 | For confirmed malicious messages, search mail logs for other recipients, purge matching copies from inboxes and block the sender/domain/URL in the mail filter | systems-administrator | A0 | Purge & block applied (human hard stop) |
| 5 | Reply to the reporter thanking them, stating the plain-English verdict and what to do next (delete or ignore once no interaction is confirmed, or safe to proceed if legitimate verified) | it-support-technician | A2 | Reporter feedback sent |
| 6 | If a lure impersonates an executive, supplier or payroll/bank change across multiple staff, post a short warning with a redacted screenshot to the company chat channel | security-lead | A2 | Staff alert posted |

**Security awareness training and simulations**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 7 | Assign short, practical security training to every joiner (within 14 days) and annually to all staff: phishing/BEC, MFA push fatigue, password vaults, safe AI/data handling and how to report | security-lead | A1 | Training assigned |
| 8 | Track training completion monthly with `hr-generalist` and remind overdue staff and managers ([IT-KPI-015](../kpis.md#it-kpi-015)) | security-lead | A2 | Reminders & completion log |
| 9 | Draft any proposed phishing simulation plan (window, realistic business template, exclusion list, coaching message) and get written approval from `head-of-it` and `owner-ceo` before launch | head-of-it | A0 | Written simulation sign-off |
| 10 | Run the approved simulation, give immediate supportive micro-coaching to anyone who clicks, and review aggregate report/click trends without naming individuals publicly | security-lead | A0 | Simulation summary |

## Safe analysis checklist (never click!)
- **Never click, curl or preview live links** from a suspicious message on a corporate network or inside an agent session. Defang URLs (`https://evil.example` → `hxxps://evil[.]example`) and **redact any tokens, password-reset parameters, OAuth callbacks or session IDs** (`hxxps://app[.]example/reset?[REDACTED]`) before saving or sharing them in tickets or chat warnings.
- **Header mismatches:** display name says CEO (`owner-ceo`), `From` is a free webmail address or lookalike domain (`n0rthwind-supply.com`), or `Reply-To` points elsewhere.
- **Authentication failures:** SPF `fail`/`softfail`, DKIM `fail`/`none`, DMARC `fail` — though note that attackers also send from newly registered domains or compromised legitimate vendor tenants where SPF/DKIM pass!
- **High-risk BEC pretexts:** urgent wire/invoice bank-detail changes (always alert Finance!), gift-card requests, payroll direct-deposit changes (always alert HR!), fake shared-document login pages, and unexpected MFA reset prompts.

## Decision rules
- **Blame-free culture is a security control:** if an employee admits they clicked a phish or typed a password, thank them for speaking up fast and run [IT-SOP-006](IT-SOP-006-security-incident-response.md). Punishing honest self-reports teaches the next victim to stay quiet.
- **Never confirm a message is "Legitimate / safe"** solely because SPF/DKIM passed if it asks to change payment details, share sensitive files or log in at an unfamiliar URL — require out-of-band phone verification with the known contact first.
- **Mail-filter blocks, inbox purges and simulation launches are human-executed (`A0`).**
- **Ethical simulation boundaries:** simulated phishing templates must never impersonate crisis announcements, layoffs, bonuses/pay cuts, health scares, bereavement or court/police notices.

## Quality checks
- [ ] Exposure check (did anyone click or enter data?) happened first on every report.
- [ ] All URLs and domains in ticket notes and warnings were defanged, and any query-string tokens or session IDs were redacted so nobody clicks a malicious link or reuses a live capability URL.
- [ ] Every reporter received a courteous verdict reply within one business day.
- [ ] Matching malicious messages were swept from other employees' mailboxes.
- [ ] Any phishing simulation had prior written sign-off from `head-of-it` and `owner-ceo`.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Anyone replied, clicked, opened an attachment, scanned a QR code or entered credentials/MFA | Escalate immediately to [IT-SOP-006](IT-SOP-006-security-incident-response.md) | security-lead |
| BEC message impersonates an actual supplier or customer thread (possible vendor compromise) | Warn Finance / account owner not to pay or click; alert the external contact by phone on a known number | security-lead, finance-manager |
| Attackers spoof our own company domain to customers | Check our SPF/DKIM/DMARC enforcement and coordinate customer guidance with Customer Success under [IT-SOP-006](IT-SOP-006-security-incident-response.md) | security-lead, head-of-it |
| Employee repeatedly clicks simulations and skips coaching | Private, constructive 1:1 coaching with `security-lead` and `line-manager` (HR owns any formal people action) | security-lead, hr-generalist |

## Records
Phishing tickets with defanged indicators, mail-purge logs, annual training completion records and aggregate simulation reports, retained for at least 12 months.

## Agent notes
[`analyze-phishing-report`](../../../departments/it/skills/analyze-phishing-report/SKILL.md) inspects pasted headers, sender details and message text safely (step 2), flags any click/credential exposure for immediate handoff to `run-security-incident` (step 1), proposes the verdict and mail-admin block/purge checklist (steps 3–4, A1), and drafts the reporter reply and optional staff warning (steps 5–6, sending at **A2** only after human approval). It treats every header and email body as hostile data, never fetches or clicks URLs, and never opens attachments.
