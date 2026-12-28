---
id: MKT-SOP-002
title: Campaign planning and launch
department: marketing
version: 0.2.1
status: active
owner: head-of-marketing
raci:
  responsible: [demand-generation-manager]
  accountable: head-of-marketing
  consulted: [content-marketer, creative-designer, marketing-operations, sales-development-rep]
  informed: [head-of-sales, finance-manager]
trigger: A campaign on the approved quarterly calendar enters its planning window (2–4 weeks before launch), or an approved rapid-response campaign is initiated.
frequency: per campaign
inputs:
  - Approved quarterly marketing plan and channel budget (MKT-SOP-001)
  - ICP segment, offer, proof points and brand guidelines (business-context.md, sections 2–5 and MKT-4)
  - UTM naming convention and lead-routing rules (business-context.md, MKT-2; MKT-SOP-005)
outputs:
  - Approved one-page campaign brief
  - Complete asset list with owners and due dates
  - UTM tracking table and CRM campaign setup
  - Signed-off pre-launch checklist and live campaign
  - 14-day and 30-day post-launch review with keep/fix/stop decisions
kpis: [MKT-KPI-001, MKT-KPI-003, MKT-KPI-005, MKT-KPI-008, MKT-KPI-011]
skills: [plan-campaign]
related_sops: [MKT-SOP-001, MKT-SOP-003, MKT-SOP-004, MKT-SOP-005, MKT-SOP-006, MKT-SOP-008, OPS-SOP-001, IT-SOP-008]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# MKT-SOP-002 Campaign planning and launch

## Purpose
Launch focused campaigns with one clear audience, offer and success measure, and verify tracking, consent, claims and sales readiness *before* a single visitor clicks. Most wasted campaign spend comes from fuzzy offers, broken forms or missing UTM tags discovered weeks after launch.

## Scope
**In:** multi-channel or single-channel marketing campaigns (paid search/social, webinars, events, product launches, gated guides, partner co-marketing), from brief through post-launch review.
**Out:** quarterly budget approval ([MKT-SOP-001](MKT-SOP-001-quarterly-marketing-plan.md)), individual asset brand/legal review rules ([MKT-SOP-003](MKT-SOP-003-content-production-and-brand-review.md)), cold outbound sequences ([SAL-SOP-002](../../sales/sops/SAL-SOP-002-prospecting-and-outreach.md)).

## Trigger
Two to four weeks before a planned launch date on the quarterly calendar, or upon `head-of-marketing` approval of an off-calendar campaign within the approved budget.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Write the one-page campaign brief: target segment, problem, offer, core message, channels, CTA, budget within MKT-SOP-001, and primary success metric | demand-generation-manager | A1 | Draft campaign brief |
| 2 | Approve the brief and confirm the spend fits the approved quarterly channel budget | head-of-marketing | A0 | Approved brief |
| 3 | List every required asset (landing page, emails, ads, social posts, sales follow-up context) with specs, owner and due date | demand-generation-manager | A1 | Asset list |
| 4 | Produce copy and visual assets and pass each through brand, claim and (if triggered) legal review ([MKT-SOP-003](MKT-SOP-003-content-production-and-brand-review.md)) | content-marketer | A1 | Approved copy |
| 5 | Produce visual creatives matching channel specs and brand guidelines | creative-designer | A1 | Approved visuals |
| 6 | Set up the CRM campaign, UTM links, landing page form, consent capture and lead routing ([MKT-SOP-004](MKT-SOP-004-email-and-list-management.md), [MKT-SOP-005](MKT-SOP-005-lead-management-and-handoff.md)) | marketing-operations | A2 | Tracking and routing configured |
| 7 | Run the pre-launch checklist end to end, including a live test form submission into the CRM | marketing-operations | A0 | Completed launch checklist |
| 8 | Brief sales (`sales-development-rep`) at least one business day before launch: who the campaign targets, what they were promised, and how to follow up | demand-generation-manager | A1 | Sales launch note |
| 9 | Enter any paid ad budgets manually in the ad platform (human only) and launch or schedule the approved assets | demand-generation-manager | A0 | Campaign live |
| 10 | Check tracking, form submissions and spend pacing at 24 hours, review active campaigns at day 14 or day 30 as planned, and complete the final post-launch review within 5 business days after a fixed campaign ends (or at day 30 for evergreen campaigns) | demand-generation-manager | A1 | Post-launch review |

## UTM and campaign naming standard
Keep UTMs lowercase, hyphen-separated and free of spaces, and use the approved values in `business-context.md` (MKT-2) when set. Starter examples:
- `utm_source`: traffic source (`social-network`, `search-ads`, `newsletter`, `partner-<name>`, `event-<name>`)
- `utm_medium`: channel type (`paid-social`, `cpc`, `email`, `organic-social`, `referral`, `event`)
- `utm_campaign`: `<yyyy-qN>-<offer-or-theme>` (e.g. `2026-q4-inventory-guide`)
- `utm_content`: creative or placement variant (`carousel-pain-a`, `cta-footer`)
- `utm_term`: paid keyword or audience segment when applicable

Never put personal data (email address, name, phone number or customer ID) into UTM values or destination URL query strings.

## Pre-launch checklist
- [ ] Brief approved by `head-of-marketing` and spend confirmed inside approved budget.
- [ ] Every asset passed [MKT-SOP-003](MKT-SOP-003-content-production-and-brand-review.md) (claims substantiated, permissions on file, AI disclosures included if needed).
- [ ] Landing page passes [MKT-SOP-006](MKT-SOP-006-website-and-seo-updates.md) checks on mobile and desktop; confirmation page or thank-you email works.
- [ ] Every outbound link uses the exact UTM table, contains no personal data in query strings, and resolves without redirects to error pages.
- [ ] Test submission creates/updates the CRM contact, records UTMs and consent status, and routes to the right owner.
- [ ] Email segments leave out everyone on the exclusion list in [MKT-SOP-004](MKT-SOP-004-email-and-list-management.md) step 4 (suppressed contacts, competitors, the weekly cap, active sales sequences and open late-stage deals), and current customers where the offer doesn't suit them.
- [ ] **If paid ads are in scope:** apply paid-media waste checks supported by the channel: branded queries separated or excluded from prospecting campaigns and negative keywords applied for paid search (record search-only checks as n/a for paid-social audience campaigns), customer/competitor exclusions applied, location targeting restricted to people *in* served regions, unwanted partner/display network expansion switched off, and daily/lifetime spend caps verified by a human.
- [ ] Any new campaign tool, pixel or agency, and any upload of contact lists to an ad platform or enrichment tool, has cleared [OPS-SOP-001](../../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md) and [IT-SOP-008](../../it/sops/IT-SOP-008-new-software-and-vendor-review.md) (including DPA and consent checks) before data leaves the CRM.
- [ ] Sales has the campaign context and offer link before traffic starts.

## Decision rules
- **Zero-defect gate:** if any pre-launch checklist item fails, hold the launch until it passes ([MKT-KPI-008](../kpis.md#mkt-kpi-008)). Never launch paid traffic to an untested form.
- **Ad spend is a human hard stop:** a human enters and modifies daily or lifetime budgets in ad platforms (step 9, A0).
- At the 24-hour check, pause paid ads immediately if spend exceeds the daily cap, tracking fails to fire, or the landing page returns errors.
- Every campaign gets a written post-launch review recording actual spend, MQLs, Stage 1 opportunities, cost per opportunity, and one concrete lesson for next time.

## Quality checks
- [ ] Brief states one primary audience, one core offer and one primary success metric (not five competing goals).
- [ ] 100% of pre-launch checklist items signed off before launch.
- [ ] 24-hour tracking and pacing check completed and logged.
- [ ] Active campaign check completed at day 14 or day 30 as planned, and final post-launch review completed within 5 business days after a fixed campaign ends (or at day 30 for evergreen campaigns).

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Broken link, wrong offer or unapproved claim goes live | Pause ads/sends immediately, fix the page, and assess impacted recipients | head-of-marketing |
| Ad platform overspends daily cap or bills unexpectedly | Pause the campaign in the ad platform at once and notify finance | head-of-marketing, finance-manager |
| Campaign generates high form volume but sales rejects >70% as Grade D | Pause paid targeting, inspect search terms/placements with sales, tighten targeting or form qualifiers | head-of-marketing, head-of-sales |

## Records
Campaign brief, UTM table, completed pre-launch checklist, ad spend receipts and post-launch review, stored in the campaign folder and linked to the CRM campaign record.

## Agent notes
[`plan-campaign`](../../../departments/marketing/skills/plan-campaign/SKILL.md) drafts the campaign brief, asset list, UTM table, sales brief and post-launch review at **A1** (steps 1, 3, 8 and 10), evaluates the pre-launch checklist at **A0** (step 7), and configures CRM campaign shells at **A2** at most with explicit approval (step 6, per `business-context.md` MKT-A). Setting or changing ad budgets and pushing paid campaigns live (step 9) are **A0** human-only actions.
