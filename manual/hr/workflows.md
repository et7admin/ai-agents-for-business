# HR / People workflows

## Hire to exit (end to end)

```mermaid
flowchart TD
  NEED["Hiring need identified"] --> REQ["Headcount & JD<br/>HR-SOP-001"]
  REQ -- "budget approved (human)" --> S1["Stage 1 Open requisition"]
  S1 --> SRC["Recruiting & screening<br/>HR-SOP-002"]
  SRC -- "does not meet criteria (human)" --> REJ1["Closed: not selected<br/>reason logged + notice sent"]
  SRC -- "meets must-haves" --> INT["Interviews & scorecards<br/>HR-SOP-003"]
  INT -- "not selected (human)" --> REJ2["Closed: not selected<br/>reason logged + notice sent"]
  INT -- "selected by hiring manager (human)" --> OFF["Checks & approved offer<br/>HR-SOP-003"]
  OFF -- "signed" --> ONB["New hire onboarding<br/>HR-SOP-004"]
  ONB --> ACT["Active employee"]
  ACT --> POL["Policies & questions<br/>HR-SOP-005"]
  ACT --> PERF["1:1s & performance reviews<br/>HR-SOP-006"]
  ACT --> LVE["Leave & absence<br/>HR-SOP-007"]
  ONB --> PAY["Payroll change prep<br/>HR-SOP-009"]
  PERF --> PAY
  LVE --> PAY
  ACT -- "resignation or human termination decision" --> OFFB["Offboarding & IT access removal<br/>HR-SOP-008"]
  OFFB --> PAY
  OFFB --> ALUM["Former employee<br/>records retained"]
```

## Weekly, pay-period and cycle rhythm

```mermaid
flowchart LR
  D["Daily:<br/>screen applicants, answer policy<br/>questions, log leave<br/>HR-SOP-002 / 005 / 007"] --> W["Weekly:<br/>manager 1:1s, hiring pipeline<br/>check, onboarding milestones<br/>HR-SOP-004 / 006"]
  W --> P["Every pay period:<br/>reconcile starters, changes,<br/>hours, leave & leavers<br/>HR-SOP-009"]
  P --> M["Monthly:<br/>review hiring, turnover &<br/>offboarding KPIs"]
  M --> Q["Semiannual / annual:<br/>performance calibration &<br/>handbook review<br/>HR-SOP-005 / 006"]
```

| When | What | SOP | Skill |
|---|---|---|---|
| When a team requests a new role, backfill or individual contractor | Business case, budget sign-off, outcomes-based JD and pay range (or contractor worker-status check) | HR-SOP-001 | `write-job-description` |
| Within 2–5 business days of application | Screen against job criteria and update every candidate | HR-SOP-002 | `screen-candidates` |
| Before interviews open for a role | Structured interview plan, questions and scorecards | HR-SOP-003 | `build-interview-kit` |
| After human finalist selection and offer approval | Draft offer pack (offer, contract/particulars, IP/confidentiality) and finalist rejections | HR-SOP-003 | `draft-offer-letter` |
| Immediately on signed offer (and at days 1, 30, 60, 90) | Pre-start checklist, contract/IP check, IT request, 30/60/90 plan and check-ins | HR-SOP-004 | `plan-employee-onboarding` |
| Within 1 business day of an employee question | Cite handbook answer or escalate sensitive matters immediately | HR-SOP-005 | `answer-policy-question` |
| Weekly/biweekly 1:1s, review cycles and role moves | Structure review evidence, goal tracking, discussion guides and IT mover notices | HR-SOP-006 | `prep-performance-review` |
| When leave or absence is requested or reported | Check policy/coverage, route statutory leave to HR, log dates | HR-SOP-007 | `process-leave-request` |
| Upon resignation or approved separation notice | Offboarding checklist, legal-hold flag, same-day IT access cutoff, final-pay inputs | HR-SOP-008 | `run-offboarding-checklist` |
| 2–3 business days before every payroll cutoff | Compile, verify and reconcile all pay-period changes for approval | HR-SOP-009 | `prepare-payroll-changes` |

## Where humans must act

These decisions and actions are never delegated to an agent, whatever the autonomy settings say (see [hard stops](../00-company-foundations/governance-and-autonomy.md#hard-stops)):

- approving headcount additions, compensation bands or any out-of-band offer,
- deciding which candidates advance, receive an offer or are rejected,
- sending an employment contract or offer for signature, and signing on the business's behalf,
- verifying right-to-work / identity documents and reviewing background-check results,
- passing, extending or ending a new hire's probation period,
- handling any complaint, grievance, harassment, discrimination, retaliation, whistleblowing, accommodation, medical or workplace-safety matter,
- assigning performance ratings, deciding promotions or pay changes, and deciding whether to open or act on a performance-improvement plan,
- deciding to terminate employment or lay off staff, and communicating that decision,
- revoking or changing IT and security access (executed by IT/admins),
- verifying employee bank-detail changes out of band, approving the payroll register, and submitting payroll or releasing funds.
