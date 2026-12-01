# Marketing roles and RACI

Role IDs come from the [roles directory](../00-company-foundations/roles-directory.md).

## Roles

| Role | Owns | Typical weekly time on | Agent |
|---|---|---|---|
| **head-of-marketing** | Positioning, brand standards, marketing plan, budget allocation, pipeline contribution | Strategy, campaign and content sign-off, sales alignment, reporting | — (use `demand-generation-manager`) |
| **demand-generation-manager** | Campaigns, channel mix, paid media proposals, lead targets and nurture programs | Campaign briefs, launches, email programs, funnel conversion | [`demand-generation-manager`](../../departments/marketing/agents/demand-generation-manager.md) |
| **content-marketer** | Copy across web, blog, guides, case studies, email and organic social; voice and SEO | Writing, editing, page updates, social calendar, community monitoring | [`content-marketer`](../../departments/marketing/agents/content-marketer.md) |
| **marketing-operations** | Marketing automation, lists, consent records, UTMs, lead scoring, routing and reporting | List hygiene, MQL routing checks, tracking audits, weekly/monthly reports | [`marketing-operations`](../../departments/marketing/agents/marketing-operations.md) |
| **creative-designer** | Visual identity, ad creative, illustrations, layout and brand asset templates | Campaign visuals, web graphics, social assets, brand checks | — |

## RACI by procedure

**R** responsible (does the work) · **A** accountable (one per SOP; signs off) · **C** consulted (gives input before) · **I** informed (told after).

| SOP | head-of-marketing | demand-generation-manager | content-marketer | marketing-operations | creative-designer | head-of-sales | sales-development-rep | sales-operations | customer-success-manager | support-lead | finance-manager | head-of-it | security-lead | legal-counsel | owner-ceo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [001 Quarterly marketing plan](sops/MKT-SOP-001-quarterly-marketing-plan.md) | **R** | **R** | I | C | I | C |  |  |  |  | C |  |  |  | **A** |
| [002 Campaign planning & launch](sops/MKT-SOP-002-campaign-planning-and-launch.md) | **A** | **R** | C | C | C | I | C |  |  |  | I |  |  |  |  |
| [003 Content & brand review](sops/MKT-SOP-003-content-production-and-brand-review.md) | **A** | C | **R** |  | C | I | I |  | C |  |  |  |  | C |  |
| [004 Email & list management](sops/MKT-SOP-004-email-and-list-management.md) | **A** | **R** | C | **R** |  |  | I |  |  |  |  |  |  | C |  |
| [005 Lead management & handoff](sops/MKT-SOP-005-lead-management-and-handoff.md) | **A** | C |  | **R** |  | C | C | I |  |  |  |  |  |  |  |
| [006 Website & SEO updates](sops/MKT-SOP-006-website-and-seo-updates.md) | **A** | C | **R** | **R** | C |  | I |  |  |  |  | C |  | C |  |
| [007 Social media & community](sops/MKT-SOP-007-social-media-and-community.md) | **A** | I | **R** |  | C |  | I |  | C | C |  | C | C | C | C |
| [008 Performance reporting](sops/MKT-SOP-008-marketing-performance-reporting.md) | **A** | C | C | **R** |  | C |  |  |  |  | C |  |  |  | I |

Consulted roles outside marketing are pulled in when triggered: `legal-counsel` for comparative claims, regulated topics, list-import questions or legal threats; `customer-success-manager` and `support-lead` for customer case-study permissions and social support complaints; `head-of-it` and `security-lead` for website script/pixel clearance and suspected social account takeovers or security claims; `owner-ceo` for press inquiries and crisis response on SOP 007.

## How roles collapse in a small business

One marketer—or a founder wearing the marketing hat a few hours a week—can run this manual. The RACI shows which hat is on at each step.

| Team size | Who holds what | Where agents help most |
|---|---|---|
| **Solo / founder-led (1–3)** | The owner is `owner-ceo` and `head-of-marketing`, and either acts as generalist marketer or directs a freelancer. | `write-marketing-content`, `draft-social-posts` and `build-email-campaign` draft assets at A1; `review-brand-and-claims` catches risky claims before publishing |
| **Small team (4–15)** | One generalist marketer (or part-time marketing lead) covers `head-of-marketing`, `demand-generation-manager`, `content-marketer` and `marketing-operations`; a freelance designer covers `creative-designer`. | `plan-campaign`, `audit-web-page`, `route-marketing-leads` and `report-marketing-performance` keep operations disciplined without a dedicated ops hire |
| **Growing team (15–50)** | A `head-of-marketing` plus a `content-marketer` and `demand-generation-manager`; `marketing-operations` is shared with `sales-operations` (RevOps). | End-to-end campaign and content workflows, with A2/A3 enabled for opt-out suppression and CRM lead-routing logs once trusted |
| **Larger (50+)** | Dedicated specialists in each role, often supported by paid-media or design agencies. | Consistent briefs, claim substantiation, UTM hygiene and attribution discipline across internal staff and external agencies |

## Separation of duties

- The person who **writes** a piece of content should not be the sole person who **signs off on factual and comparative claims** when a second pair of eyes exists; in a solo business, use `review-brand-and-claims` plus an explicit evidence check before publishing.
- The person who **proposes** the marketing budget (`head-of-marketing`) does not **approve** the total spend envelope (`owner-ceo`).
- Marketing **defines MQL scoring** jointly with `head-of-sales`, never unilaterally: changing the threshold without sales agreement breaks the handoff contract.
- Agents never approve budgets, change ad spend, publish without human approval, sign vendor contracts, or speak to press as the company (see [governance](../00-company-foundations/governance-and-autonomy.md)).
