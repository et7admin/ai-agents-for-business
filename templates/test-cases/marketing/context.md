# Business context: Northwind Supply marketing (fictional)

A filled-in example of [`business-context.md`](../../business-context.md) and its [Marketing settings](../../business-context/marketing.md) for the [marketing starter test cases](README.md). Every company, person, number and date is made up.

**For the test:** today is **Tuesday, 9 June 2026**, unless the case gives another date. No connectors are available. When a case shows records, treat them as everything the search returned. A blank field is unknown.

## 1. Company
- **Legal entity:** Northwind Supply LLC, 100 Example Street, Albany, NY 12207, USA
- **Website:** https://northwind-supply.example
- **What we do:** we supply packaging materials and keep customers' packaging stock at the right level.
- **Headcount:** 48. **Working hours:** Monday to Friday, 8:00 to 17:00, US Eastern.
- **Company holidays in 2026 (not business days):** Monday 25 May, Friday 19 June, Friday 3 July.
- **Where our customers are:** New York, New Jersey, Connecticut, Pennsylvania, Massachusetts.
- **Currency and fiscal year:** USD, starts 1 January.

## 2. What we sell

Published on our website.

| Offer | Price | Billing and scope |
|---|---|---|
| Essentials Supply Plan | $1,500 a month | Monthly in advance; monthly delivery of standard boxes, tape and wrap, up to one site |
| Managed Replenishment | $3,500 a month first site, plus $1,000 a month each extra site | Monthly in advance; weekly on-site stock count and restock |
| Replenishment setup | $2,500 once per site | Invoiced on signature; required with Managed Replenishment, takes about 3 weeks |
| Packaging Line Audit | $4,800 once | Invoiced on signature; 3-week review with a written report |

- **Deal size, cycle and targets:** deal value is first-year contract value, including one-time fees. Typical deal size is $36,000; median sales cycle is 60 days. Sales target is $180,000 for June 2026 and $180,000 for July 2026 ($540,000 a quarter); target coverage is 3x.
- **Discounts (monthly fees only, never setup or audit):** list price needs no approval; up to 10%, Marcus Webb; above 10% to 20%, Dana Brooks; above 20% or free work, Priya Nair.
- **Contract terms:** 12 or 24 months, Net 30 (30 calendar days after invoice), renews for 12 months unless either side gives 60 days' notice. Start date is the first weekly count or delivery, after setup. Non-standard payment terms: Grace Lin. Contract wording changes: legal-counsel.
- **We don't sell:** hazardous-materials packaging, machine repair, packing labor, custom-printed boxes, freight.

## 3. Ideal customer profile
- **Fit:** light manufacturing, food and beverage production, e-commerce fulfillment; 30 to 300 employees; NY, NJ, CT, PA, MA.
- **Buyers:** owner, COO, general manager or VP Operations (economic); operations directors, plant, warehouse and purchasing managers (champions).
- **Problems we solve:** running out of packaging, too much cash tied up in boxes, staff time spent counting and ordering.
- **Disqualifiers:** no site in our five states; needs hazardous-materials packaging; fewer than 10 employees; resells packaging.

## 4. Competition and positioning
- **Competitors:** Fabrikam Packaging (cheaper per box, no on-site counts), online catalogs, current ordering.
- **Why we win or lose:** win on weekly counts, one named contact and fewer stock-outs; lose on price.
- **Common objections:** "We already have a supplier": keep them and use us for counts and items that run out. "It's too expensive": compare with one stopped line.
- **Approved proof points:**
  1. Maple Row Foods, a 90-person sauce maker, went from six packaging stock-outs a quarter to one within six months of starting Managed Replenishment. Written permission on file (14 January 2026); we may use their name.
  2. A 140-person fulfillment company cut box stock by 22% after a Packaging Line Audit. Written permission for anonymous use only; we may **not** name them.

## 5. Voice and tone
Plain, friendly and brief. Short sentences, active voice, no hype. Avoid unprovable claims ("#1", "best-in-class", "guaranteed"). Sign off with "Thanks," then the sender's name and "Northwind Supply".

## 6. Team and roles

| Role | Person |
|---|---|
| owner-ceo | Priya Nair |
| head-of-sales and head-of-marketing | Dana Brooks |
| demand-generation-manager and marketing-operations | Leah Brandt |
| content-marketer | Hannah Park |
| creative-designer | Devon Cole |
| sales-manager | Marcus Webb |
| account-executive | Jordan Lee (NY, CT, MA) and Elena Ruiz (NJ, PA) |
| sales-development-rep | Sam Carter |
| solutions-engineer | Theo Grant |
| sales-operations | Kim Osei |
| head-of-operations | Raj Patel |
| procurement-specialist | Mia Torres |
| project-manager | Lucia Moreno |
| onboarding-specialist | Aisha Khan |
| customer-success-manager and support-lead | Ben Ortiz |
| finance-manager | Grace Lin |
| bookkeeper and accounts-receivable-specialist | Nadia Flores |
| accounts-payable-specialist | Tom Becker |
| external-accountant | Helen Cho, Cho & Reed CPAs (helen@choreed.example) |
| head-of-it and security-lead | Omar Haddad |
| legal-counsel | Outside counsel, reached through Priya Nair |

- **Sales-marketing check:** since Dana Brooks holds both head roles, Marcus Webb joins her and Leah Brandt on MQL scoring and SLA reviews; Priya Nair settles disputes.
- **Budget owners:** Dana Brooks (sales and marketing), Omar Haddad (software), Raj Patel (stock, delivery, repairs, warehouse staff), Grace Lin (everything else).
- **Strategic accounts:** Harrowgate Foods and Bluepeak Fulfillment.

## 7. Tools and CRM pipeline stages
- **Tools (none connected):** HubSpot (CRM, email), Webflow (CMS), Google Analytics 4 and Google Tag Manager, Google Search Console, Google Ads, LinkedIn Campaign Manager, Buffer (social), Canva Teams, Google Drive, Slack.
- **CRM pipeline stages:** 1 Qualified (10%), 2 Discovery (20%), 3 Solution (40%), 4 Proposal (60%), 5 Commit (80%). **Stages 4 and 5 are late-stage.**

## 8. Approval limits and autonomy
- Every Marketing action is at **A1**: the agent drafts and a person acts. Nothing has been raised (`MKT-A`).
- **Purchasing and bills:** a PO is needed above $500, except services under a signed contract. Omar Haddad reviews new software, AI tools, tracking pixels or ad-platform list uploads first (IT-SOP-008). Bill sign-off: up to $5,000, budget owner; above $5,000 to $20,000 or unbudgeted, budget owner plus Grace Lin; above $20,000 or multi-year, Priya Nair.
- **Hard stops:** budgets, pricing, contracts and press or crisis statements (Priya Nair); ad platform spend (Leah Brandt, human only); comparative, security or regulated claims (legal-counsel).

## 9. Compliance notes
- **Email:** we send marketing email only to people who opted in. US email needs our postal address and a visible one-click opt-out. No marketing or cold email to the UK or EU. Canada: recorded express opt-in only. If we don't know the country, we don't send. Suppress opt-outs, spam complaints and hard bounces the same business day across all tools; never delete suppression rows.
- **SMS and calls:** no marketing text messages or automated calls (no consent held).
- **Data requests (DSARs):** suppress marketing at once and route to legal-counsel same day; never delete records first.
- **AI and privacy:** never put full bank or card numbers, ID documents or health info into an AI tool, or personal data in URLs or UTMs.
- **Retention:** plans and reports 2 years; content substantiation and permissions live plus 3 years; suppressions permanently; financial records 7 years.

## 10. Marketing settings

### MKT-1 Targets, budgets and spend limits
- **Marketing-sourced pipeline share:** 35% of the new-business target ($189,000 closed-won per quarter).
- **Approved quarterly marketing budget:** $36,000 for Q2 2026 (April to June), signed off by Priya Nair; Q3 2026 is drafted in June for her approval.
- **Acquisition payback guardrail:** max $1,500 cost per Stage 1 opportunity (rolling 90 days) and 6-month payback on recurring revenue, set with Grace Lin (MKT-KPI-005).
- **Experiment budget cap:** 15% of quarterly program budget ($5,400).
- **Mid-quarter channel reallocation limit:** Dana Brooks may shift up to $5,000 between approved channels within the approved quarterly ceiling; larger shifts or any ceiling increase need Priya Nair.
- **Reporting and variance:** Monday pulse (flag pacing more than 10% off plan); monthly review business days 1 to 5, reconciled with Grace Lin and sent to Priya Nair, Dana Brooks and Grace Lin. Monthly variance target is within ±5% (MKT-KPI-007); Finance flags over ±10% and $2,000. Influence lookback (MKT-KPI-004) is 60 days before Stage 2 entry.

### MKT-2 Lead lifecycle stages, scoring and SLAs
- **Lead lifecycle stages:** HubSpot uses `1 Anonymous visitor`, `2 Known contact`, `3 Marketing Engaged (MEL)`, `4 Marketing Qualified (MQL)`, `5 Sales Accepted (SAL)`, `Recycled / Nurture` and `Disqualified / Suppressed`.
- **MQL rules:** direct hand-raisers ("Request an audit", "Contact sales", pricing request) qualify at once unless disqualified. Scored MQLs need Strong or Partial ICP fit plus two high-intent actions in 30 days (webinar, guide, case study, pricing or audit page); inactive scores decay after 30 days.
- **Routing and SLAs:** automated routing under 15 minutes; human-reviewed routing under 60 minutes in working hours (MKT-KPI-006). Sales first response within 60 minutes in working hours (SAL-2). Alert Leah Brandt and Marcus Webb on any MQL unworked past 4 business hours. New MQLs go to Sam Carter; Grade A and B leads go to Jordan Lee (NY, CT, MA) or Elena Ruiz (NJ, PA); existing customers to Ben Ortiz; open deals to their AE; strategic accounts or C-level leads alert Dana Brooks same day.
- **Recycled Grade C cool-off:** 30 days before re-scoring as an MQL (direct hand-raisers bypass).
- **UTM naming standard:** lowercase, hyphenated, no personal data. `utm_campaign`: `<yyyy-qN>-<offer-or-theme>`. `utm_source`: `google`, `linkedin`, `youtube`, `newsletter`, `partner-<name>`, `event-<name>`. `utm_medium`: `cpc`, `paid-social`, `email`, `organic-social`, `referral`, `event`.

### MKT-3 Email, consent and website tracking
- **Sending domain and reply-to:** sending address `news@northwind-supply.example`, replies to `hello@northwind-supply.example` (monitored by Leah Brandt). Omar Haddad has checked SPF, DKIM and DMARC on the sending domain.
- **Form-to-consent mapping:** newsletter, guide, audit, event or webinar form with marketing opt-in checked (US or Canada) records `opted_in` (`express_consent`, log URL or event, wording and timestamp). An unchecked marketing box on any of these forms, including a webinar or contact form, records `transactional_only` for a US or Canadian contact. This permits a response to a specific inquiry. It gives no permission for marketing email. UK, EU or unknown country records `do_not_email_marketing`.
- **Frequency cap:** one marketing email a week for each contact, Monday to Sunday.
- **Sales lists to leave out of sends:** active sales sequences (Kim Osei and Sam Carter); open late-stage deals in Stages 4 and 5 (Kim Osei, Jordan Lee and Elena Ruiz). An individual late-stage contact can be included if the deal owner agrees and all other checks pass. Only Dana Brooks may release a hold caused by a missing sales list. She cannot waive consent or suppression.
- **Sunset and hygiene:** Friday check. Pause sends if hard bounces exceed 1%, spam complaints reach 0.1% or unsubscribes exceed 0.5%. Send one re-permission email after 120 days with no click or form fill; suppress non-responders after 14 days.
- **Cookies and tags:** Google Tag Manager only (no raw HTML scripts). UK, EU, EEA and Swiss visitors need prior opt-in before non-essential analytics or ad pixels fire; reject keeps them blocked. Hannah Park runs monthly SEO checks.

### MKT-4 Brand, claims and social channels
- **Substantiation and permission library:** Google Drive folder `Marketing / Brand & Substantiation Library` (Hannah Park maintains; Dana Brooks reviews).
- **AI disclosure:** no AI likenesses of real people. AI visuals or audio need commercial-rights review and a plain label ("Illustration created with AI"). Human-edited AI copy needs no separate label but passes MKT-SOP-003.
- **Official social accounts and escalations:** LinkedIn `@northwind-supply` and YouTube `@NorthwindSupply`, scheduled in Buffer (MFA on; Hannah Park drafts, Dana Brooks approves). Customer complaints go to Ben Ortiz within 4 business hours (MKT-KPI-014); press, legal, security/takeover and crisis items escalate immediately with no public reply, and Buffer pauses during any crisis.

### MKT-A Autonomy raises
None. Every step stays at **A1**.
