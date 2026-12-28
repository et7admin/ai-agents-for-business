# Roadmap

## Phase 1: Foundation and reference department ✅ done
- [x] Repo structure, license, contribution rules
- [x] Schemas and templates for SOPs, KPIs, skills, agents and business context
- [x] Company foundations: governance and autonomy levels, roles directory, numbering
- [x] Sales manual: charter, roles and RACI, 8 SOPs, workflows, KPIs, tools and MCP
- [x] Sales plugin: skills tied to SOPs, role agents, connector config
- [x] Validator, build script (Claude Code adapter and chat packs), CI

## Phase 2: Skills over MCP server
A small, stateless MCP server in `servers/skills-mcp/` that serves every department's skills through the [Skills over MCP extension](https://modelcontextprotocol.io/extensions/skills/overview) (`io.modelcontextprotocol/skills`). It reads the built skill folders at startup; see its [README](servers/skills-mcp/README.md).

- [x] Serve `skills/list`, `skills/get` and `resources/read` with `skill://<department>/<skill>/SKILL.md` URIs and per-file SHA-256 digests, so clients see updates and ask users to re-approve changed skills
- [x] Load supporting files (`references/`) on demand only, as the spec requires
- [x] Document local use and self-hosting for businesses that want their own
- [x] Pass the official MCP conformance suite (all 39 Skills-extension checks) and MCP Inspector skill and digest verification over HTTP and stdio
- [x] Container deploy files (`Dockerfile`, allowlist `.dockerignore`, `fly.toml`) and a `GET /healthz` check
- [ ] Deploy as a public, read-only endpoint
- [ ] Optional: serve a business's own `business-context.md` as a private resource in self-hosted setups
- [ ] Later: action tools that use **elicitation** for A2 approvals, **tasks** for long audits and reports, and **MCP Apps** for an approval inbox and pipeline review screen

Status of the extension (checked 2026-11-24): public beta in Claude and Claude Code. On by default for Pro, Max and Ultra; Team needs an admin to enable it; Enterprise is coming soon. SDK and other-client support is still in progress, so the plugin, skill folders and chat packs remain the main ways to install.

## Phase 3: Core departments and cross-department hardening ✅ v0.2 done (2026-12-01)
Built from the Sales reference against the [authoring guide](docs/authoring-guide.md), then audited across eight domain and safety panels with independent file-by-file verification and primary-source fact-checking where possible (see [CHANGELOG.md](CHANGELOG.md)).

| Department | Prefix | SOPs | Highlights |
|---|---|---|---|
| [Marketing](manual/marketing/) | `MKT` | 8 | Quarterly plan, campaigns, content and claims review, email consent, lead handoff to sales, web/SEO, social, reporting |
| [Customer Support & Success](manual/customer-success/) | `CS` | 8 | Ticket triage, resolution quality, escalation, knowledge base, onboarding, health scoring, renewals, cancellations and refunds |
| [HR / People](manual/hr/) | `HR` | 9 | Headcount, fair screening, interviews and offers, onboarding, policy questions, performance, leave, offboarding, payroll changes |
| [IT](manual/it/) | `IT` | 9 | Service desk, joiner/mover/leaver access, devices, patching, backups, security incidents, phishing, SaaS review, access reviews (in-house or MSP) |
| [Finance & Accounting](manual/finance/) | `FIN` | 9 | Invoicing, collections, bills and payment runs (bank-change fraud controls), expenses, reconciliation, close, budget, 13-week cash, tax calendar |
| [Operations](manual/operations/) | `OPS` | 9 | Purchasing, suppliers, project intake and change control, capacity, inventory, quality, facilities and safety, SOP change requests |

Closed in v0.2:
- [x] Core + per-department sections in [`templates/business-context.md`](templates/business-context.md) and `templates/business-context/<dept>.md`, with confidential fields separated into `business-context.restricted.md`
- [x] Cross-department daily, weekly, monthly, quarterly and annual rows in the [operating rhythm](manual/00-company-foundations/operating-rhythm.md)
- [x] Agent-governance hardening (system-log audit rule, tool scoping, A3 rate caps, kill switch and [agent incidents](manual/00-company-foundations/agent-incidents.md)), step-level validator checks, issue templates, `CODEOWNERS` and `CHANGELOG.md`

Next for these departments:
- [x] [Adopting an agent](manual/00-company-foundations/adopting-agents.md): the path from idea to trusted agent (fit check, agent brief with the bar agreed in advance, test cases from real work, shadow run, go-live with a rollback trigger, named owner), with [agent brief](templates/agent-brief.md) and [test case](templates/agent-test-cases.md) templates
- [x] [Starter test cases](templates/test-cases/README.md) for all 66 skills: fictional but realistic, with the right result and why, so a business can see the bar before building its own set from real work
- [x] [Chase late invoices in ten minutes](start-here/late-invoices.md): a one-page first try in a chat app for people who are new here
- [ ] Field testing with real small businesses and iterating from practitioner feedback

## Phase 4: Remaining departments
Legal & Compliance (`LEG`), Procurement (`PRC` — extending Operations' everyday purchasing and vendor onboarding in `OPS-SOP-001` and `OPS-SOP-002` with strategic sourcing, RFPs and contract lifecycle workflows for larger buyers), Product (`PRD`), Executive / Strategy (`EXE`).

## Phase 5: Vertical overlays
Overlays add or override SOPs, compliance rules, KPIs and tools for an industry without forking the departments. Candidates, ranked by demand and how much regulation they carry:

- Managed service providers and IT services
- Healthcare practices and clinics (HIPAA)
- Accounting and bookkeeping firms
- Law firms
- Real estate brokerages
- Construction and home-services trades
- E-commerce and retail
- Restaurants and hospitality
- Manufacturing and distribution
- Agencies and professional services

## Phase 6: Distribution
- [x] Changelog (`CHANGELOG.md`)
- [x] Tagged GitHub releases (`v0.1.0`, `v0.2.0`, `v0.3.0`, `v0.4.0` and `v0.5.0`)
- [ ] Automated release notes
- [x] Generated relationship maps (department maps, company map at [`manual/00-company-foundations/company-map.md`](manual/00-company-foundations/company-map.md) and `graph.json`) as the starting point for the documentation site *(v0.3.0)*
- [ ] Documentation site
- [ ] Listings in plugin marketplaces and skill directories
- [ ] Example runtime: one end-to-end coded agent in `examples/` for teams that want to self-host
