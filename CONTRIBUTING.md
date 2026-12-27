# Contributing

Thanks for helping. The most valuable contributions come from people who have actually run a function (sales, HR, IT, finance and so on) in a real business. Your judgment about what works is the point of this repo.

## Ways to contribute

- **Improve an SOP.** Fix a step that doesn't match how good teams work, add an exception, tighten a quality check.
- **Add a KPI** with a clear formula and data source.
- **Add or improve a skill** that carries out an existing SOP.
- **Build a new department** from the Sales reference (open an issue first so work isn't duplicated).
- **Propose a vertical overlay** for your industry.
- **Report a problem:** an agent instruction that's unsafe, vague or wrong (for security or prompt-injection vulnerabilities, follow [SECURITY.md](SECURITY.md) rather than opening a public issue).

## Ground rules

1. **Manual first.** A new skill must carry out an SOP. If the SOP doesn't exist, write it first, in the same pull request.
2. **Step-level autonomy parity.** Every SOP step has an autonomy level (`A0`–`A3`) at or below `max_autonomy`. Every skill declares `metadata.sop_steps` (for example `"FIN-SOP-003: 1-5, 7"`), sets `metadata.autonomy` to the highest autonomy among those listed steps, and never offers higher autonomy in prose than the SOP step allows. See [governance](manual/00-company-foundations/governance-and-autonomy.md).
3. **Never automate a hard stop** (signing or accepting terms, moving money, pricing outside policy, people decisions, legal/regulatory statements, irreversible deletion, changing access/security settings, or speaking in a new executive/press/investor/regulator channel). See [hard stops](manual/00-company-foundations/governance-and-autonomy.md#hard-stops).
4. **RACI parity.** Every role in an SOP's step table must appear in its frontmatter `raci`, and `manual/<dept>/roles-and-raci.md` must match each SOP's frontmatter `raci` (`**A**`, `**R**`, `**A / R**`, `C`, `I`).
5. **Business context and restricted data.** Core company fields live in `templates/business-context.md` (sections `1`–`10`) and department fields live in `templates/business-context/<dept>.md` (`<CODE>-N` and `<CODE>-A`). Confidential fields go under `<CODE>-R` for `business-context.restricted.md`—never in the shared file. Skills with `documents` capability must include the standard `**Sensitive documents:**` guardrail, and skills at `A2`/`A3` must include the standard `**Approvals:**` guardrail.
6. **Vendor-neutral.** Skills name capabilities ("the CRM", "the accounting system"), not products. Product-specific tips go in a department's `tools-and-mcp.md`.
7. **Works without connectors.** Each skill must describe what to do when no connector is available (ask the user to paste or upload).
8. **No real data or invented statistics.** Use fictional examples only (`Northwind Supply`, `Jordan Lee`). Starter KPI targets are labeled as starting points to calibrate, not industry benchmarks, unless a primary source is cited.
9. **Closed schemas and generated files.** All schemas enforce `additionalProperties: false`. Never hand-edit generated files: `departments/*/.claude-plugin/`, `departments/*/skills/*/references/`, `.claude-plugin/marketplace.json`, `packs/`, `manual/*/kpis.md`, `manual/*/map.md`, `manual/00-company-foundations/roles-directory.md`, `manual/00-company-foundations/company-map.md` and `manual/00-company-foundations/graph.json`. Run `npm run check` instead.

## Version numbers

Plugins compare version numbers to decide whether there is anything new. If you change a file in `departments/<dept>/` (including its generated copies), raise `version` in `departments/<dept>/plugin.json`, or people who already installed that department never receive the change. Use the last number for clearer wording, the middle one for a new or changed step or skill, and the first one for a change that breaks how people use it. `npm run check` and CI refuse a changed department under its old number.

## Workflow

```bash
npm install
npm run check      # builds, validates, checks version numbers and runs the tests
```

Open a pull request with:
- what you changed and why,
- which SOPs, skills, RACI rows, business-context sections and KPIs it touches,
- for new or changed SOPs, a short note on where the practice comes from (your experience, a cited source).

CI runs `npm run build`, checks that generated files have no uncommitted diffs, and runs `npm run validate`.

See the [authoring guide](docs/authoring-guide.md) for file formats, IDs and writing style.

## License

By contributing you agree that your contribution is licensed under the [MIT License](LICENSE).
