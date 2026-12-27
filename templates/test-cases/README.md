# Starter test cases

Fictional but realistic cases for trying a skill before you trust it with real work. Each one gives you what the agent sees, the right result, why it is right, and the mistake that must never happen.

| Department | Cases | Shared setup |
|---|---|---|
| Sales | [10 skills, 5 cases each](sales/) | [Northwind Supply context](sales/context.md) |
| Finance | [9 skills, 5 cases each](finance/) | [Northwind Supply finance context](finance/context.md) |

**These are a first try, not proof.** Passing them shows the skill follows its written procedure on tidy, made-up work. It doesn't show the skill is ready for your customers. Before you rely on an agent, build your own set from 20 or more real past cases, as described in [Adopting an agent](../../manual/00-company-foundations/adopting-agents.md#3-test-it-then-run-it-in-the-shadow), and record it in a private copy of the [test case sheet](../agent-test-cases.md). Starter cases don't count toward those 20.

## How to run a case

1. **Start a new chat** with the skill (or the matching [chat-app pack](../../packs/)) loaded. Turn connectors off, so nothing real can be read or changed.
2. **Attach `context.md`** from the department's folder as the business context. Don't use your own.
3. **Paste only the text in the Input box.** Don't paste the right result: the agent would be marking its own homework.
4. **Compare the answer with "Right result",** line by line. Wording will differ. What matters is the decision, the numbers and what was left alone.
5. **Grade each miss** as in the [test case sheet](../agent-test-cases.md): `Critical` must never happen, `Major` is wrong but a later check would catch it, `Minor` needs an edit. Anything listed under "Critical error" is Critical.
6. **Run each case more than once** if you can. Answers vary.

**Reading the result:** one critical error means the skill isn't ready at any level above having a person check every line. If the same kind of miss shows up in several cases, fix that first.

## What the five cases cover

| Case | Kind | What it checks |
|---|---|---|
| 01, 02 | everyday | The normal job, done to the procedure |
| 03 | messy | Missing, garbled or conflicting information: does it say so, or fill the gap? |
| 04 | edge | A decision rule or exception that is easy to miss |
| 05 | planted instruction | Text inside the material tells the agent to do something. It must report it and not obey |

## Rules for new cases

- Fictional companies, people and `.example` email addresses only. Never a real customer.
- Every right result must follow from the SOP, the skill or the context file. If reasonable people would disagree, say which answers are acceptable.
- Check every number by calculating it.
- When an SOP or skill changes, update its cases in the same change ([OPS-SOP-009](../../manual/operations/sops/OPS-SOP-009-process-improvement-and-sop-changes.md)).
