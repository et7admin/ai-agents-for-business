# HR / People roles and RACI

Role IDs come from the [roles directory](../00-company-foundations/roles-directory.md).

## Roles

| Role | Owns | Typical weekly time on | Agent |
|---|---|---|---|
| **head-of-people** | People strategy, hiring governance, compensation bands, handbook, employee relations, escalations | Offer sign-offs, escalations, calibration, policy updates, retention review | — (use `hr-generalist`) |
| **hr-generalist** | Employee records, onboarding, handbook answers, leave administration, offboarding, review coordination | Starter/leaver checklists, employee questions, leave tracking, HRIS updates | [`hr-generalist`](../../departments/hr/agents/hr-generalist.md) |
| **recruiter** | Requisitions, job postings, candidate screening, interview coordination, offers and candidate communication | Screening, scheduling, scorecards, candidate updates, offer prep | [`recruiter`](../../departments/hr/agents/recruiter.md) |
| **line-manager** | Defining role outcomes, interviewing, hiring decisions, 30/60/90 plans, 1:1s, performance reviews, routine leave approval | 1:1s, interviews, onboarding check-ins, coaching, team coverage | [`line-manager`](../../departments/hr/agents/line-manager.md) |
| **payroll-administrator** | Collecting, checking and reconciling pay-period inputs before finance/leadership sign-off and payroll submission | Starter/leaver pay setups, hours and leave checks, pay-run variance reconciliation | — (covered by `hr-generalist`) |
| **employee** | Self-service updates, handbook acknowledgment, leave requests, self-reviews and transition handoffs | Submitting requests, completing onboarding items, preparing for 1:1s and reviews | — |

## RACI by procedure

**R** responsible (does the work) · **A** accountable (one per SOP; signs off) · **C** consulted (gives input before) · **I** informed (told after).

| SOP | head-of-people | hr-generalist | recruiter | line-manager | employee | payroll-administrator | owner-ceo | finance-manager | head-of-it | legal-counsel |
|---|---|---|---|---|---|---|---|---|---|---|
| [001 Headcount & job description](sops/HR-SOP-001-headcount-and-job-description.md) | **A** | I | **R** | **R** |  |  | C | C |  | C |
| [002 Recruiting & screening](sops/HR-SOP-002-recruiting-and-screening.md) | **A** | I | **R** | C |  |  |  |  |  | C |
| [003 Interviews, selection & offer](sops/HR-SOP-003-interviews-selection-and-offer.md) | **A** | C | **R** | **R** |  | I | C | C |  | C |
| [004 New hire onboarding](sops/HR-SOP-004-new-hire-onboarding.md) | **A** | **R** | I | **R** | C | C |  |  | C |  |
| [005 Policies & employee questions](sops/HR-SOP-005-policies-and-employee-questions.md) | **A** | **R** |  | I | I |  | C |  |  | C |
| [006 Performance check-ins & reviews](sops/HR-SOP-006-performance-check-ins-and-reviews.md) | **A** | **R** |  | **R** | C | I | C | C | C | C |
| [007 Leave & absence](sops/HR-SOP-007-leave-and-absence.md) | **A** | **R** |  | **R** | C | I |  |  |  | C |
| [008 Offboarding](sops/HR-SOP-008-offboarding.md) | **A** | **R** |  | **R** | I | C | C | I | C | C |
| [009 Payroll change preparation](sops/HR-SOP-009-payroll-change-preparation.md) | **A** | C |  | C |  | **R** | C | C |  |  |

Consulted roles outside HR join when a procedure requires them: `owner-ceo` and `finance-manager` for headcount budgets, out-of-band offers, compensation changes, involuntary separations and payroll release; `head-of-it` for starter provisioning, role-change mover notices and leaver access removal; `legal-counsel` for worker classification, pay-transparency/background-check rules, handbook updates, protected leave, PIPs and separations.

## How roles collapse in a small business

Small teams rarely have dedicated HR specialists. Keep the RACI intact so the person wearing multiple hats still follows each check and approval boundary.

| Team size | Who holds what | Where agents help most |
|---|---|---|
| **Solo / micro (1–10)** | The owner is `owner-ceo`, `head-of-people` and `line-manager`. An office manager or bookkeeper covers `hr-generalist` and `payroll-administrator` alongside a payroll provider. | `write-job-description`, `build-interview-kit` and `plan-employee-onboarding` give structured hiring and onboarding without an HR team; `prepare-payroll-changes` catches missed pay items |
| **Small team (10–30)** | An operations or office manager acts as part-time `hr-generalist` and `recruiter`. Team leads act as `line-manager`. Outsourced HR or legal counsel advises on edge cases. | `screen-candidates` organizes high-volume applications against job criteria; `answer-policy-question` handles routine handbook questions consistently |
| **Growing team (30–75)** | One dedicated `hr-generalist` or `head-of-people`, a part-time or full-time `recruiter`, and a `payroll-administrator` (or finance generalist). | `prep-performance-review`, `process-leave-request` and `run-offboarding-checklist` keep managers consistent across teams |
| **Larger (75+)** | Separate `head-of-people`, `recruiter`, `hr-generalist` and `payroll-administrator`. | Shared scorecards, consistent candidate communication, audit-ready payroll change logs and clean IT/Finance handoffs |

## Separation of duties

- **Hiring and pay:** the `line-manager` who selects a finalist does not unilaterally approve an out-of-band salary or sign the employment offer; `head-of-people` (and `finance-manager` or `owner-ceo` when outside band) approves compensation.
- **Payroll:** the `payroll-administrator` who prepares pay-period changes never approves and releases the payroll run alone. A separate authorized person (`finance-manager` or `owner-ceo`) reviews the variance report and signs off before funds move.
- **Complaints and exit interviews:** a complaint about a `line-manager`—and, whenever staffing permits, an exit interview—is handled by `head-of-people` or `hr-generalist`, never by the manager involved. If a complaint or whistleblowing report implicates `owner-ceo` (or whoever holds `head-of-people`), it routes only to the independent contact named in advance in `business-context.md` (`HR-2` — outside employment counsel, an independent board member or adviser), never to the person implicated.
- **Agents never decide or approve:** hiring, rejecting, firing, disciplining, rating performance, setting pay and releasing payroll are human actions (see [governance](../00-company-foundations/governance-and-autonomy.md)).
