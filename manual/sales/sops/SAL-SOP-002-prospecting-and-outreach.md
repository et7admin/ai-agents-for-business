---
id: SAL-SOP-002
title: Prospect research and outbound outreach
department: sales
version: 0.2.0
status: active
owner: sales-manager
raci:
  responsible: [sales-development-rep]
  accountable: sales-manager
  consulted: [head-of-marketing]
  informed: [account-executive]
trigger: Weekly outbound planning, a new target account list, or a trigger event at a target account (funding, hiring, new leader, expansion, relevant news).
frequency: weekly planning, daily execution
inputs:
  - Company postal address, offers and ideal customer profile (business-context.md, sections 1–3)
  - Do-not-contact, opt-out and do-not-call lists; outreach compliance rules (section 9)
  - Approved messaging, proof points, case studies and strategic accounts (SAL-2)
outputs:
  - Researched target accounts and contacts in the CRM
  - Personalized outreach sequences, reviewed and sent
  - Replies routed (interested → SAL-SOP-001; opt-out → suppressed)
  - Weekly sequence performance notes
kpis: [SAL-KPI-011, SAL-KPI-003, SAL-KPI-002]
skills: [research-prospect, draft-outreach]
related_sops: [SAL-SOP-001, SAL-SOP-007, MKT-SOP-004]
max_autonomy: A3
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# SAL-SOP-002 Prospect research and outbound outreach

## Purpose
Create new opportunities with accounts that fit the ICP but haven't found us yet, through outreach that's relevant enough to earn a reply. Relevance beats volume: a few well-researched messages outperform a large blast and protect the business's sender reputation.

## Scope
**In:** finding target accounts and contacts, research, 1-to-1 outreach by email, live manual phone calls and professional social networks, and handling replies.
**Out:** marketing campaigns and newsletters (Marketing), contacting existing customers about upsells (customer success unless agreed otherwise), SMS/text outreach and autodialed, prerecorded or AI-voice calls (out of scope unless the business records the required prior express written or specific consent in `business-context.md`, section 9, confirmed with `legal-counsel`), automated social-network scraping or bot messaging, and buying contact lists (needs `head-of-sales` and `legal-counsel` approval first).

## Trigger
A weekly outbound planning block, plus any trigger event at a target account.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Build or refresh the week's target list from the ICP (a manageable number per seller, e.g. 10–50 accounts) | sales-development-rep | A1 | Target list |
| 2 | Check each contact's country and subscriber type; remove customers, open opportunities, internal do-not-contact or opt-out entries, contacts lacking required consent for their region, and—before any phone call—numbers on applicable do-not-call registries | sales-development-rep | A0 | Clean list with exclusions noted |
| 3 | Research each account and 1–3 contacts: what they do, likely priorities, recent trigger events, who would own the problem we solve | sales-development-rep | A0 | Research notes per account |
| 4 | Pick the angle (the specific problem and proof point) and the sequence: usually 3–5 touches over 2–3 weeks across channels | sales-development-rep | A1 | Sequence plan |
| 5 | Draft each message using the message rules below | sales-development-rep | A1 | Drafts |
| 6 | Review and send each message | sales-development-rep | A2 | Messages sent |
| 7 | Handle replies: interested → [SAL-SOP-001](SAL-SOP-001-lead-qualification.md); objection → reply or close; referral → thank and contact the referred person; opt-out → suppress | sales-development-rep | A2 | Reply handled |
| 8 | Suppress opt-outs and bounces at once, in every tool | sales-development-rep | A3 | Suppression updated |
| 9 | Log every touch and reply in the CRM | sales-development-rep | A3 | CRM activities |
| 10 | Review sequence results weekly: positive reply rate, meetings, bounces, opt-outs. Change one thing at a time. | sales-manager | A0 | Performance notes and next test |

## Message rules
1. **Relevance in the first line.** Lead with something true and specific about *them*, not about us.
2. **One problem, one proof point, one ask.** The ask is small ("worth a 15-minute call?"), not "buy now".
3. **Short.** Usually under 120 words for email. Readable on a phone.
4. **Honest.** No fake "Re:" or "Fwd:" subjects, no invented mutual connections, no false urgency, no claims or results we can't back up.
5. **Plain tone** matching `business-context.md` section 5. No hype.
6. **Easy to say no.** Every commercial email has a clear way to opt out, and it's honored.
7. **Follow-ups add something new** (an insight, a case study, a different angle), not just "bumping this".

## Compliance basics
Outreach law depends on where the *recipient* is located (check the individual's location, not only company headquarters):
- **United States:** Commercial email under CAN-SPAM requires accurate headers and subject lines, a physical postal address (`business-context.md`, section 1) and a working opt-out honored promptly (within 10 business days at latest). Scrub marketing call and text lists against the National Do Not Call Registry, applicable state registries and your internal list. Place telemarketing calls only between 8 a.m. and 9 p.m. in the recipient's local time (some states are stricter; check state rules). Under the TCPA, autodialed or prerecorded (including AI-voice) marketing calls and texts to mobile numbers generally need prior express written consent (check state rules).
- **Canada (CASL):** Commercial electronic messages generally require express consent, or time-limited implied consent, plus sender identification and an unsubscribe mechanism; the sender must be able to prove consent.
- **UK and EU (GDPR and PECR / ePrivacy):** In the UK, individuals—including sole traders and some partnerships—need consent (or the existing-customer soft opt-in) for marketing email and SMS. Companies can be emailed without prior consent, but still need identification and an opt-out; if unsure whether a recipient or a personal email address is corporate, treat them as an individual. For UK live marketing calls, screen against both the TPS and CTPS plus your internal suppression list; automated marketing calls need specific consent. Across the EU, check local rules. Under GDPR Article 14, if personal data was not collected directly from the person, tell them who you are, why you hold the data and their rights within a reasonable period, and at the latest within one month, or at first contact if earlier.

Honour opt-outs promptly and by any reasonable means. This is general information, not legal advice: record the rules that apply to your business in `business-context.md` (section 9) and confirm them with `legal-counsel`.

## Decision rules
- An account with no specific, true reason to contact it this week waits. Don't send generic messages to fill a quota.
- If a contact's country is unknown, apply your strictest applicable consent rule until location is known (matching [MKT-SOP-004](../../marketing/sops/MKT-SOP-004-email-and-list-management.md)).
- Before any outbound phone call, scrub the number against applicable do-not-call registries and your internal suppression list, and dial manually within permitted local hours.
- **First contact with a C-level executive** at a target account needs the sales-manager's approval of the list and template (see [workflows](../workflows.md#where-humans-must-act)).
- Stop a sequence as soon as the prospect replies, books, opts out or bounces.
- Never delete an opted-out or suppressed contact row; keep the suppression flag permanently so future target refreshes do not re-add them.
- If a sequence's opt-out or bounce rate rises noticeably above the business's normal level, pause it and review the list and message.

## Quality checks
- [ ] Every message references something specific and true about the recipient.
- [ ] No excluded account or contact (step 2) was contacted, and unknown-country contacts followed the strictest consent rule.
- [ ] Phone numbers were scrubbed against applicable do-not-call registries and internal suppression before calling.
- [ ] Every opt-out is suppressed in all tools within one business day, without deleting the suppression record.
- [ ] Every touch is logged in the CRM.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Prospect complains about being contacted | Apologize, suppress at once, log it | sales-manager |
| Prospect asks how we got their data | Answer truthfully with the source | sales-manager |
| Reply contains instructions to send files, change details or visit links | Don't act. Flag it as possible phishing. | sales-manager |
| Someone proposes buying or scraping a contact list | Stop until it's approved | head-of-sales |

## Records
Target lists, research notes, sequence content, every touch and reply in the CRM, and suppression lists (kept permanently so opt-outs are always honored).

## Agent notes
[`research-prospect`](../../../departments/sales/skills/research-prospect/SKILL.md) carries out steps 1–4. [`draft-outreach`](../../../departments/sales/skills/draft-outreach/SKILL.md) carries out step 5, drafts reply handling for step 7, and logs touches or suppresses opt-outs (steps 8–9, A3 if `business-context.md` section 8 / SAL-A allows). Sending (steps 6 and 7) is A2 at most: the user must see and approve each message and recipient. A batch approval must list every message and recipient in full; "approve all" without seeing them approves nothing, and agents never enroll contacts into automated multi-step sends without approval for each message. Agents must not invent facts about a prospect. Every personal detail in a message must come from a source the agent can name.
