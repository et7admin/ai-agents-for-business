# Agent test cases: <job name>

The real past cases you check an agent against before trusting it, and after every change. How to collect and use them is in [Adopting an agent](../manual/00-company-foundations/adopting-agents.md#3-test-it-then-run-it-in-the-shadow).

Keep this file with your private business files, never in a public repository. Store each case's input where your data rules allow (for example a restricted folder), remove what the task doesn't need, and refer to it here by its ID.

**Version:** v1 · frozen on ___ · cases ___ (of which held back ___)

## Rules

- **As it arrived:** the input is exactly what the agent will see. No tidying.
- **Real mix:** mostly everyday cases, plus awkward and known-hard ones, in roughly the proportions you see.
- **Reason, not just the answer:** say why the right result is right.
- **Hold back about one case in five** (`Held back` = yes). Don't use these while improving the setup. Check them before going live.
- **Freeze the version** while you work. New cases go into the next version.
- **Grade by cost of the mistake:** `Critical` = must never happen; `Major` = wrong, but caught by a later check; `Minor` = needs an edit.

## Cases

| ID | Kind (everyday / awkward / hard) | Input (where it is stored) | Right result | Why it is right | Critical error to watch for | Held back |
|---|---|---|---|---|---|---|
| T-01 | everyday | | | | | no |
| T-02 | awkward | | | | | no |
| T-03 | hard | | | | | yes |

## Runs

| Date | What changed since the last run | Test set version | Right | Critical | Major | Minor | Notes |
|---|---|---|---|---|---|---|---|
| | first run | v1 | / | | | | |

## Mistake groups (fix the most common first)

| Group (for example "skipped a check", "wrong source", "missed SOP rule") | Cases | Fix made (SOP, settings or skill) | Fixed in run |
|---|---|---|---|
| | | | |
