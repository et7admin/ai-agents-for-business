---
id: HR-SOP-001
title: Headcount request and job description
department: hr
version: 0.1.0
status: active
owner: head-of-people
raci:
  responsible: [line-manager, recruiter]
  accountable: head-of-people
  consulted: [owner-ceo, finance-manager, legal-counsel]
  informed: [hr-generalist]
trigger: A line manager identifies a need for a new role, an expansion hire or a backfill for a departing employee.
frequency: per hiring need
inputs:
  - Team hiring need, workload evidence and target start date
  - Headcount plan and compensation bands (business-context.md)
  - Pay-transparency and employment rules for the hiring location(s) (section 9)
outputs:
  - Approved headcount request with budget ceiling and employment type
  - Outcomes-based job description with documented must-have criteria and pay range
  - Inclusive-language and job-relevance check completed
  - Stage 1 Open requisition created in the applicant tracking system
kpis: [HR-KPI-001, HR-KPI-003, HR-KPI-005]
skills: [write-job-description]
related_sops: [HR-SOP-002, HR-SOP-003, FIN-SOP-007, OPS-SOP-005]
max_autonomy: A2
review_cycle: quarterly
last_reviewed: 2026-11-25
---

# HR-SOP-001 Headcount request and job description

## Purpose
Confirm that every hire solves a real business problem the business can afford, and define clear outcomes and job-related criteria before talking to a single candidate. Most hiring mistakes start with a vague wish-list job description or unapproved pay expectations.

## Scope
**In:** full-time and part-time employee requisitions, both net-new headcount and backfills; job descriptions; screening criteria; pay-range disclosure.
**Out:** engaging independent contractors or agencies (procurement / operations, reviewed with legal so contractor roles aren't disguised employment), setting company-wide salary bands (owner-ceo and finance), posting and screening ([HR-SOP-002](HR-SOP-002-recruiting-and-screening.md)).

## Trigger
A `line-manager` requests a new hire or a backfill after a resignation ([HR-SOP-008](HR-SOP-008-offboarding.md)). No role is posted or sourced before step 7 is complete.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Write the headcount request: the business problem, why existing capacity or automation cannot cover it, proposed title, employment type, location/remote eligibility and target start date | line-manager | A1 | Headcount request |
| 2 | Check the proposed level, total cost and pay band against the budget and internal peers in comparable roles | finance-manager | A0 | Budget and pay-band check |
| 3 | Approve or decline the headcount and compensation ceiling | owner-ceo | A0 | Signed-off headcount approval |
| 4 | Define 3–5 measurable 90-day and 12-month outcomes, plus 4–6 job-related must-have criteria and up to 3 nice-to-haves | line-manager | A1 | Role outcomes and criteria |
| 5 | Draft the job description using the structure below, including the approved pay range where required by law or company policy | recruiter | A1 | Draft job description |
| 6 | Check the draft for job relevance and inclusive language: remove unnecessary degrees, arbitrary years-of-experience floors, internal jargon and coded terms | recruiter | A1 | Checked job description |
| 7 | Approve the final job description, screening criteria, interview panel and pay-range disclosure | head-of-people | A0 | Approved requisition pack |
| 8 | Open the Stage 1 requisition in the applicant tracking system with the approved text and criteria | recruiter | A2 | Open requisition ([Stage 1](../README.md#standard-hiring-stages)) |

## Job description structure
1. **About the role (3–4 sentences):** what the person will do, who they report to, where the role works (on-site, hybrid or remote, with eligible locations/time zones), and why the role matters.
2. **What you'll achieve:** 3–5 concrete outcomes in the first 90 days and first year, written so a candidate can picture the actual work.
3. **What you'll need (must-haves):** 4–6 observable skills, certifications or experiences genuinely required on day one. Every item here must be tested in [HR-SOP-002](HR-SOP-002-recruiting-and-screening.md) or [HR-SOP-003](HR-SOP-003-interviews-selection-and-offer.md).
4. **Nice to have:** up to 3 helpful extras, clearly labeled so candidates who lack them still apply.
5. **Compensation and benefits:** base pay range (when disclosed), bonus/commission structure if applicable, core benefits and working hours.
6. **How we hire:** the steps and expected timeline so candidates know what to expect, plus how to request a reasonable accommodation during the hiring process.

## Compliance basics
Employment and pay-transparency laws depend on where the company operates and where the employee may work (including remote states or countries). Several jurisdictions, including multiple US states (such as California, Colorado, New York and Washington) and the national laws implementing the EU Pay Transparency Directive, require employers to give pay information to job applicants, in the posting itself or before the interview. Job requirements that screen out protected groups without a genuine job necessity can create disparate-impact liability under anti-discrimination laws, and physical or schedule requirements must allow reasonable accommodations where required by disability, pregnancy or religious-accommodation laws. Check local law and counsel for every hiring location and record your business's rules in `business-context.md`, section 9. This is general information, not legal advice.

## Decision rules
- **Backfills are not automatic:** even when replacing a leaver, confirm budget and whether the role's scope has changed (steps 1–3) before posting.
- **Every must-have criterion must tie to an outcome:** if you cannot name which 90-day or 12-month outcome requires a degree or a specific year count, drop it or move it to nice-to-have.
- **One bar from day one:** changing must-have criteria mid-search requires pausing, updating the job description with `head-of-people` sign-off, and re-evaluating active candidates fairly against the updated criteria.
- **Remote eligibility must match payroll registration:** do not advertise "remote anywhere" unless Finance confirms the business can legally employ and run payroll in those jurisdictions.

## Quality checks
- [ ] Headcount and compensation ceiling have written human approval from `owner-ceo` / `finance-manager`.
- [ ] The job description lists 3–5 outcomes rather than a laundry list of 15+ tasks.
- [ ] Must-have criteria are 6 or fewer, observable and strictly job-related.
- [ ] Pay range and benefits match the approved band and satisfy pay-transparency rules for all listed locations.
- [ ] Accommodation contact instructions are included.

## Exceptions & escalation
| Situation | What to do | Escalate to |
|---|---|---|
| Hiring manager wants compensation above the approved band | Pause posting; submit market evidence for a band review | head-of-people, finance-manager → owner-ceo |
| Role would hire in a state or country where the business has no payroll entity | Stop before listing that location; check entity/EOR options with Finance and Legal | finance-manager, legal-counsel |
| Role requires a license, security clearance or statutory check | Confirm exact statutory wording before posting | legal-counsel |
| Urgent backfill threatens customer delivery | Expedite review within 24 hours; do not skip budget approval | head-of-people |

## Records
Approved headcount request, budget sign-off, final job description version, and documented must-have/nice-to-have criteria, stored with the requisition in the ATS for at least the local statutory hiring-record retention period.

## Agent notes
[`write-job-description`](../../../departments/hr/skills/write-job-description/SKILL.md) carries out steps 1 and 4–6 as drafts (A1) and opens the ATS requisition at step 8 only after explicit approval (A2). It never approves headcount or compensation bands (steps 2, 3 and 7 are A0 human actions) and never invents salary ranges or benefits.
