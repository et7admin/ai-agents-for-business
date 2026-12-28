---
id: HR-SOP-003
title: Interviews, selection and offer
department: hr
version: 0.2.1
status: active
owner: head-of-people
raci:
  responsible: [recruiter, line-manager]
  accountable: head-of-people
  consulted: [hr-generalist, owner-ceo, finance-manager, legal-counsel]
  informed: [payroll-administrator]
trigger: A candidate passes Stage 3 Screen (HR-SOP-002), or an interview kit is needed before interviews start.
frequency: per interviewing candidate
inputs:
  - Approved job description, outcomes and criteria (HR-SOP-001)
  - Candidate application and Stage 3 screen notes (HR-SOP-002)
  - Approved compensation band (business-context.restricted.md, HR-R) and standard offer, contract and IP/confidentiality templates and check policies (business-context.md, section 9, HR-1 and HR-4)
outputs:
  - Structured interview kit with competency mapping, behavioral questions and anchored scorecards
  - Independent scorecards submitted by every interviewer before debrief
  - Documented human hiring decision, completed reference/background checks (where applicable), and approved written offer pack
  - Signed offer, employment contract (or written statement of particulars) and any IP/confidentiality agreement triggering HR-SOP-004, plus personalized rejections to non-selected finalists
kpis: [HR-KPI-001, HR-KPI-004, HR-KPI-005, HR-KPI-007]
skills: [build-interview-kit, draft-offer-letter]
related_sops: [HR-SOP-001, HR-SOP-002, HR-SOP-004]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-12-01
---

# HR-SOP-003 Interviews, selection and offer

## Purpose
Assess finalists through structured, repeatable interviews where every interviewer tests defined competencies and writes down evidence before comparing notes, then extend a clear, compliant offer fast enough to win the candidate.

## Scope
**In:** building interview plans and scorecards, running structured interviews and practical exercises, panel debriefs, the hiring decision, consented reference checks, lawful background checks, offer approval, offer letters and finalist rejections.
**Out:** initial screening ([HR-SOP-002](HR-SOP-002-recruiting-and-screening.md)), post-acceptance onboarding and right-to-work verification ([HR-SOP-004](HR-SOP-004-new-hire-onboarding.md)).

## Trigger
Before the first candidate enters [Stage 4 Interview](../README.md#standard-hiring-stages) (build the interview kit once per requisition), and for each candidate advancing from Stage 3.

## Procedure

**Prepare and interview**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Build the interview kit for the requisition: stage count from `business-context.md` (`HR-1`) (or 2 to 4 stages if none is set), competencies assigned per interviewer, behavioral/work-sample prompts and 1-4 rating anchors | recruiter | A1 | Interview kit and scorecards |
| 2 | Approve the interview kit and brief interviewers on unlawful questions to avoid | line-manager | A0 | Approved interview kit |
| 3 | Schedule interviews and send the candidate the agenda, interviewer names and any practical brief (paid or strictly time-boxed, never unpaid real production work) | recruiter | A2 | Interviews booked |
| 4 | Conduct each interview (getting consent if recording/transcribing) and submit an independent scorecard within 24 hours, before viewing other scorecards | line-manager | A0 | Submitted scorecards ([HR-KPI-004](../kpis.md#hr-kpi-004)) |

**Debrief, checks and offer**

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 5 | Compile all submitted scorecards into a debrief summary showing agreements, gaps and unprobed criteria | recruiter | A1 | Debrief summary |
| 6 | Hold the panel debrief and make the human hiring decision: select finalist, hold for comparison, or decline | line-manager | A0 | Hiring decision (**hard stop**) |
| 7 | Complete consented reference checks at the permitted stage (current employer only after a conditional offer and explicit written consent where policy requires) and initiate any required background check through the approved provider with required disclosures at the stage set by local law and policy | hr-generalist | A0 | Completed or initiated check records |
| 8 | Confirm proposed compensation, start date and terms against the approved band; get sign-off per the approval matrix below | head-of-people | A0 | Approved offer terms (**hard stop**) |
| 9 | Draft the written offer pack—offer letter, employment contract (or written statement of particulars) and any IP/confidentiality agreement—from the approved templates and approved terms, plus draft finalist rejection messages | recruiter | A1 | Draft offer pack and finalist drafts |
| 10 | Review, send for signature and countersign the offer and required contract/IP agreements; walk the candidate through them live | head-of-people | A0 | Offer pack extended (**hard stop**) |
| 11 | Once signed, mark Stage Hired, trigger [HR-SOP-004](HR-SOP-004-new-hire-onboarding.md), and send respectful, prompt rejections to remaining finalists | recruiter | A2 | Hired status; finalist updates sent |

## Scorecard scale
Every assigned competency is scored **1–4** with specific behavioral notes (no half-points, no "gut feel"):
- **4 Strong evidence:** demonstrated the skill repeatedly at or above this role's complexity, with clear outcomes.
- **3 Solid evidence:** demonstrated the skill clearly; minor ramp needed on our domain.
- **2 Mixed / insufficient:** vague examples, needed heavy prompting, or missing a key aspect.
- **1 Clear concern:** evidence contradicts the requirement.

Overall recommendation per interviewer: **Strong hire · Hire · Lean no hire · No hire**. Do not average numbers mechanically—discuss evidence in the debrief.

## Offer approval matrix
| Offer element | Approver |
|---|---|
| Within the band and standard template approved in HR-SOP-001 | head-of-people |
| Base, bonus, sign-on or equity outside the approved band (above or below) | finance-manager + owner-ceo |
| Non-standard employment terms (custom notice, relocation, restrictive covenants, visa sponsorship) | legal-counsel + head-of-people |

## Compliance basics
Interviewers must avoid questions about age, marital or family plans, pregnancy, childcare, religion, national origin, medical conditions, disabilities (before an offer, ask only whether the candidate can perform the essential functions of the job with or without reasonable accommodation) or protected leave history, because these questions are barred or high-risk under anti-discrimination laws. Background check rules vary widely: in the US, when an employer uses a third-party background check company, the federal Fair Credit Reporting Act (FCRA) requires a standalone written disclosure, the candidate's written authorization, and a pre-adverse-action notice with a copy of the report and a summary of FCRA rights before adverse action, while "ban-the-box" laws in many US states and cities restrict when criminal history may be asked about or checked; in the UK and EU, data protection law and local employment laws restrict background checks to what is proportionate and necessary for the specific role. Offer letters, employment contracts and confidentiality/IP agreements must use templates reviewed for the employee's jurisdiction: in the UK, employees and workers must get a written statement of particulars on or before day one for the principal statement, with the wider statement within two months (check current rules); across EU member states and other jurisdictions, essential employment terms are due in writing within the first week to month depending on the item and country. Check local law and `legal-counsel`, and record applicable rules in `business-context.md` (section 9 and `HR-4`). This is general information, not legal advice.

## Decision rules
- **No debrief before scorecards are in:** an interviewer with a missing scorecard submits it before joining the debrief.
- **Never contact a candidate's current employer** for a reference without the candidate's explicit written consent (and usually only after a conditional offer).
- **No verbal offers on unapproved numbers:** confirm step 8 approvals before quoting exact offer terms to the candidate.
- **Contract and IP terms before work begins:** ensure the counsel-approved employment contract (or written statement of particulars) and any IP/confidentiality agreement are signed on or before day one where law or company policy requires.
- **Wait for signed acceptance** before rejecting runner-up finalists whenever feasible, while keeping runner-ups warmly updated on timing.

## Quality checks
- [ ] Every candidate for the role was asked the same core questions per competency.
- [ ] 100% of interviewers submitted written scorecards before the debrief ([HR-KPI-004](../kpis.md#hr-kpi-004)).
- [ ] Reference and background checks followed consent and stage timing rules.
- [ ] Every figure and term in the offer pack matches the written approval in step 8, and required contract/particulars and IP/confidentiality documents are included.
- [ ] Non-selected finalists received a timely personal reply, not a generic bounce.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Candidate counters above the approved band | Pause; review internal equity and budget before responding | head-of-people, finance-manager → owner-ceo |
| Background check returns a flag | Do not rescind immediately; follow local individualized-assessment and pre-adverse-action rules with counsel | head-of-people, legal-counsel |
| Interviewer asks an improper personal question | Redirect in the moment if present; disregard any answer in debrief and retrain interviewer | head-of-people |
| Candidate requests contract edits to IP, non-compete or severance clauses | Route redlines; never edit legal clauses informally | legal-counsel |

## Records
Interview kit, submitted scorecards, debrief decision note, reference/check consents, offer approval record and signed offer letter in the ATS / HR system (keep background-check reports in restricted storage per vendor/statutory rules, not visible to interview panels).

## Agent notes
[`build-interview-kit`](../../../departments/hr/skills/build-interview-kit/SKILL.md) drafts step 1 (A1), prepares scheduling/agenda emails for step 3 (A2), and compiles submitted scorecards for step 5 (A1) without deciding who to hire. [`draft-offer-letter`](../../../departments/hr/skills/draft-offer-letter/SKILL.md) checks approved terms against policy, drafts out-of-band approval requests, and populates the approved offer, contract/particulars and IP/confidentiality templates plus finalist rejection drafts (step 9, max autonomy **A1**). Selecting a candidate, running background checks, approving pay, sending an offer or contract for signature and signing are strictly human actions.
