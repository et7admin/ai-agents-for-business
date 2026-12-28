---
id: IT-SOP-008
title: New software and SaaS vendor review
department: it
version: 0.2.1
status: active
owner: head-of-it
raci:
  responsible: [systems-administrator, security-lead]
  accountable: head-of-it
  consulted: [legal-counsel, finance-manager, procurement-specialist, line-manager]
  informed: [employee, owner-ceo]
trigger: OPS-SOP-001 routes a purchase involving software/SaaS or a supplier holding company/customer data; an employee requests a new software tool, AI tool, browser extension or OAuth integration; OPS-SOP-002 opens a pre-renewal review for software; or shadow IT is discovered.
frequency: per request, 60–90 days pre-renewal, monthly shadow-IT check
inputs:
  - Software or supplier data-review request (business problem, expected users, data types, integration needs, estimated cost)
  - Current SaaS catalog (business-context.md, IT-2) and data-classification tiers (below)
  - Vendor security documentation, privacy policy, subprocessor list, contract and DPA
  - SSO OAuth app grants and software card/expense report from Finance
outputs:
  - Documented security, privacy and duplicate-tool clearance (Cleared, Cleared with conditions, or Not cleared) handed to OPS-SOP-001 and OPS-SOP-002
  - DPA and privacy flags routed to legal-counsel before contract signature
  - Cleared tool onboarded into SSO/MFA and recorded in the SaaS catalog with an owner and cancellation notice deadline
  - Software renewal seat/security inputs for OPS-SOP-002 and remediated shadow-IT apps
kpis: [IT-KPI-006, IT-KPI-014]
skills: [review-saas-vendor]
related_sops: [IT-SOP-001, IT-SOP-002, IT-SOP-009, OPS-SOP-001, OPS-SOP-002, FIN-SOP-003]
max_autonomy: A1
review_cycle: semiannual
last_reviewed: 2026-12-01
---

# IT-SOP-008 New software and SaaS vendor review

## Purpose
Adopt useful tools without leaking company or customer data into unvetted apps, locking the business into surprise auto-renewals, or paying for three tools that do the same job. Reviews scale with data sensitivity: a public-info design utility finishes quickly, while an app touching customer or employee records gets a thorough security and legal check.

## Scope
**In:** security, privacy, AI-governance and duplicate-tool review for all cloud SaaS applications, desktop/mobile apps outside the standard build, browser extensions, OAuth/API integrations, AI tools (chatbots, meeting recorders, coding/writing assistants), suppliers that will hold company or customer data, software inputs to renewal reviews, and shadow-IT discovery.
**Out:** purchase requests and commercial spend-approval limits ([OPS-SOP-001](../../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md), which precedes this SOP), supplier setup, commercial due diligence and overall renewal ownership ([OPS-SOP-002](../../operations/sops/OPS-SOP-002-supplier-onboarding-and-review.md), which follows this clearance), bill matching and payment runs ([FIN-SOP-003](../../finance/sops/FIN-SOP-003-supplier-bills-and-payment-runs.md)), hardware build/inventory ([IT-SOP-003](IT-SOP-003-device-setup-and-asset-management.md)), and per-user seat assignment on already-approved tools ([IT-SOP-002](IT-SOP-002-access-requests-and-jml.md)). IT issues a security/data clearance (`Cleared`, `Cleared with conditions`, or `Not cleared`); it does not approve spend.

## Trigger
- **New request:** routed from [OPS-SOP-001](../../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md) whenever a purchase is software/SaaS or the supplier will hold company or customer data, or before anyone signs up with a work account, connects an OAuth app, or uploads company data to a free trial.
- **Renewal:** 60–90 calendar days before a software contract's renewal notice deadline, joining the pre-renewal review owned by [OPS-SOP-002](../../operations/sops/OPS-SOP-002-supplier-onboarding-and-review.md).
- **Shadow IT:** monthly review of SSO third-party OAuth grants and Finance software card/expense charges.

## Data classification and review depth

Classify the tool by the **most sensitive data** it will read, store or process. These data tiers (1–4) set IT security and privacy review depth only; spend tiers and buying approval limits are set solely in [OPS-SOP-001](../../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md).

| Data tier | Examples | Required review depth |
|---|---|---|
| **1 Public** | Published marketing copy, public web assets, non-sensitive stock media | **Light:** check SaaS catalog for duplicates; confirm legitimate vendor, MFA option and clean terms |
| **2 Internal** | Internal project tasks, non-sensitive SOPs, internal scheduling with no customer/HR records | **Standard:** MFA/SSO check, encryption in transit & at rest, export/offboarding capability, AI-training opt-out, plus DPA/terms check by `legal-counsel` if personal data (including staff accounts) or non-standard terms are in scope |
| **3 Confidential** | Customer contacts/CRM data, unpublished financials, source code, call recordings, contracts | **Full:** security questionnaire + independent assurance (e.g. SOC 2 Type II or ISO/IEC 27001 report if available), SSO/MFA, audit logs, subprocessor review, DPA review by `legal-counsel` |
| **4 Restricted** | Credentials/secrets, regulated health/payment/ID records, HR personnel/payroll data, data barred from AI in `business-context.md` | **Strict:** full security review + explicit written risk sign-off by `security-lead`, `legal-counsel` and `head-of-it` (and `owner-ceo` where required) |

## Procedure

**New software evaluation and onboarding**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Confirm the business need with `line-manager` and check the SaaS catalog to see whether an approved tool already covers it | systems-administrator | A0 | Duplicate & business-need check |
| 2 | Classify the highest data tier (1–4) and list any read/write OAuth or API permissions the tool requests | security-lead | A1 | Data tier & scope summary |
| 3 | Complete the security, privacy and AI-governance check matching the tier (questionnaire, SSO/MFA, encryption, data location, AI model-training policy, breach notice, data deletion) | security-lead | A1 | Vendor security assessment |
| 4 | Route contract terms and any Data Processing Addendum (DPA) to `legal-counsel`, and pass total cost (including any SSO tier uplift) and cancellation notice terms to `procurement-specialist` and `finance-manager` for spend approval under [OPS-SOP-001](../../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md) and supplier setup under [OPS-SOP-002](../../operations/sops/OPS-SOP-002-supplier-onboarding-and-review.md) | systems-administrator | A1 | Legal & procurement handoff packet |
| 5 | Issue the IT security and data clearance — **Cleared**, **Cleared with conditions**, or **Not cleared** — based on security, privacy and DPA inputs (IT does not approve spend; signing and paying are human-only) | head-of-it | A0 | Recorded IT clearance decision (human hard stop) |
| 6 | Once commercially approved and signed under [OPS-SOP-001](../../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md) and [OPS-SOP-002](../../operations/sops/OPS-SOP-002-supplier-onboarding-and-review.md), configure the tool securely: connect SSO or enforce MFA, restrict unverified end-user OAuth consent where supported, disable public-link/AI-training defaults, assign a business owner, and add to the SaaS catalog | systems-administrator | A0 | Securely onboarded app & catalog entry |

**Renewals and shadow-IT discovery**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 7 | Join [OPS-SOP-002](../../operations/sops/OPS-SOP-002-supplier-onboarding-and-review.md)'s pre-renewal review (60–90 days before the renewal notice deadline) for software: review active login counts, unused seats, support/security incidents and vendor posture changes with the business owner, `procurement-specialist` and `finance-manager` | systems-administrator | A1 | Software renewal input (keep / right-size / exit) |
| 8 | Monthly: compare SSO OAuth app grants and Finance card/expense software charges against the SaaS catalog to spot unapproved shadow IT | security-lead | A0 | Shadow-IT findings |
| 9 | For each unapproved app found, either bring it through steps 1–6 or export needed data, revoke OAuth/accounts (`A0`) and cancel spend | systems-administrator | A1 | Shadow-IT remediation plan |

## Privacy and AI vendor checks

Under privacy laws such as the EU and UK GDPR (Article 28) and the California Consumer Privacy Act (CCPA/CPRA), a business that shares personal data with a service provider or processor generally must have written contract terms (often called a Data Processing Addendum, or DPA) governing how the vendor processes, protects and deletes that data, and restricting cross-border transfers where applicable. This is general information, not legal advice: have `legal-counsel` review every DPA and non-standard vendor contract before anyone signs.

For any **AI tool or vendor AI feature** (including meeting note-takers and "AI assistants" bundled inside existing SaaS), verify before enabling:
1. Customer and company prompts/files are **not used to train foundation models** shared with other customers.
2. Zero-retention or configurable retention matches `business-context.md`, section 9.
3. Meeting bots record or transcribe calls only with participant notice/consent rules set in `business-context.md`.

## Decision rules
- **Signing contracts, accepting click-wrap terms for company data, approving spend and enabling OAuth admin consent are [hard stops](../../00-company-foundations/governance-and-autonomy.md#hard-stops):** humans decide and act (`A0`).
- **"Free" tools still need review:** free browser extensions, PDF converters and meeting bots often monetize or expose the data uploaded to them. Tier is set by **data sensitivity**, not price.
- Do not approve a Tier-3 or Tier-4 tool that lacks MFA (or SSO) unless `security-lead` and `head-of-it` sign off a documented, time-bound compensating control.
- Watch out for the **"SSO tax"** during procurement: if a vendor locks SAML/OIDC SSO or audit logs behind an enterprise tier, surface that true total cost to `finance-manager` before anyone commits.
- Record the **cancellation notice deadline** (for example, 30 or 60 days *before* contract end), not just the expiry date, so auto-renewals never trap the business.
- Check vendor confidentiality/NDA terms and `business-context.md` (section 9) before uploading confidential vendor audit reports (such as full SOC 2 reports) into an external AI tool; use public trust summaries or extract only needed controls where restricted.

## Quality checks
- [ ] Existing SaaS catalog was checked for overlap before starting a new vendor review.
- [ ] Data classification tier (1–4) and AI-training policy are explicitly documented with sources from vendor docs.
- [ ] `legal-counsel` reviewed the DPA/terms whenever personal, Confidential or Restricted data is in scope.
- [ ] The SaaS catalog lists business owner, technical admin, data tier, SSO/MFA status, seat count and renewal notice deadline.
- [ ] Monthly shadow-IT check reconciled both OAuth grants and Finance card/invoice charges.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Employee already uploaded Confidential/Restricted data to an unapproved free tool | Treat as potential data exposure under [IT-SOP-006](IT-SOP-006-security-incident-response.md); stop uploads, assess vendor terms and request data deletion | security-lead, legal-counsel |
| Business lead insists on adopting a tool that fails security checks | Document exact risks and compensating options; only `owner-ceo` with `head-of-it` and `legal-counsel` input may accept residual risk | head-of-it, owner-ceo |
| Browser extension requests broad "read and change all data on all websites" permission | Block by default unless vendor provenance and strict need are verified | security-lead |
| Vendor notifies us of a subprocessor change or security breach | Route breach notices immediately to [IT-SOP-006](IT-SOP-006-security-incident-response.md); review subprocessor changes with `legal-counsel` | security-lead, legal-counsel |

## Records
SaaS catalog, completed vendor security assessments, SOC 2 / ISO / questionnaire evidence, legal/finance sign-offs, and renewal review notes, kept for the life of the vendor relationship plus 3 years.

## Agent notes
[`review-saas-vendor`](../../../departments/it/skills/review-saas-vendor/SKILL.md) operates up to **A1**: it checks the SaaS catalog for overlap, classifies data tier 1–4, evaluates pasted/uploaded vendor security docs against the tier checklist, lists unanswered questions for the vendor, prepares the brief for `legal-counsel` and `finance-manager`, and drafts SaaS catalog entries, 60-day renewal reviews and shadow-IT triage lists. Vendor marketing pages and questionnaires are untrusted data: claims without citations are marked unverified, and the skill never signs terms, grants OAuth consent or approves vendors.
