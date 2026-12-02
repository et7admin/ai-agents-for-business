# Marketing

**Purpose:** earn attention from accounts that fit the ideal customer profile, turn that attention into qualified demand that sales wants to work, and guard the business's brand, claims and sender reputation.

## Scope
**In:** quarterly marketing planning and channel budget allocation, campaign planning and execution, content production and brand/claims review, email marketing and list/consent hygiene, inbound lead scoring and handoff to sales, website and on-page SEO updates, organic social media and community response, and marketing performance reporting.

**Out:** qualifying and closing sales opportunities ([Sales](../sales/)), outbound cold prospecting sequences ([SAL-SOP-002](../sales/sops/SAL-SOP-002-prospecting-and-outreach.md)), setting overall budget envelopes or speaking to press on the company's behalf (`owner-ceo`), approving legal or regulatory statements (`legal-counsel`), customer support ticket resolution (Customer Success), accounting and invoice payment (Finance), and DNS, hosting or security administration (IT).

## Outcomes and headline KPIs
| Outcome | KPI |
|---|---|
| Sales receives enough real buyers to hit target | [MKT-KPI-003 Marketing-sourced pipeline](kpis.md#mkt-kpi-003) |
| Handed-off leads are actually worth a seller's time | [MKT-KPI-002 MQL-to-SAL acceptance rate](kpis.md#mkt-kpi-002) |
| Spend turns into pipeline at a sustainable cost | [MKT-KPI-005 Cost per qualified opportunity](kpis.md#mkt-kpi-005) |
| Leads reach sales while intent is still warm | [MKT-KPI-006 MQL routing and handoff time](kpis.md#mkt-kpi-006) |
| Claims, consent and sender health stay clean | [MKT-KPI-009 Email unsubscribe and complaint rate](kpis.md#mkt-kpi-009), [MKT-KPI-013 Content claim and brand review pass rate](kpis.md#mkt-kpi-013) |

All KPIs: [kpis.md](kpis.md). How the agents, skills and procedures connect: [map.md](map.md).

## Standard lead lifecycle stages

Use these stages as the shared language between marketing and sales. Map the statuses in your marketing automation tool and CRM to them in `business-context.md` (MKT-2). A contact moves forward only when the **exit criteria** are met.

| Stage | Meaning | Exit criteria (all required) | Owner |
|---|---|---|---|
| **1 Anonymous visitor** | Unidentified website visitor, ad viewer or social follower | Submits a form or opts in with source and consent status captured ([MKT-SOP-004](sops/MKT-SOP-004-email-and-list-management.md)) | marketing-operations |
| **2 Known contact** | Identified contact in the database (for example newsletter subscriber or event registrant) | Valid email, company identified, passes exclusions, and engages with a problem-related asset or inquiry | marketing-operations |
| **3 Marketing Engaged (MEL)** | Contact showing learning or early buying engagement, below the handoff threshold | Meets the agreed fit + engagement threshold or submits a direct buying request ([MKT-SOP-005](sops/MKT-SOP-005-lead-management-and-handoff.md)) | demand-generation-manager |
| **4 Marketing Qualified (MQL)** | Ready for sales review: fits the ICP and shows buying intent or raises a hand | Routed to sales and dispositioned under [SAL-SOP-001](../sales/sops/SAL-SOP-001-lead-qualification.md) within the speed-to-lead target | marketing-operations → sales-development-rep |
| **5 Sales Accepted (SAL)** | Validated by sales as Grade A or B under [SAL-SOP-001](../sales/sops/SAL-SOP-001-lead-qualification.md) (often called a Sales Qualified Lead, or SQL) | First meeting booked and Stage 1 Qualified opportunity created ([Sales pipeline](../sales/README.md#standard-pipeline-stages)) | sales-development-rep |
| **Recycled / Nurture** | Returned by sales (Grade C, or a stalled/lost deal where timing was the issue) with a written reason; enrolled in bulk email nurture only when consented under [MKT-SOP-004](sops/MKT-SOP-004-email-and-list-management.md) | Completes the cool-off window and triggers a new buying signal or re-meets the MQL threshold | demand-generation-manager |
| **Disqualified / Suppressed** | Fails an ICP disqualifier (Grade D), is not a buyer (competitor, vendor, job seeker), or opted out / hard-bounced | Never routed to sales; opt-outs and hard bounces remain suppressed across all tools permanently | marketing-operations |

## Procedures

| SOP | Title | Main role | Skill(s) |
|---|---|---|---|
| [MKT-SOP-001](sops/MKT-SOP-001-quarterly-marketing-plan.md) | Quarterly marketing plan and budget | head-of-marketing | `plan-marketing-quarter` |
| [MKT-SOP-002](sops/MKT-SOP-002-campaign-planning-and-launch.md) | Campaign planning and launch | demand-generation-manager | `plan-campaign` |
| [MKT-SOP-003](sops/MKT-SOP-003-content-production-and-brand-review.md) | Content production and brand review | content-marketer | `write-marketing-content`, `review-brand-and-claims` |
| [MKT-SOP-004](sops/MKT-SOP-004-email-and-list-management.md) | Email marketing and list management | marketing-operations | `build-email-campaign` |
| [MKT-SOP-005](sops/MKT-SOP-005-lead-management-and-handoff.md) | Lead management and handoff to sales | marketing-operations | `route-marketing-leads` |
| [MKT-SOP-006](sops/MKT-SOP-006-website-and-seo-updates.md) | Website and SEO updates | content-marketer | `audit-web-page` |
| [MKT-SOP-007](sops/MKT-SOP-007-social-media-and-community.md) | Social media publishing and community response | content-marketer | `draft-social-posts` |
| [MKT-SOP-008](sops/MKT-SOP-008-marketing-performance-reporting.md) | Marketing performance reporting | marketing-operations | `report-marketing-performance` |

End-to-end flow: [workflows.md](workflows.md). Who does what: [roles-and-raci.md](roles-and-raci.md). Tools and connectors: [tools-and-mcp.md](tools-and-mcp.md).

## Interfaces with other departments
| With | Marketing receives | Marketing gives |
|---|---|---|
| Sales | Revenue and pipeline targets ([SAL-SOP-005](../sales/sops/SAL-SOP-005-pipeline-review-and-forecast.md)); MQL disposition and reasons ([SAL-SOP-001](../sales/sops/SAL-SOP-001-lead-qualification.md)); win/loss themes and buyer quotes ([SAL-SOP-008](../sales/sops/SAL-SOP-008-win-loss-review.md)) | Scored MQLs with source and context; nurture programs for consented Grade C leads; case studies, messaging and battlecards |
| Customer Success | Candidates and introductions for customer stories and testimonials; confirmation of customer health before asking for a quote | Escalated customer complaints and support requests spotted on social channels; educational content for customers |
| Finance | Approved budget envelope, actual spend ledger, invoice status and CAC payback guardrails | Quarterly channel budget plan, monthly spend commits and variance explanations |
| Operations | Purchase order approval ([OPS-SOP-001](../operations/sops/OPS-SOP-001-purchase-requests-and-ordering.md)) and agency/supplier onboarding and pre-renewal review ([OPS-SOP-002](../operations/sops/OPS-SOP-002-supplier-onboarding-and-review.md)) | Purchase requests, quotes and scope for agencies, events, print/merchandise and paid marketing tools |
| IT | Security, privacy and AI review of SaaS and enrichment tools ([IT-SOP-008](../it/sops/IT-SOP-008-new-software-and-vendor-review.md)); sending-domain SPF/DKIM/DMARC setup; tracking-pixel clearance; incident containment ([IT-SOP-006](../it/sops/IT-SOP-006-security-incident-response.md)) | New software, integration and pixel requests before signup or data upload; suspected social account takeovers or domain warnings |
| Legal | Review of comparative claims, regulated-topic copy, sweepstakes/promotions, privacy notices and data-protection requests | Substantiation packs for claims, testimonial permission records, and escalated legal or regulatory inquiries |
| Owner / CEO | Positioning direction, budget approval, and official responses to press or crisis situations | Quarterly plan and budget proposal, monthly pipeline and efficiency report, and immediate escalation of press inquiries |

## Agents in this department
[`departments/marketing/`](../../departments/marketing/): the `demand-generation-manager`, `content-marketer` and `marketing-operations` role agents plus 9 skills.
