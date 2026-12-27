## What and why

## What it touches
- SOPs / RACI:
- Skills / agents (`sop_steps` & autonomy):
- Business context (`templates/business-context/`):
- KPIs:

## Checklist
- [ ] `npm run check` (`build` + `validate`) passes locally with no uncommitted generated-file diffs
- [ ] Each department with changed files has a higher `version` in `departments/<dept>/plugin.json`
- [ ] Every SOP step is `A0`–`A3` (`<= max_autonomy`), `metadata.sop_steps` matches the skill's steps, and `metadata.autonomy` equals the highest listed step
- [ ] `manual/<dept>/roles-and-raci.md` matches SOP frontmatter `raci`
- [ ] No [hard stop](../manual/00-company-foundations/governance-and-autonomy.md#hard-stops) is automated
- [ ] Skills refer to capabilities, not products, include required `**Approvals:**` / `**Sensitive documents:**` guardrails, and work without a connector
- [ ] No real customer, personal or deal data, and no unverified statistics or legal claims
- [ ] New practices note where they come from (experience or a cited source)
