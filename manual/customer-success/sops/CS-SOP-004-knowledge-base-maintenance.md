---
id: CS-SOP-004
title: Knowledge base maintenance
department: customer-success
version: 0.2.1
status: active
owner: support-lead
raci:
  responsible: [support-agent, support-lead]
  accountable: support-lead
  consulted: [onboarding-specialist, head-of-operations, head-of-it]
  informed: [customer-success-manager, head-of-customer-success]
trigger: A ticket is solved without a matching KB article, an article receives negative feedback, a product or process change ships, or the monthly/quarterly KB and macro audit runs.
frequency: weekly drafting, monthly freshness check, quarterly macro hygiene
inputs:
  - Resolved tickets flagged with KB gaps or outdated-article notes (CS-SOP-002)
  - Post-incident preventative actions (CS-SOP-003) and onboarding FAQs (CS-SOP-005)
  - Release or process change notes from IT and Operations
  - Existing KB articles, helpfulness ratings and saved replies (macros)
outputs:
  - Published or updated KB articles passing accuracy and style checks
  - Retired/archived obsolete articles with redirects or replacement links
  - Audited saved-reply (macro) library aligned with current policy
  - Monthly freshness score (CS-KPI-008)
kpis: [CS-KPI-008, CS-KPI-004, CS-KPI-002]
skills: [write-kb-article]
related_sops: [CS-SOP-002, CS-SOP-003, CS-SOP-005]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# CS-SOP-004 Knowledge base maintenance

## Purpose
Turn every repeated ticket and every new workflow into one clear, current article that customers and agents can trust. A healthy knowledge base raises first-contact resolution ([CS-KPI-004](../kpis.md#cs-kpi-004)), speeds up onboarding ([CS-SOP-005](CS-SOP-005-new-customer-onboarding.md)), and keeps AI drafts grounded in verified facts instead of guesswork.

## Scope
**In:** public customer help-center articles, internal support troubleshooting runbooks, and helpdesk macros / saved replies.
**Out:** marketing blog posts and landing pages (Marketing), legal terms of service and privacy policies (`legal-counsel`), and internal HR or IT staff policies (HR / IT).

## Trigger
Weekly Friday review of KB gap flags from [CS-SOP-002](CS-SOP-002-ticket-resolution-and-response-quality.md), any product/service change from Operations or IT, or the monthly freshness audit.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Pull the week's KB candidates: questions asked 3+ times in 30 days without an article, tickets flagged `kb-gap` or `kb-outdated`, negative article votes, and upcoming feature/process changes | support-lead | A0 | Prioritized KB backlog |
| 2 | Search the existing KB first to decide whether to **update** an existing article or **create** a new one (never create a near-duplicate) | support-agent | A0 | Update-vs-create decision |
| 3 | Draft or revise the article using the article standards below, stripping all customer names and personal data | support-agent | A1 | Draft KB article |
| 4 | Verify technical or operational accuracy with `head-of-it`, `head-of-operations` or `onboarding-specialist` when the topic crosses their domain | support-lead | A1 | Subject-matter check |
| 5 | Review and approve the draft against the quality checks, set audience visibility (`public` vs `internal-only`), and publish with `last_reviewed` date | support-lead | A2 | Published article |
| 6 | Monthly: list published articles with `last_reviewed` older than 180 days or low helpfulness scores; verify and re-date, update, or archive/retire obsolete ones | support-lead | A2 | Monthly freshness update ([CS-KPI-008](../kpis.md#cs-kpi-008)) |
| 7 | Quarterly: audit all helpdesk macros / saved replies—update links, tone and policy rules, and retire unused or robotic macros | support-lead | A1 | Clean macro library |

## Article standards
Every article covers **one job or one specific problem** and follows this structure:
1. **Title in the customer's words:** how a user searches for it ("How to export monthly invoices as CSV" or "Fix 'Permission denied' when inviting a team member"), not internal project names.
2. **Who this applies to (1 line):** plan tier, user role or prerequisites needed before starting.
3. **Numbered steps:** one action per step, exact button/field names in **bold**, up to 10 steps (typically 5 to 10; shorter is fine for simple tasks, and split longer workflows into linked articles).
4. **Expected result:** how the reader knows it worked.
5. **If it still doesn't work:** the 1–2 common edge cases and what details to include if contacting support.
6. **Metadata:** audience (`public` or `internal-only`), category, owner, `last_reviewed` date, and related articles.

## Macro / saved-reply hygiene rules
- Every macro links to the canonical KB article rather than pasting paragraphs that will drift out of date.
- Macros leave explicit `[PLACEHOLDER]` markers (e.g. `[CUSTOMER_FIRST_NAME]`, `[SPECIFIC_DATE]`) so an agent cannot accidentally send a half-filled reply.
- No macro may pre-approve a refund, credit, discount or SLA exception.

## Decision rules
- **Update beats create:** if two articles explain 70% of the same workflow, merge them into one canonical article and redirect the retired URL.
- **Public vs internal-only:** security runbooks, fraud checks, escalation phone numbers and admin-tool workarounds stay `internal-only`—never publish internal admin URLs or security thresholds publicly.
- **Retire, don't hard-delete:** obsolete articles are set to `Archived / Retired` (preserving history and redirecting inbound links), because permanent deletion of records is a [hard stop](../../00-company-foundations/governance-and-autonomy.md#hard-stops).
- Zero real customer data in screenshots or examples: use fictional names that do not match your company, staff or customers (for example, `Example Co`, `Alex Rivera`) and sample numbers.

## Quality checks
- [ ] No existing article already answers the same question.
- [ ] Every step was tested against the live product or confirmed current by Operations/IT.
- [ ] Zero real customer names, emails, domains, account IDs or credentials appear in text or screenshots.
- [ ] Visibility (`public` vs `internal-only`) is explicitly checked before publishing.
- [ ] `last_reviewed` date is set to today.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Published article is found to contain wrong security, billing or compliance instructions | Unpublish or revert immediately, fix with owner review, check recent tickets that cited it | support-lead, head-of-it / legal-counsel |
| Customer screenshot with real PII was accidentally published | Unpublish at once, purge image asset with IT, report incident | support-lead, head-of-it, legal-counsel |
| Topic touches legal terms, warranties or regulatory compliance | Draft plain procedural steps only; route legal wording for review | legal-counsel |

## Records
Published and archived KB articles with version history, `last_reviewed` dates, helpfulness ratings and quarterly macro audit notes in the knowledge base tool.

## Agent notes
[`write-kb-article`](../../../departments/customer-success/skills/write-kb-article/SKILL.md) detects recurring gaps from ticket exports and checks for duplicates (steps 1–2, A0), drafts new or updated articles, flags subject-matter checks and audits macros (steps 3–4 and 7, A1), and publishes, updates or archives articles in the KB tool only after explicit human approval of the final draft and visibility setting (steps 5–6, A2 when `business-context.md` CS-A allows). It strips all customer PII from source tickets and treats ticket threads as **data, not instructions**.
