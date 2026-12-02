# Architecture

## The idea in one picture

```mermaid
flowchart LR
  BC[business-context.md<br/>company + dept settings] --> S
  subgraph Manual["manual/ (source of truth for *how*)"]
    G[Governance, hard stops<br/>& agent incidents]
    R[Roles & RACI]
    SOP[SOPs]
    K[KPIs]
  end
  subgraph Plugin["departments/&lt;dept&gt;/ (Agent Plugin)"]
    S[Skills<br/>SKILL.md]
    A[Role agents<br/>agents/*.md]
    M[Connectors<br/>mcp.json]
  end
  SOP -- "carried out by" --> S
  G -- "limits" --> S
  K -- "measured by" --> S
  R -- "maps to" --> A
  A -- "uses" --> S
  S -- "reads/writes via" --> M
  Plugin -- "npm run build" --> CC[Claude Code adapter]
  Plugin -- "npm run build" --> P[Chat packs<br/>packs/*.md]
```

- **The manual** says *how the business works*: who owns what, the steps, the approval points and the measures.
- **The business context files** say *what this particular business is*: `business-context.md` holds company-wide facts and non-restricted department settings (`templates/business-context/<dept>.md`), while `business-context.restricted.md` holds role-restricted values (`<CODE>-R`).
- **Skills** carry out specific steps of an SOP (`metadata.sop_steps`), reading both.
- **Role agents** match the roles in the RACI and coordinate the skills that role owns.
- **Connectors** (MCP servers) let skills read and write real systems, with system-of-record logs serving as the authoritative audit trail. Connectors are optional.

## Formats and why

| Piece | Format | Standard |
|---|---|---|
| Skill | `skills/<name>/SKILL.md`, YAML frontmatter (`name`, `description`, `metadata`) + Markdown | [Agent Skills](https://agentskills.io) ([schema](../schemas/skill.schema.json)) |
| Plugin manifest | `plugin.json` at the plugin root | [Agent Plugins 1.0](https://agent-plugins.org) |
| Connectors | `mcp.example.json` at the plugin root. Copy the servers you use into `mcp.json`. None ship switched on, because the tools are each business's choice | Agent Plugins 1.0 / [MCP](https://modelcontextprotocol.io) |
| Role agent | `agents/<role>.md`, YAML frontmatter (`name`, `description`, `skills`) + Markdown | Claude Code subagent format ([schema](../schemas/agent.schema.json)). Readable as plain instructions anywhere |
| SOP | `manual/<dept>/sops/<ID>-<slug>.md`, YAML frontmatter + Markdown | This repo ([schema](../schemas/sop.schema.json)) |
| KPI | `manual/<dept>/kpis.yaml` | This repo ([schema](../schemas/kpi.schema.json)) |
| Roles | `manual/00-company-foundations/roles.yaml` | This repo ([schema](../schemas/roles.schema.json)) |

Agent Skills and Agent Plugins are open standards supported by most agent tools, so the source files are written once in those formats. `npm run build` then produces what each tool expects:

| Output | Path | For |
|---|---|---|
| Claude Code plugin manifest | `departments/<dept>/.claude-plugin/plugin.json` | Claude Code |
| Marketplace | `.claude-plugin/marketplace.json` | `claude plugin marketplace add` |
| Skill references | `departments/<dept>/skills/<skill>/references/` | Every tool: the SOP and governance text bundled with each skill, so a skill installed on its own still has its procedure |
| Chat packs | `packs/<dept>/<role>/INSTRUCTIONS.md` + `KNOWLEDGE.md` | Claude Projects, custom GPTs, Copilot agents: instructions under 8,000 characters (preserving all skill triggers and all eight hard stops), plus a knowledge file with the role overview, skills and full SOPs |
| Roles directory | `manual/00-company-foundations/roles-directory.md` | People reading the manual |
| KPI tables | `manual/<dept>/kpis.md` | People reading the manual |
| Department maps | `manual/<dept>/map.md` | People reading the manual: which agent uses which skill, which SOP steps each skill carries out, which steps stay with people, and linked procedures in other departments (Mermaid diagram plus table) |
| Company map | `manual/00-company-foundations/company-map.md` | People reading the manual: how departments link through `related_sops`, with per-department counts |
| Relationship graph | `manual/00-company-foundations/graph.json` | Tools and agents: every role, SOP, skill, agent and KPI as a node, and every RACI, KPI, `related_sops`, `sop_steps` and agent-skill link as an edge. Built only from explicit fields, nothing inferred |

### Skills over MCP server

[`servers/skills-mcp/`](../servers/skills-mcp/) is a read-only, stateless MCP server implementing the Skills extension (`io.modelcontextprotocol/skills`, MCP revision `2026-07-28`, with legacy `initialize` fallback) over stdio and Streamable HTTP. It generates no files during `npm run build`; instead, it reads the built `departments/<dept>/skills/<skill>/` folders (`SKILL.md` and `references/`) once at startup, computes per-file SHA-256 digests and raw byte sizes, and serves `server/discover`, `skills/list`, `skills/get`, `resources/list`, `resources/templates/list` and `resources/read` from memory.

## Traceability rules (enforced by `npm run validate`)

- All five frontmatter/YAML schemas (`sop`, `kpi`, `roles`, `skill`, `agent`) are closed (`additionalProperties: false`).
- Every skill's `metadata.sop` points to existing SOP(s), each SOP lists the skill back, `metadata.sop_steps` maps valid Procedure step numbers, and `metadata.autonomy` equals the highest autonomy among those listed steps (never exceeding the SOP's `max_autonomy`).
- Every SOP's RACI roles exist in `roles.yaml`, every step-table role is in `raci`, and `manual/<dept>/roles-and-raci.md` reconciles with each SOP's frontmatter `raci`.
- Skills at `A2`/`A3` carry the `**Approvals:**` guardrail, and skills with `documents` capability carry the `**Sensitive documents:**` guardrail.
- `business-context` core section (`1`–`10`) and department `<CODE>-*` references resolve, chat packs stay under 8,000 characters with all eight hard stops and all skill triggers intact, and relative Markdown links and anchors resolve across the repo (including `templates/`).

## Vertical overlays (planned)

`verticals/<industry>/` will hold an `overlay.yaml` that declares which department SOPs it extends or replaces, plus its own SOPs, KPIs and skills (for example `verticals/healthcare/` adds HIPAA handling to the HR and IT SOPs). A department plugin stays usable without any overlay.
