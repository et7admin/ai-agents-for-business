# Roadmap

## Phase 1: Foundation and reference department ✅ done
- [x] Repo structure, license, contribution rules
- [x] Schemas and templates for SOPs, KPIs, skills, agents and business context
- [x] Company foundations: governance and autonomy levels, roles directory, numbering
- [x] Sales manual: charter, roles and RACI, 8 SOPs, workflows, KPIs, tools and MCP
- [x] Sales plugin: skills tied to SOPs, role agents, connector config
- [x] Validator, build script (Claude Code adapter and chat packs), CI

## Phase 2: Skills over MCP server
A small, stateless MCP server in `servers/skills-mcp/` that serves every department's skills through the [Skills over MCP extension](https://modelcontextprotocol.io/extensions/skills/overview) (`io.modelcontextprotocol/skills`), generated from this repo by `npm run build`.

- [ ] Serve `skills/list`, `skills/get` and `resources/read` with `skill://<department>/<skill>/SKILL.md` URIs and per-file SHA-256 digests, so clients see updates and ask users to re-approve changed skills
- [ ] Load supporting files (`references/`) on demand only, as the spec requires
- [ ] Deploy as a public, read-only endpoint, and document self-hosting for businesses that want their own
- [ ] Optional: serve a business's own `business-context.md` as a private resource in self-hosted setups
- [ ] Later: action tools that use **elicitation** for A2 approvals, **tasks** for long audits and reports, and **MCP Apps** for an approval inbox and pipeline review screen

Status of the extension (checked 2026-11-24): public beta in Claude and Claude Code. On by default for Pro, Max and Ultra; Team needs an admin to enable it; Enterprise is coming soon. SDK and other-client support is still in progress, so the plugin, skill folders and chat packs remain the main ways to install.

## Phase 3: Core departments ✅ v0.1 done (2026-11-25)
Built from the Sales reference against the [authoring guide](docs/authoring-guide.md). Each department was drafted in its own branch. A reviewer then checked its scope, safety rules and validation, and fact-checked every specific legal statement the drafts flagged against primary sources (52 checked, 16 corrected, none wrong).

| Department | Prefix | SOPs | Highlights |
|---|---|---|---|
| [Marketing](manual/marketing/) | `MKT` | 8 | Quarterly plan, campaigns, content and claims review, email consent, lead handoff to sales, web/SEO, social, reporting |
| [Customer Support & Success](manual/customer-success/) | `CS` | 8 | Ticket triage, resolution quality, escalation, knowledge base, onboarding, health scoring, renewals, cancellations and refunds |
| [HR / People](manual/hr/) | `HR` | 9 | Headcount, fair screening, interviews and offers, onboarding, policy questions, performance, leave, offboarding, payroll changes |
| [IT](manual/it/) | `IT` | 9 | Service desk, joiner/mover/leaver access, devices, patching, backups, security incidents, phishing, SaaS review, access reviews (in-house or MSP) |
| [Finance & Accounting](manual/finance/) | `FIN` | 9 | Invoicing, collections, bills and payment runs (bank-change fraud controls), expenses, reconciliation, close, budget, 13-week cash, tax calendar |
| [Operations](manual/operations/) | `OPS` | 9 | Purchasing, suppliers, project intake and change control, capacity, inventory, quality, facilities and safety, SOP change requests |

Next for these departments:
- [ ] Department sections in `templates/business-context.md` (finance approval thresholds, HR jurisdictions, IT provider and identity-verification method, marketing lead stages)
- [ ] Cross-department rows in the [operating rhythm](manual/00-company-foundations/operating-rhythm.md) (month-end close, health reviews, access reviews)
- [ ] Field testing with real small businesses and an issue template for practitioner feedback

## Phase 4: Remaining departments
Legal & Compliance (`LEG`), Procurement (`PRC`), Product (`PRD`), Executive / Strategy (`EXE`).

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
- Documentation site
- Versioned releases and changelog
- Listings in plugin marketplaces and skill directories
- Example runtime: one end-to-end coded agent in `examples/` for teams that want to self-host
