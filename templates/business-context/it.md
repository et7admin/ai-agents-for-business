# IT settings
<!-- Paste this section into your business-context.md under "10. Department settings". Leave blanks; agents will ask. -->

## IT-1 Service desk, MSP and verification
- **IT operating model and MSP contact:** in-house, co-managed or outsourced MSP; MSP queue/portal, covered hours (e.g. 8x5 local business hours vs 24x7 P1/S1) and emergency phone line
- **Priority SLA targets:** starter targets are P1 15m response / 4h resolution, P2 1h / 8h, P3 4h / 2d, P4 1d / 5d (override here if your MSP contract or team size differs)
- **Ticket status mapping and status channel:** how your ticketing tool names `1 New` through `6 Closed`, plus your staff status channel (e.g. `#it-status`)
- **Second-channel identity verification rule:** starter rule — directory phone or live video for password lockouts where MFA is intact; live video check against the HR record or in-person check **plus** `line-manager` confirmation for any MFA reset (`head-of-it` also confirms for admin, finance or executive accounts)

## IT-2 Access baselines, devices and SaaS catalog
- **Primary domain(s) and MFA standard:** company email/web domain(s); phishing-resistant MFA (FIDO2/WebAuthn passkeys, hardware security keys or smart cards) for admin and break-glass accounts, passkeys or authenticator apps for standard users
- **Role-based access baselines:** link or summary of standard SSO groups and apps granted to each role
- **Approved SaaS catalog and system owners:** link or location of the SaaS catalog (with data tiers 1–4, business owners, technical admins, seat counts and cancellation notice deadlines)
- **Standard hardware models and shipping:** standard laptop/device specs by role, and whether hardware ships from in-house spare stock, an MSP or vendor zero-touch drop-ship
- **Personal device (BYOD) policy:** starter rule — no unmanaged personal devices on confidential systems; state here if mobile email/chat is allowed with MFA, screen lock and app protection

## IT-3 Patching and backup recovery
- **Patch windows and pilot ring:** starter targets (Emergency 48–72h, Critical 7d, High 14d, Medium 30d), pilot ring devices/servers and monthly maintenance window
- **Critical systems RPO and RTO register:** link or summary of `Priority-A` and `Priority-B` systems with `owner-ceo`-approved Recovery Point Objective (RPO), Recovery Time Objective (RTO) and SaaS backup decisions

## IT-4 Incident response and security awareness
- **Out-of-band incident channel:** pre-agreed fallback channel (e.g. phone bridge, SMS tree or secondary chat) if primary email, chat or SSO may be compromised, plus an internal-only fallback excluding MSP contacts if an MSP compromise is suspected
- **Cyber-insurance and external incident contacts:** cyber-insurance carrier, 24/7 breach hotline, policy reference and approved incident-response counsel
- **Warning script for a hacked mailbox:** two or three sentences for phoning customers and suppliers, approved in advance by `owner-ceo` and `legal-counsel` (for example: "Please don't pay any invoice or use any new bank details from us until we've confirmed them with you by phone.")
- **Security awareness and phishing simulations:** training tool/cadence (starter: within 14 days of joining and annually) and any simulation window signed off by `head-of-it` and `owner-ceo`

## IT-A Autonomy raises
| Action (SOP step) | Allowed autonomy (default A1) | Max allowed by the SOP | Approver |
|---|---|---|---|
| Log non-security service desk tickets after security/secret screen (IT-SOP-001 step 2) | A1 | A3 |  |
| Send initial ticket acknowledgments (IT-SOP-001 step 5) | A1 | A2 |  |
| Send resolution-confirmation checks and set status to Resolved (IT-SOP-001 step 10) | A1 | A2 |  |
| Record root cause, fix summary and draft runbook notes on confirmed closure (IT-SOP-001 step 11) | A1 | A3 |  |
| Send device handover/return instructions and update assignment status (IT-SOP-003 steps 4–6) | A1 | A2 |  |
| Send patch maintenance notices, reboot reminders and overdue follow-up tickets (IT-SOP-004 steps 5, 7) | A1 | A2 |  |
| Open tickets for failed, skipped or anomalous daily backup jobs (IT-SOP-005 step 4) | A1 | A2 |  |
| Send phishing verdict replies, staff BEC warnings and training reminders (IT-SOP-007 steps 5, 6, 8) | A1 | A2 |  |
| Send quarterly access-review attestation sheets and reminders (IT-SOP-009 step 5) | A1 | A2 |  |

## IT-R Restricted fields (do NOT paste here)
These go in `business-context.restricted.md`, which only the named roles can open. Never put them in the shared file, and never write actual passwords, MFA seeds, private keys or raw recovery codes in either file—record only account identifiers, vault/safe locations and custodians.
- **Break-glass emergency account identifiers and vault/safe custody location** (who may read it: `owner-ceo`, `head-of-it`, `security-lead`)
- **Privileged admin account naming map and MSP admin / delegated-admin roster** (who may read it: `owner-ceo`, `head-of-it`, `security-lead`, `systems-administrator`)
- **Recovery-code, disk-encryption escrow and backup-passphrase vault locations and custodians** (who may read it: `owner-ceo`, `head-of-it`, `security-lead`, `systems-administrator`)
