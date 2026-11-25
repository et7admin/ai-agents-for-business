---
id: IT-SOP-008
title: New software and SaaS vendor review
department: it
version: 0.1.0
status: active
owner: head-of-it
raci:
  responsible: [systems-administrator, security-lead]
  accountable: head-of-it
  consulted: [legal-counsel, finance-manager, procurement-specialist, line-manager]
  informed: [employee, owner-ceo]
trigger: An employee requests a new software tool, SaaS app, AI tool, browser extension or third-party integration; an existing SaaS contract is 60 days from renewal; or shadow IT is discovered.
frequency: per request, 60 days pre-renewal, monthly shadow-IT check
inputs:
  - Software request (business problem, expected users, data types, integration needs, estimated cost)
  - Current SaaS catalog and data-classification tiers (below)
  - Vendor security documentation, privacy policy, subprocessor list, contract and DPA
  - SSO OAuth app grants and software card/expense report from Finance
outputs:
  - Documented security, privacy and duplicate-tool review with risk decision
  - Legal review of contract/DPA and Finance/Procurement commercial approval before purchase
  - Approved tool onboarded into SSO/MFA and recorded in the SaaS catalog with an owner and renewal date
  - Renewal keep/renegotiate/cancel decisions and remediated shadow-IT apps
kpis: [IT-KPI-006, IT-KPI-014]
skills: [review-saas-vendor]
related_sops: [IT-SOP-001, IT-SOP-002, IT-SOP-009, OPS-SOP-001, OPS-SOP-002]
max_autonomy: A1
review_cycle: semiannual
last_reviewed: 2026-11-25
---

# IT-SOP-008 New software and SaaS vendor review

## Purpose
Adopt useful tools without leaking company or customer data into unvetted apps, locking the business into surprise auto-renewals, or paying for three tools that do the same job. Reviews scale with data sensitivity: a public-info design utility finishes quickly, while an app touching customer or employee records gets a thorough security and legal check.

## Scope
**In:** all cloud SaaS applications, desktop/mobile apps outside the standard build, browser extensions, OAuth/API integrations into company workspaces, AI tools (chatbots, meeting recorders, coding/writing assistants), SaaS contract renewals, and shadow-IT discovery.
**Out:** hardware procurement ([IT-SOP-003](IT-SOP-003-device-setup-and-asset-management.md)), per-user seat assignment on already-approved tools ([IT-SOP-002](IT-SOP-002-access-requests-and-jml.md)), and non-software suppliers (Operations / Procurement).

## Trigger
- **New request:** before anyone signs up with a work account, connects an OAuth app, uploads company data to a free trial, or signs an order form.
- **Renewal:** 60 calendar days before a contract's renewal notice deadline (30 days for monthly/flexible plans above a spend threshold set with Finance).
- **Shadow IT:** monthly review of SSO third-party OAuth grants and Finance software card/expense charges.

## Data classification and review depth

Classify the tool by the **most sensitive data** it will read, store or process:

| Data tier | Examples | Required review depth |
|---|---|---|
| **1 Public** | Published marketing copy, public web assets, non-sensitive stock media | **Light:** check SaaS catalog for duplicates; confirm legitimate vendor, MFA option and clean terms |
| **2 Internal** | Internal project tasks, non-sensitive SOPs, internal scheduling with no customer/HR records | **Standard:** MFA/SSO check, encryption in transit & at rest, export/offboarding capability, AI-training opt-out |
| **3 Confidential** | Customer contacts/CRM data, unpublished financials, source code, call recordings, contracts | **Full:** security questionnaire + independent assurance (e.g. SOC 2 Type II or ISO/IEC 27001 report if available), SSO/MFA, audit logs, subprocessor review, DPA review by `legal-counsel` |
| **4 Restricted** | Credentials/secrets, regulated health/payment/ID records, HR personnel/payroll data, data barred from AI in `business-context.md` | **Strict:** full security review + explicit written risk sign-off by `security-lead`, `legal-counsel` and `head-of-it` (and `owner-ceo` where required) |

## Procedure

**New software evaluation and onboarding**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Confirm the business need with `line-manager` and check the SaaS catalog to see whether an approved tool already covers it | systems-administrator | A0 | Duplicate & business-need check |
| 2 | Classify the highest data tier (1–4) and list any read/write OAuth or API permissions the tool requests | security-lead | A1 | Data tier & scope summary |
| 3 | Complete the security, privacy and AI-governance check matching the tier (questionnaire, SSO/MFA, encryption, data location, AI model-training policy, breach notice, data deletion) | security-lead | A1 | Vendor security assessment |
| 4 | Route contract terms and any Data Processing Addendum (DPA) to `legal-counsel`, and commercial pricing/budget to `finance-manager` and `procurement-specialist` | systems-administrator | A1 | Legal & finance review packet |
| 5 | Approve, approve with conditions, or reject the tool based on security, legal and budget inputs (signing and paying are human-only) | head-of-it | A0 | Recorded approval decision (human hard stop) |
| 6 | Configure the tool securely: connect SSO or enforce MFA, disable public-link/AI-training defaults where needed, assign a business owner, and add to the SaaS catalog | systems-administrator | A0 | Securely onboarded app & catalog entry |

**Renewals and shadow-IT discovery**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 7 | 60 days before renewal notice deadline: review active login counts, unused seats, price changes, support/security incidents and vendor posture changes with the business owner and `finance-manager` | systems-administrator | A1 | Renewal recommendation (keep / right-size / cancel) |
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
