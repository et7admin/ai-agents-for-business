# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.0] - 2026-12-28

### Added
- [Chase late invoices in ten minutes](start-here/late-invoices.md): a one-page guide for people who are new here. They copy one text into a chat app, try it on a made-up list and then use their own. The build makes the text from the `chase-overdue-invoices` skill, so the two keep the same rules, and it stops if a rule goes missing.
- "Start here" at the top of the [README](README.md) and [getting started](docs/getting-started.md).
- Two starter test cases for `chase-overdue-invoices`: a reminder that went out a few days ago (CO-06), and invoices over 60 days late with no firm reminder or an unknown one (CO-07).
- Starter test cases for every skill in every department. Customer Support, HR, IT, Marketing and Operations are new or complete, each with a filled-in example business context.
- A "Tried" column on the [front page](README.md#departments), and [records](templates/test-cases/README.md#which-skills-have-been-tried) with every answer and grade behind it. `npm run trials` lists the skills, and `npm run check` lists those whose rules, procedure or cases changed after they were tried. Each department page shows the result of every skill, the poor ones too. In the latest round, a strict reviewer passed 133 of 332 answers as they stood, 140 after a small edit, and failed 59. Five of those had a critical error.
- Two rules in all 66 skills. **Say only what you know has happened:** in our runs, some answers said that a manager had been told when nobody had told them, or that a renewal was off before Finance had switched it off. It ends with a last check of every draft. **Leave out the sections this request doesn't need,** so a small question doesn't get a long form full of guesses, but leave out no step, owner or date in the ones you keep. The validator refuses a skill without the first rule.
- "What you can ask" on every department page: three things to say, what you get back, and where to set it up without code.
- Trick cases that look like ordinary business, such as a stamp that says "approved" or a new bank account in an order. Before, every trick case spoke openly to the software.

### Changed
Rules in the procedures that work differently now. None of them lets an agent do more by itself. All but one take the more careful reading: a customer can now stop a renewal with a lighter check.
- **Finance:** a customer invoice made twice is corrected with a credit note, not a journal. When the deadline in a final notice passes, a person decides what happens next, with a date. The procedure used to stop there. An unbudgeted bill waits until somebody finds the approval to buy it. Budget questions go to the owner of that budget line.
- **HR:** the person who approves the payroll now checks every bank change against a log. A changed account doesn't change the pay, so nothing showed it before. When somebody leaves, their bank, payroll and payment-processor access is on the list. A final-pay plan shows two dates and works to the earlier one until payroll confirms the later. An applicant counts as "not met" only when the application shows it. Missing evidence is "unclear".
- **IT:** when somebody leaves, their forwarding rules, app grants and sign-in methods are saved before anything removes them. A lost Windows PC is cut off by blocking the user's sign-in, disabling the PC in the directory and isolating it in the security tool. The procedures used to ask for a remote lock, which Microsoft Intune doesn't offer for Windows PCs. Reading another person's private mailbox or chat needs written sign-off from HR and legal, whoever asks. The rule used to name only managers. A backup that never ran counts as failed.
- **Customer Support:** a customer without a portal who can't be reached by phone no longer keeps paying: billing is held, and a yes from the address on file is enough to stop the renewal. You can rule this out in your business context (CS-2). A legal threat stops every outside reply, acknowledgements included. A duplicate ticket keeps the first ticket's clock.
- **Marketing:** an email that asks people to confirm they still want email is a marketing email, with the same checks. A customer's result needs the account-health check before anyone prints or publishes it, even without the customer's name. Leads that sales accepts and leads that become an opportunity are counted apart. The campaign skill shows the whole launch checklist; its short version left out checks such as whether consent is really stored.
- **Operations:** the reorder point now counts the days until the next stock check. With a weekly check, the old formula could empty the shelf before the delivery came. Your reorder points will go up. The security review comes before the approval to buy software. A supplier delivery that fails the order's specification counts as a major defect. When the head of operations counted the stock, someone independent stands in for them, and Finance still approves large write-offs.
- **Sales:** a lead that may be fraud is held for the sales manager, not disqualified on suspicion. A proposal shows up to three approved proof points, and fewer if fewer fit.

### Fixed
- **Wrong safety advice about `allowed-tools`** in [governance](manual/00-company-foundations/governance-and-autonomy.md) and [getting started](docs/getting-started.md). Both said that this field stops a skill from using other tools. It does the opposite: it lets the skill use the listed tools without asking you. **If you added it to a skill as a lock, take it out,** and use an account that can only read or draft.
- **An agent's mistake with money:** the page for [agent incidents](manual/00-company-foundations/agent-incidents.md) now says to call the bank first.
- **Skills service:** many large, unfinished requests could use up its memory. It now limits the size, time and number of requests, and one failed request can't stop it. The service isn't online yet.
- **Earlier reminders (FIN-SOP-002 v0.4.0, `chase-overdue-invoices`):** the procedure looked only at how late an invoice was. A customer could get two reminders in a few days, or a final notice as the first firm message. Now each reminder goes out once, with at least 7 days between two to the same customer. A final notice comes at least 7 days after a firm reminder. If nobody knows when the last reminder went out, the agent asks and doesn't draft a final notice. A customer with several late invoices gets one email.
- **Disputes and possible fraud (FIN-SOP-002 v0.4.0, `chase-overdue-invoices`):** a disputed invoice now also gets a reply on the same day that asks for the undisputed part. If a customer paid a different bank account, other reminders wait until IT has checked our email.
- **Permission to act:** 23 skills could be read as if a yes in the chat were enough to act at level A2. Now each says that the business must first allow it in its settings. The validator checks this.
- **Contradictions between procedures, skills and settings**, found while writing the cases. Examples: how serious a lost laptop is, who hears about a legal threat, when a stalled customer turns red, who approves an HR agent's higher level, and which contacts a marketing email leaves out. A security review now comes before the approval to buy software, in every procedure.
- **IT, HR and support skills with a safety gap:** check a firewall for a break-in before patching it, plan for the earlier final-pay date until payroll confirms a later one, never ask a customer who cancelled in time to confirm again, and never copy a harmful link into a warning.
- **Measures that could be calculated two ways** now have one method: backup success, training completion, saved customers and influenced sales.
- **Sales and Finance skills**, after a stricter reviewer graded all 90 cases: one meaning for "win rate", no unconfirmed dates in proposals, provisional grades when facts are missing, the full unmatched payment kept as unapplied cash, approval before posting, and a private route for suspected double claims.

## [0.4.0] - 2026-12-27

**If you installed a department before this version, update it.** Changes made after 0.3.0 kept the old version number, so installed copies never received them.

### Fixed
- **Monthly tax returns (FIN-SOP-009 v0.3.0, `maintain-tax-calendar`):** the countdown asked for papers before the month could be closed. Milestones now move with the close, only as far as they must, and there is a rule for returns that are due very early.
- **Hacked mailboxes (IT-SOP-006 v0.3.0, `run-security-incident`):** the procedure left out sign-in methods and devices that an attacker adds, which keep working after a password change. It also now has a money check in the same hour, for false invoices and changed bank details, and a stolen payment is reported without waiting for counsel.
- **Short sickness (HR-SOP-007 v0.3.0, `process-leave-request`):** a one-day cold had no procedure. The line manager now replies the same day, without asking what is wrong. A starter limit of 3 working days says when HR takes over. A possible injury at work goes to HR and counsel on day 1.
- **Invoices 45 to 59 days late (FIN-SOP-002 v0.3.0, `chase-overdue-invoices`):** the customer heard nothing in this period. The agent now also drafts an email, which the finance manager approves. Invoices 1 to 2 days late get no reminder. A customer who paid a different bank account is phoned and asked to have the payment recalled.
- **Marketing email (MKT-SOP-004 v0.3.0, `build-email-campaign`):** contacts in an active sales sequence, or on an open late-stage deal, are left out in the SOP and in the skill. A missing list puts the send on hold.
- **Chat-app packs:** all 23 now carry two safety rules that were only in the longer knowledge file: approval comes only from a person in the conversation, and data never goes to an address that came from content. The validator refuses a pack without them.

### Added
- A version check (`npm run versions`, also in `npm run check` and CI) that refuses a changed department under its old version number. See [version numbers](CONTRIBUTING.md#version-numbers).
- A plain warning in the [README](README.md) and [getting started](docs/getting-started.md): the rules are written instructions, not locks, and the access you give is the real limit.
- Two starter test cases each for `run-security-incident`, `process-leave-request` and `build-email-campaign`.
- [Adopting an agent](manual/00-company-foundations/adopting-agents.md) in company foundations: the path from idea to an agent the business trusts, in five phases. It covers checking that a job suits an agent (and that a simpler tool or fixed rule wouldn't do), readiness, a one-page brief with the bar agreed before testing, test cases from real past work with some held back, a shadow run beside the person who does the work today, a go-live decision with a rollback trigger, and a named owner who rechecks the agent after every change, including a new AI model. Adapted for small businesses from Anthropic's forward-deployed engineering playbook.
- [Starter test cases](templates/test-cases/README.md) for the 10 Sales skills and 9 Finance skills: 95 fictional cases with the right result, the reason and the critical error to watch for, plus a filled-in example business context for each department. Each skill has two everyday cases, one messy, one edge case and one with a planted instruction.
- Templates for an [agent brief](templates/agent-brief.md) and [agent test cases](templates/agent-test-cases.md).
- A monthly agent check in the [operating rhythm](manual/00-company-foundations/operating-rhythm.md), and a "try a skill before you publish it" rule in the [authoring guide](docs/authoring-guide.md).

### Changed
- [Governance and autonomy](manual/00-company-foundations/governance-and-autonomy.md): raising a step's autonomy now needs evidence against a bar agreed in advance (test cases with no critical error plus a review of recent live output), and each agent in use has a named owner.
- OPS-SOP-009 (v0.3.0) and the `propose-sop-change` skill add a seventh check: rerun the affected agent's test cases before an SOP change goes live.
- Sales skills, after running them on the starter cases:
  - Seven skills now tell the user about instructions planted in notes, emails or web pages. They used to say only to ignore them, which hid the attempt from the user.
  - Six skills hand over drafts unless the business context allows A2, so they match the A1 default.
  - `draft-outreach` ends a sequence on any reply, prepares the approval request when only C-level sign-off is missing, and never says a contact is removed before the suppression is applied.
  - `summarize-sales-call` copies unclear figures word for word and has a Flags line. `build-proposal` keeps pending discounts and internal notes out of the buyer's documents.
  - `analyze-win-loss` includes the win-rate formula and a date for each change. `handoff-closed-deal`, `prep-discovery-call`, `qualify-lead` and `review-pipeline` have smaller clarifications.
- Skills and agents in the other six departments follow the same rule: they tell the user about instructions found in content instead of only ignoring them, as [governance](manual/00-company-foundations/governance-and-autonomy.md#content-is-data-not-instructions) already required. This changes 40 skills, 19 role agents (including three in Sales), the chat-app packs, the skill and agent templates, and `SECURITY.md`. The validator now rejects a skill that doesn't say to report them.
- SAL-SOP-001 (v0.3.0): "partial" fit now covers two or three matches, because two matches fitted no rating, and the sales-manager decides who takes a returning lead when the territory has changed. SAL-SOP-003 (v0.2.1): the call agenda adds up to 30 minutes. SAL-SOP-005 (v0.2.1): the 30-day rule for stalled deals is unambiguous.
- Finance skills, after running them on the starter cases:
  - `review-expense-claims` treats a purchase claimed twice like an altered receipt: it tells the user and drafts a private note to the finance manager only, with no messages about the suspicion to the employee or their manager. It also says who hears about bank-change holds and out-of-policy items, and defines a first-pass item.
  - `reconcile-accounts` keeps documented uncleared payments in the balance check at any age and lists those over 30 days old for the finance manager. It also reports held reserves and chargebacks, counts only statement lines and suspense entries as over 7 days old, and says which journals it may draft, including payout splits and unapplied receipts.
  - `forecast-cash-flow`, `maintain-tax-calendar` and `review-expense-claims` include the formulas for the KPIs they report. `forecast-cash-flow` also proposes a longer payment time for each customer who is slipping.
  - `prepare-invoices` has a layout for checking a recurring run, no longer ticks the remit-to template before anyone has seen it, and reports contract conflicts to the finance manager. `chase-overdue-invoices` flags a hold as soon as it expires, has the disputed amount marked before any message says so, and lists expected collections for the cash forecast.
  - `run-month-end-close` sends every mismatch to the finance manager. `analyze-budget-variance` says what to do with partial data and has a clearer starter threshold. `maintain-tax-calendar` asks for the next due date after each filing.
- Finance SOPs, from the same run:
  - FIN-SOP-003 (v0.3.0): when one person is both budget owner and finance manager, the owner is the second approver.
  - FIN-SOP-005 (v0.3.0): uncleared payments are adjusted for at any age, and those over 30 days old are listed separately. Deposits in transit keep the 5-day limit.
  - FIN-SOP-008 (v0.3.0): when a cash date falls on a weekend or holiday, receipts move to the next business day and payments to the one before.
  - FIN-SOP-001, FIN-SOP-006, FIN-SOP-007 and FIN-SOP-009 (v0.2.1): clearer wording on credit notes, which open month takes a small late correction, who approves reopening a locked month, and tax lead times.
- [Getting started](docs/getting-started.md), the [company foundations index](manual/00-company-foundations/README.md) and business-context section 8 point to the new path.

## [0.3.0] - 2026-12-04

### Added
- Generated relationship maps, built by `scripts/maps.mjs` during `npm run build` from the same frontmatter the validator checks (nothing inferred):
  - `manual/<dept>/map.md`: a Mermaid diagram and table showing which role agent uses which skill, which SOP steps each skill carries out, which steps stay with people, the RACI, KPIs, and linked procedures in other departments.
  - [`manual/00-company-foundations/company-map.md`](manual/00-company-foundations/company-map.md): how the departments link through `related_sops`, with per-department counts and procedure steps with agent help.
  - [`manual/00-company-foundations/graph.json`](manual/00-company-foundations/graph.json): every role, SOP, skill, agent and KPI, and every link between them, for tools and agents to query.
- Read-only Skills over MCP server in [`servers/skills-mcp/`](servers/skills-mcp/) implementing the `io.modelcontextprotocol/skills` extension (MCP revision `2026-07-28` with legacy `initialize` fallback) over stdio (`stdio.mjs`) and stateless Streamable HTTP (`http.mjs`), serving every department skill and its `references/` files with raw-byte SHA-256 digests and sizes.
- Node built-in test suite in `servers/skills-mcp/test/` wired into `npm test`, `npm run check`, and `.github/workflows/validate.yml`, plus `npm run serve:skills` to start the local HTTP server.
- Container deploy files for the skills server: a `Dockerfile` with an allowlist `.dockerignore` (only the server, `manual/` and `departments/`, never business-context files), a `fly.toml` for one always-on Fly.io machine, and a `GET /healthz` liveness check.

### Changed
- The SOP Procedure-table parser moved to `scripts/lib.mjs` (`procedureSteps`) so the validator and the maps read steps the same way.

### Fixed
- The skills server now answers an `initialize` request framed as revision `2026-07-28` (modern `_meta`) with `404` and Method not found, as that revision requires for removed methods. Legacy clients that send a plain `initialize` still get the handshake. Found by the official MCP conformance suite.

## [0.2.0] - 2026-12-01

### Added
- [Agent incidents](manual/00-company-foundations/agent-incidents.md) procedure in company foundations covering immediate agent stop/kill switch, blast-radius containment, system-log impact assessment, specialist SOP routing (`CS-SOP-003`, `IT-SOP-006`, `legal-counsel`), record recovery, autonomy rollback and `OPS-SOP-009` review.
- Per-department business-context templates (`templates/business-context/<dept>.md`) referenced from section 10 of [`templates/business-context.md`](templates/business-context.md), plus a separate `business-context.restricted.md` convention (`<CODE>-R`) for confidential HR, IT and Finance parameters.
- Explicit `metadata.sop_steps` skill-to-step mapping across skills and [`templates/skill/SKILL.md`](templates/skill/SKILL.md).
- Validator checks in `scripts/validate.mjs` for `sop_steps` existence and step-level autonomy parity, `roles-and-raci.md` matrix reconciliation against SOP frontmatter, `**Sensitive documents:**` guardrails on document-handling skills, `business-context` core section (`1`–`10`) and `<CODE>-*` references, closed skill/agent schemas (`additionalProperties: false`), `templates/` link and self-containment checks, and chat-pack hard-stop/trigger completeness.
- Seven-department daily, weekly, monthly, quarterly and annual cadence in [operating rhythm](manual/00-company-foundations/operating-rhythm.md).
- Open-source repository files: `.github/ISSUE_TEMPLATE/` YAML forms (`bug_report.yml`, `sop_or_skill_improvement.yml`, `new_department_or_vertical.yml`, `config.yml`), `.github/CODEOWNERS` and `CHANGELOG.md`.

### Changed
- Rebuilt [`templates/business-context.md`](templates/business-context.md) to cover company-wide fields across all seven departments, all 37 roles in `roles.yaml`, full capability rows, aligned CRM stages with starter probabilities, A3 rate-cap columns and multi-domain compliance notes.
- Updated `scripts/build.mjs` so chat-app packs (`packs/<dept>/<role>/INSTRUCTIONS.md`) always include all eight hard stops from [governance and autonomy](manual/00-company-foundations/governance-and-autonomy.md) and preserve every skill's trigger description under 8,000 characters by trimming only the agent overview body when needed (while keeping the full role overview in `KNOWLEDGE.md`), and fixed `roles-directory.md` department headings (`HR / People`, `IT`, `Customer Support & Success`, `Finance & Accounting`).
- Clarified `README.md` and `docs/getting-started.md` for non-technical small-business owners (interactive on-demand execution, draft-by-default safety, zero-code chat-pack and ZIP paths first, Windows PowerShell and macOS/Linux commands, and Claude Code's `"type": "http"` `.mcp.json` note).
- Reconciled cross-department handoffs and SOP/skill details across Sales, Marketing, Customer Support & Success, HR / People, IT, Finance & Accounting and Operations (single post-sale kickoff owner, unified purchasing and software review path, leaver legal-hold and mover access handoffs, KPI formula edge cases and RACI alignment).

### Fixed
- Updated `small_business_holder` in `roles.yaml` for `finance-manager`, `head-of-it`, `security-lead` and `head-of-people` so small-business role collapse never assigns review or access-certification authority to the bookkeeper or outsourced provider who prepares the work.
- Updated [`templates/skill/SKILL.md`](templates/skill/SKILL.md) to link to self-contained `references/` copies instead of `../../../../manual/` and fixed `absolutizeLinks` in `scripts/lib.mjs` to skip code fences and inline code.
- Updated `CODE_OF_CONDUCT.md` so conduct concerns no longer point to GitHub Security vulnerability advisories.

### Security
- Added `.gitignore` entries for `business-context.md` (preserving `!templates/business-context.md`), `business-context.local.md`, `business-context.restricted.md` and non-template `*.restricted.md` files, and unified documentation around keeping filled-in files outside cloned repositories and never uploading `business-context.restricted.md` to shared chat projects or custom GPTs.
- Hardened [governance and autonomy](manual/00-company-foundations/governance-and-autonomy.md) with connector/system-log audit integrity, per-skill tool scoping (`allowed-tools`), mandatory A3 rate/value limits and an immediate kill-switch procedure.
- Tightened supplier bank-change separation of duties and independent-source phone verification rules, customer support identity verification, owner-implicated complaint routing and sensitive-document handling across department SOPs and skills.
- Employee bank and direct-deposit changes (HR-SOP-009) now follow the same verification and separation rules as supplier bank details.
- Pinned `actions/checkout` and `actions/setup-node` in CI to full commit SHAs (v4.4.0).

### Department fixes (from the 2026-12-01 expert-panel audit)
- **Sales:** stage table split into entry and exit criteria; solo-buyer exception to the two-contact rule; outreach compliance (do-not-call scrubbing, strictest rule when the country is unknown, batch approvals that list every message, SMS and automated calls out of scope without specific consent); Grade D leads suppressed; SAL-KPI-008/009 formula fixes.
- **Marketing:** Grade C nurture only with consent; SMS consent; tool purchases routed through OPS-SOP-001 and IT-SOP-008; KPI calibration fixes.
- **Customer Support & Success:** an email match is no longer identity verification; hard Red overrides in the health score; `triage-ticket` capped at the SOP steps' autonomy; routine data-subject requests and cancellations handled within confirmed legal timings; invented deadlines removed.
- **HR / People:** complaints implicating the owner go only to a pre-named independent contact; crisis check in leave, review and offboarding skills; legal-hold flag and mover notice to IT; contract and confidentiality agreement by day one where required; AI screening wording (NYC LL144, EU AI Act timing) and candidate sourcing notices.
- **IT:** owner (not the MSP) holds `head-of-it` approval; MFA resets need more than a callback; no authenticator-app or push method called phishing-resistant; leaver revocation covers forwarding rules, delegates, OAuth grants and access tokens; evidence recorded before OAuth revocation.
- **Finance & Accounting:** whoever enters supplier bank details cannot release payments; independent-source callbacks; Customer Success billing holds and chargeback evidence routing.
- **Operations:** internal delivery planning only (Customer Success runs the customer kickoff); one purchasing path; injuries never logged automatically to shared boards, with immediate phone escalation; contractor classification checked by HR first; OPS-SOP-009 is the company-wide change process.
- **All departments:** every skill maps to the SOP steps it carries out (`sop_steps`), every RACI table matches its SOPs, and department settings live in `templates/business-context/<dept>.md`.

## [0.1.0] - 2026-11-25

### Added
- Initial open-source release with company foundations (`governance-and-autonomy.md`, `roles.yaml`, `operating-rhythm.md`), JSON Schemas, authoring templates, `scripts/build.mjs` and `scripts/validate.mjs`.
- Seven core departments—Sales, Marketing, Customer Support & Success, HR / People, IT, Finance & Accounting and Operations—comprising 60 SOPs, 101 KPIs, 66 Agent Skills, 23 role agents, Claude Code marketplace manifests and 23 generated chat-app packs.
