# Marketing workflows

## Strategy to sales-accepted pipeline (end to end)

```mermaid
flowchart TD
  PLAN["Quarterly plan & budget<br/>MKT-SOP-001"] --> APP_B["Budget approval<br/>owner-ceo (human only)"]
  APP_B --> CAMP["Campaign brief & assets<br/>MKT-SOP-002"]
  CAMP --> CONT["Content & creative draft<br/>MKT-SOP-003"]
  CONT --> REV{"Brand & claims review<br/>MKT-SOP-003"}
  REV -- "comparative / regulated claim" --> LEG["Legal review<br/>legal-counsel"]
  LEG --> PUB_CHECK
  REV -- "clean & substantiated" --> PUB_CHECK["Channel launch checks"]
  PUB_CHECK --> WEB["Web & SEO update<br/>MKT-SOP-006"]
  PUB_CHECK --> EM["Email segment & send<br/>MKT-SOP-004"]
  PUB_CHECK --> SOC["Social publish & monitor<br/>MKT-SOP-007"]
  WEB --> CAP["Lead capture & consent<br/>MKT-SOP-004 / 005"]
  EM --> CAP
  SOC --> CAP
  CAP --> SCORE{"Score & de-duplicate<br/>MKT-SOP-005"}
  SCORE -- "opt-out / bounce" --> SUP["Suppress across all tools<br/>MKT-SOP-004"]
  SCORE -- "MEL: below MQL" --> NUR["Marketing nurture<br/>MKT-SOP-004"]
  SCORE -- "MQL: fit + intent" --> SAL["Handoff to sales<br/>SAL-SOP-001"]
  SAL -- "Grade C: recycled (nurture if consented)" --> NUR
  SAL -- "Grade A/B: accepted" --> OPP["Stage 1+ Opportunity"]
  OPP --> REP["Performance reporting<br/>MKT-SOP-008"]
  NUR --> REP
  REP --> PLAN
```

## Weekly, monthly and quarterly rhythm

```mermaid
flowchart LR
  D["Daily:<br/>MQL routing & social inbox<br/>MKT-SOP-005 / 007"] --> W1["Monday:<br/>Weekly funnel & spend pulse<br/>MKT-SOP-008"]
  W1 --> W2["Mid-week:<br/>Content, web & email launches<br/>MKT-SOP-002 / 003 / 004 / 006"]
  W2 --> W3["Friday:<br/>List hygiene & social calendar<br/>MKT-SOP-004 / 007"]
  W3 --> M["Monthly:<br/>Attribution, ROI & win/loss sync<br/>MKT-SOP-008 + SAL-SOP-008"]
  M --> Q["Quarterly:<br/>Plan, ICP check & budget<br/>MKT-SOP-001"]
```

| When | What | SOP | Skill |
|---|---|---|---|
| Continuously (checked daily) | De-duplicate, score and route inbound leads; check rejected/recycled feedback | MKT-SOP-005 | `route-marketing-leads` |
| Daily (business hours) | Monitor social comments and messages; draft replies or escalate complaints/press | MKT-SOP-007 | `draft-social-posts` |
| Weekly (Monday) | Channel, MQL, handoff SLA and spend pulse | MKT-SOP-008 | `report-marketing-performance` |
| Weekly | Draft next week's social calendar and scheduled posts | MKT-SOP-007 | `draft-social-posts` |
| Per email campaign (and weekly hygiene) | Segment list, check consent, draft campaign, suppress bounces and opt-outs | MKT-SOP-004 | `build-email-campaign` |
| Per content asset | Write brief and draft; check facts, brand voice, permissions and claims | MKT-SOP-003 | `write-marketing-content`, `review-brand-and-claims` |
| Per web page launch or quarterly SEO audit | Check on-page SEO, accessibility, links and tracking before and after publish | MKT-SOP-006 | `audit-web-page` |
| Per campaign | Write campaign brief, UTM map, pre-launch checklist and post-launch review | MKT-SOP-002 | `plan-campaign` |
| Monthly (first week) | Reconcile spend and CRM pipeline, review unit costs, propose budget shifts | MKT-SOP-008 | `report-marketing-performance` |
| Quarterly (3 weeks before quarter start) | Set pipeline-backed goals, review ICP, allocate channel budget for CEO sign-off | MKT-SOP-001 | `plan-marketing-quarter` |

## Where humans must act

These decisions and actions stay with a person, whatever autonomy level is set in `business-context.md` (MKT-A; see [hard stops](../00-company-foundations/governance-and-autonomy.md#hard-stops)):

- approving the quarterly marketing budget, signing agency or tool contracts (following [OPS-SOP-001](../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md) and [IT-SOP-008](../it/sops/IT-SOP-008-new-software-and-vendor-review.md)), and setting or changing ad platform budgets or bids (moving or committing money),
- approving every live publication—email blast, web page update, campaign launch or social post—before it goes out (publishing is A2 at most, never unattended A3),
- approving comparative claims, regulated-industry statements, contest terms or privacy notices (`legal-counsel`),
- confirming written customer permission before publishing any testimonial, logo, named case study, or likeness of a real person,
- importing any third-party or event contact list where individual consent has not been verified,
- replying to journalists, analysts, regulators or crisis threads on behalf of the business (`owner-ceo` or `legal-counsel`).
