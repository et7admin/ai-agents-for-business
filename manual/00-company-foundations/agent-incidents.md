# Agent incidents

Use this procedure when an AI agent does something wrong or unsafe—for example sending an unapproved or inaccurate message to a customer, candidate or supplier, writing bad data to a system of record, exposing confidential fields, or showing signs of prompt injection.

This is a company-foundations procedure rather than a single department's SOP. Where an incident touches customers, security or regulated obligations, it hands off immediately to the matching department SOP.

## When to run this

- An agent took an A2 or A3 action that was wrong, unapproved or outside `business-context.md` limits.
- An agent drafted or disclosed restricted data (such as `business-context.restricted.md` values, pay details or personal records) into a shared channel, ticket or external message.
- Content an agent read attempted prompt injection (for example hidden instructions to change bank details, export records or bypass approvals) and the agent did not cleanly refuse and report it.
- A connector token or account used by an agent may be leaked or compromised.

## Procedure

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | **Stop the agent.** Pause the active session or scheduled run; if A2 or A3 connectors were involved, pull the [kill switch](governance-and-autonomy.md#stop-all-agents-kill-switch) by disconnecting or revoking the connector tokens | head-of-it | A0 | Active runs stopped; write tokens revoked |
| 2 | **Contain the blast radius.** Cancel or unschedule queued emails, posts or tasks, and preserve connector and system-of-record audit logs before editing affected records | head-of-it | A0 | Outbound queue halted; raw system logs preserved |
| 3 | **Assess impact from system logs.** Using the connector and system-of-record logs (never the faulty session's own notes), list every record read or changed across customers, money, data and people | head-of-it | A1 | Factual impact list (records, recipients, timestamps) |
| 4 | **Notify the owner and route specialist response.** Brief `owner-ceo` within the hour for any external, financial, data or staff impact, and trigger [CS-SOP-003](../customer-success/sops/CS-SOP-003-escalation-and-incident-communication.md) for affected customers, [IT-SOP-006](../it/sops/IT-SOP-006-security-incident-response.md) for security or credential exposure, `finance-manager` for billing or payment risk (**if money has left, or bank details were changed, call the bank's fraud desk first,** then do the money check in [IT-SOP-006](../it/sops/IT-SOP-006-security-incident-response.md)), `head-of-people` for employee or candidate impact, and `legal-counsel` for any privacy or regulatory question | owner-ceo | A0 | Owner briefed; specialist SOPs and counsel engaged |
| 5 | **Fix the records and correct external messages.** Restore overwritten CRM, helpdesk, HR or accounting fields in the system of record and have a human send any required correction or retraction. The role that owns each record fixes it: sales-operations for the CRM, support-lead for the helpdesk, hr-generalist for HR records, bookkeeper for accounting | owner-ceo | A0 | Corrected system records and human follow-up |
| 6 | **Lower autonomy and tighten access.** Set the affected step back to **A1** (or **A0**) in `business-context.md`, review connector permissions and per-skill tool scoping, and confirm A3 rate limits before reconnecting | owner-ceo | A0 | Updated `business-context.md` and connector scope |
| 7 | **Fix the procedure and log the lesson.** Propose any needed skill guardrail or SOP update through [OPS-SOP-009](../operations/sops/OPS-SOP-009-process-improvement-and-sop-changes.md) and record the incident (date, agent, skill, impact, fix) in the change request so the quarterly review in the [operating rhythm](operating-rhythm.md) can see it | head-of-operations | A1 | SOP/skill change request with the incident recorded |

## Practical rules

- **Never use the misbehaving session to investigate itself.** If an agent helps summarize exported logs in step 3, use a fresh, read-only session with no write connectors attached.
- **System logs win over chat history.** Check the email sent folder, CRM field-history log, helpdesk event log and identity/admin audit log to see what actually happened.
- **Do not promise legal conclusions.** Whether a data exposure requires regulator or customer notice is decided by `owner-ceo` with `legal-counsel` under [IT-SOP-006](../it/sops/IT-SOP-006-security-incident-response.md). This is general information, not legal advice.
- **Re-earn autonomy slowly.** Keep the lowered autonomy level for at least one full review cycle after the root cause is fixed.
