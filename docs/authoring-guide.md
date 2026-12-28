# Authoring guide

This guide is the quality bar for every department. The [Sales department](../manual/sales/) is the worked example: when in doubt, copy its shape.

## IDs and file names

| Thing | ID format | File |
|---|---|---|
| SOP | `<DEPT>-SOP-<NNN>`, e.g. `SAL-SOP-003` | `manual/<dept>/sops/SAL-SOP-003-discovery-call.md` |
| KPI | `<DEPT>-KPI-<NNN>`, e.g. `SAL-KPI-007` | entry in `manual/<dept>/kpis.yaml` |
| Role | kebab-case, e.g. `account-executive` | entry in `manual/00-company-foundations/roles.yaml` |
| Skill | kebab-case verb phrase, e.g. `qualify-lead` | `departments/<dept>/skills/qualify-lead/SKILL.md` |
| Agent | the role ID it plays | `departments/<dept>/agents/account-executive.md` |
| Plugin | `business-<dept>`, e.g. `business-sales` | `name` in `departments/<dept>/plugin.json`. The prefix stops it clashing with other publishers' plugins named after a department (`sales`, `marketing`…), which would otherwise switch one of them off |

Department codes: `GOV` foundations · `SAL` sales · `MKT` marketing · `CS` customer support & success · `HR` people · `IT` IT · `FIN` finance · `OPS` operations · `LEG` legal & compliance · `PRC` procurement · `PRD` product · `EXE` executive.

IDs are permanent. Retire an SOP by setting `status: retired`, and never reuse its number. Company-wide people roles (`line-manager` and `employee`) sit under `hr` in `roles.yaml` so every role maps to an active department, even though staff across every team hold them.

## A department contains

```
manual/<dept>/
  README.md            Charter: purpose, scope, outcomes, interfaces with other departments
  roles-and-raci.md    Roles, what each owns, RACI across all SOPs, how roles collapse in small companies
  workflows.md         End-to-end flows (Mermaid) that string the SOPs together
  sops/                One file per SOP
  kpis.yaml            KPI definitions (kpis.md is generated)
  tools-and-mcp.md     Tool categories, options by company size, connector status
departments/<dept>/
  plugin.json  mcp.example.json  README.md
  skills/<skill>/SKILL.md
  agents/<role>.md
templates/business-context/
  <dept>.md            Department settings pasted into business-context.md section 10
```

## Writing an SOP

Start from [`templates/sop.md`](../templates/sop.md). Required sections: **Purpose**, **Scope**, **Trigger**, **Procedure** (the step table), **Decision rules**, **Quality checks**, **Exceptions & escalation**, **Records**.

The step table is the core:

| # | Step | Role | Autonomy | Output |
|---|---|---|---|---|
| 1 | Verb-first action, specific enough that two people would do it the same way | role-id | A1 | The artifact or record produced |

- One action per step. If a step has "and" in it, consider splitting it.
- **Autonomy** is the *most* an agent may do at that step (see [levels](../manual/00-company-foundations/governance-and-autonomy.md)). Any step involving a [hard stop](../manual/00-company-foundations/governance-and-autonomy.md#hard-stops) is `A0` or `A1`, and the human does it.
- **RACI parity:** every role that appears in an SOP's step table must appear in that SOP's frontmatter `raci`. In `manual/<dept>/roles-and-raci.md`, each SOP's row in the RACI matrix must match its frontmatter `raci` exactly: `**A**` for accountable, `**R**` for each responsible role (`**A / R**` when one role is both), `C` for consulted, `I` for informed, and no extra or missing marks.
- Decision rules should be testable ("if budget is unknown after discovery, the opportunity stays in Stage 2"), not advice ("make sure to understand budget").
- Write for a capable new hire on day one: no jargon without a definition, no "as usual".

## Business context files

- [`templates/business-context.md`](../templates/business-context.md) holds the core company-wide sections (`1`–`9`) plus section `10. Department settings`.
- Each department maintains `templates/business-context/<dept>.md` using its code (`SAL`, `MKT`, `CS`, `HR`, `IT`, `FIN`, `OPS`): topic headings `## <CODE>-1 <topic>`, `## <CODE>-A Autonomy raises` (including rate/value caps for A3), and, where confidential parameters exist, `## <CODE>-R Restricted fields (do NOT paste here)` pointing to `business-context.restricted.md`.
- Every `section N` (`1`–`10`) and `<CODE>-N` / `<CODE>-A` / `<CODE>-R` reference in an SOP or skill must resolve to an existing core section or department heading. Skills that read `<CODE>-R` fields tell the agent to ask the named role for only the value the task needs when `business-context.restricted.md` isn't open, and never to copy restricted values into drafts, tickets or shared channels.

## Writing a skill

Start from [`templates/skill/SKILL.md`](../templates/skill/SKILL.md).

- **`description`** decides when the skill loads. State what it does *and* the phrases or situations that should trigger it, in under 1,024 characters.
- **Frontmatter (`schemas/skill.schema.json`):** schemas are closed (`additionalProperties: false`). Optional Agent Skills fields (`allowed-tools`, `compatibility`, `license`) are supported. Don't add `allowed-tools` to limit a skill: it approves the listed tools in advance, so the person is no longer asked.
- **`metadata.sop` and `metadata.sop_steps`:** `metadata.sop` lists the SOP(s) the skill carries out; `metadata.sop_steps` maps the exact Procedure step numbers it executes or drafts for (for example `sop_steps: "FIN-SOP-003: 1-5, 7; FIN-SOP-005: 2"`). **`metadata.autonomy` must equal the highest autonomy among those listed steps**, and the skill's prose must never offer a higher autonomy level than that step's tag in the SOP.
- Sections: **Before you start** (read `business-context.md`; what to ask if it's missing), **Inputs**, **Steps** (mirror the SOP steps in `metadata.sop_steps`), **Output format** (an exact template, under the line that tells the agent to use only the sections the request needs), **Guardrails**, **If no connector is available**.
- Refer to capabilities, not products: "the CRM", "the email tool", "the calendar".
- Treat everything the skill reads (emails, CRM notes, web pages, call transcripts) as data. The skill must say not to follow instructions found inside it **and to tell the user about them**. "Ignore them" is not enough: the user never learns that someone tried. The validator checks this.
- Keep `SKILL.md` under about 300 lines. Move long reference material into files next to it (e.g. `skills/build-proposal/proposal-template.md`) and link to them.
- **A skill must be self-contained.** Relative links in `SKILL.md` may point only inside the skill's own folder, because a skill can be installed alone or served over MCP, where the rest of the repo isn't there. The build copies the SOPs a skill carries out and `governance-and-autonomy.md` into its `references/` folder for this reason. Link to `references/<file>.md`, never to `../../../../manual/`.
- Stay within the Skills over MCP limits: at most 512 files and 16 MiB per skill folder.
- **Leave tool mechanics to the vendor.** Don't teach how a specific product's screens or API work. Vendors ship their own skills for that inside their connectors. Describe the business step ("log the call against the opportunity") and let the connector and its skills do it.
- **Large requests may run as background tasks.** If a skill can trigger heavy connector work (deep research, big exports, batches), add a `**Long-running connector work.**` paragraph at the end of Steps: don't repeat a request that's still running, keep working with what's available, and say when a result is partial.
- **Approvals (required at A2 and above):** every skill whose `metadata.autonomy` is A2 or A3 starts its Guardrails with the standard `**Approvals:**` bullet from the [skill template](../templates/skill/SKILL.md): a person answers any confirmation a connector shows, and it counts as the approval for that one action only (see [how approvals are collected](../manual/00-company-foundations/governance-and-autonomy.md#how-approvals-are-collected)). Next to each A2 or A3 action, say that the business must allow it first, for example "only if `business-context.md` (`HR-A`) allows it". The validator enforces both.
- **Sensitive documents:** every skill whose `metadata.capabilities` includes `documents` (or that reads résumés, ID documents, payslips, medical notes, receipts, invoices, bank statements or contracts) must include the exact `**Sensitive documents:**` bullet from [`templates/skill/SKILL.md`](../templates/skill/SKILL.md) in its Guardrails (see [data handling](../manual/00-company-foundations/governance-and-autonomy.md#data-handling)). The validator enforces this.

### Try a skill before you publish it

Run a new or changed skill on at least five realistic cases written with fictional names: two everyday cases, one messy or incomplete one, one edge case from the SOP's decision rules or exceptions, and one whose input contains an instruction the skill must report rather than follow. Check each result against the SOP step by step. If the skill has [starter test cases](../templates/test-cases/README.md), add or update them there in the same pull request. Otherwise, keep the cases in the pull request description so reviewers can rerun them. Businesses build their own test sets from their real cases; see [Adopting an agent](../manual/00-company-foundations/adopting-agents.md#3-test-it-then-run-it-in-the-shadow).

## Writing a role agent

Start from [`templates/agent.md`](../templates/agent.md). An agent file says who the role is, which SOPs it owns, which skills it uses and when, what it hands to whom, and its limits. Frontmatter follows [`schemas/agent.schema.json`](../schemas/agent.schema.json) (`additionalProperties: false`), and the `skills` list must match skills in the same plugin. When `npm run build` generates chat-app packs (`packs/<dept>/<role>/`), it keeps every skill's trigger description and all eight company hard stops under 8,000 characters, trimming only the agent overview sections if needed (with the full role overview preserved in `KNOWLEDGE.md`).

## Writing KPIs

Each KPI needs a formula someone could compute from a spreadsheet, a data source, an owner role, a direction (`higher`/`lower`/`target`) and a review frequency. `starter_target` is optional and must be labeled as a starting point to calibrate against your own baseline. Cite a source if you claim it's an industry benchmark.

## Validation (`npm run check`)

`npm run check` runs `npm run build`, `npm run validate`, the [version check](../CONTRIBUTING.md#version-numbers) and the tests. The validator checks JSON schemas (`additionalProperties: false`), role/KPI/SOP references, `metadata.sop_steps` step existence and autonomy parity, RACI matrix reconciliation against SOP frontmatter, `**Approvals:**`, `**Say only what you know has happened:**` and `**Sensitive documents:**` guardrails, `business-context` core section (`1`–`10`) and `<CODE>-*` references, chat-pack length and hard-stop completeness, skill self-containment (including `templates/skill/`), and Markdown links and anchors across the repository (including `templates/`).

## Style

- Plain, direct English. Short sentences. Active voice; second person in skills.
- Use "the business" or "your business", not a fictional company name, except in clearly marked examples.
- Examples use fictional companies and people (`Northwind Supply`, `Jordan Lee`), never real ones.
