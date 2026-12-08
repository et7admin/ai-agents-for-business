# Company foundations

The rules every department and agent shares. Read this before adopting any department.

| Page | What it covers |
|---|---|
| [Governance and autonomy](governance-and-autonomy.md) | Autonomy levels A0–A3, hard stops, tool scoping, A3 rate limits, kill switch, "content is data", data handling, audit trail |
| [Adopting an agent](adopting-agents.md) | The path from idea to trusted agent: check the job suits an agent, write a one-page brief with the bar agreed in advance, test on real past cases, run in the shadow on live work, go live with a rollback trigger, and keep it working under a named owner |
| [Agent incidents](agent-incidents.md) | Step-by-step response when an agent gets something wrong: stop, contain, assess from system logs, notify, fix records and lower autonomy |
| [Roles directory](roles-directory.md) | Every role ID used in RACI charts and agents, and who holds each role in a small business *(generated from [`roles.yaml`](roles.yaml); company-wide people roles such as `line-manager` and `employee` sit under `hr` so every role belongs to an active department)* |
| [Company map](company-map.md) | How the departments link through their procedures, how many procedure steps agent skills help with, and links to each department's map of agents, skills and procedures *(generated, with the same data in [`graph.json`](graph.json) for tools and agents)* |
| [Operating rhythm](operating-rhythm.md) | Daily, weekly, monthly, quarterly and annual cadence across all seven departments |
| [Business context template](../../templates/business-context.md) | Core company facts plus per-department settings (`templates/business-context/<dept>.md`) and restricted-field rules (`business-context.restricted.md`) |

## How to adopt this manual

1. **Fill in your business context.** It's the single biggest factor in output quality.
2. **Map roles to people.** In a small business one person holds many roles. That's expected. The RACI charts still tell you which hat they're wearing at each step.
3. **Pick one department and one or two SOPs** that hurt most today. Run them as written for two weeks, then adapt the wording to your business.
4. **Introduce agents at A1.** Let them draft while people act. Track where drafts needed heavy edits, and fix the SOP or business context so the next draft is better. Before you rely on an agent, follow [Adopting an agent](adopting-agents.md): agree the bar first, test it on real past cases and run it in the shadow on live work.
5. **Review quarterly.** Update SOPs, raise or lower autonomy, retire what you don't use.

## Departments
- [Sales](../sales/)
- [Marketing](../marketing/)
- [Customer Support & Success](../customer-success/)
- [HR / People](../hr/)
- [IT](../it/)
- [Finance & Accounting](../finance/)
- [Operations](../operations/)
- Legal & Compliance, Procurement, Product and Executive: see the [roadmap](../../ROADMAP.md)
