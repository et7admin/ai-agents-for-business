# Adopting an agent

This page is the path from "an agent could do this" to an agent the business trusts. It sits on top of [governance and autonomy](governance-and-autonomy.md): that page sets what an agent may do; this one sets how you check that it does it well before you rely on it.

Most of the work is not the agent. A skill from this manual can draft useful output on day one. What takes time is the work around it: access to the right systems, someone's time to check the output, and a clear answer to "how good is good enough?" Decide those things early and the rest goes quickly.

The path has five phases. In a small business one person may do all of them, and a phase may take an afternoon rather than weeks.

| Phase | What you decide | What you end with |
|---|---|---|
| [1. Pick](#1-pick-the-work) | Is this work right for an agent, and are you ready? | One job chosen, with an owner |
| [2. Design](#2-design-it-and-set-the-bar) | What the agent does, what stays with people, and what "good enough" means | A one-page agent brief, agreed before you start |
| [3. Test and shadow](#3-test-it-then-run-it-in-the-shadow) | Whether it meets the bar on real cases | Test results and a shadow run on live work |
| [4. Go live](#4-go-live) | Go or no-go, and when to roll back | A recorded decision and a rollback trigger |
| [5. Keep it working](#5-keep-it-working) | Who looks after it, and how you notice when it drifts | A named owner, a monthly check and a test set that grows |

Templates: [agent brief](../../templates/agent-brief.md) and [agent test cases](../../templates/agent-test-cases.md).

## 1. Pick the work

Start from the SOP that hurts most today, not from the most impressive demo. Then check the job in three steps.

### Rule out simpler tools first

An agent is the wrong tool when something simpler does the job:

- **A feature you already pay for.** Your CRM, helpdesk or accounting tool may already have the automation built in.
- **Fixed rules.** If every case follows the same rules once someone writes them down, use a formula, a template or an automation rule in your tools. A common mistake is building an agent for work that turns out to need no judgment.
- **A one-off question.** A single summary or rewrite is a chat, not an agent.

Most real procedures mix all three: a few fixed steps, some fetching and formatting, and a few judgment calls. Look at the SOP step by step. Keep the fixed steps as rules, and use the agent where judgment is needed.

### Check the job is agent-shaped

If the answer is yes, or mostly yes, to these questions, the job suits an agent.

**Can an agent do it well?**
- **Several steps or systems,** with some thinking needed between them.
- **Judgment:** each case needs reading of context, ambiguity or policy.
- **Written steps:** there is an SOP in this manual, or you can write one in a few days.
- **Checkable output:** the result is a draft, record, report or decision you can check against something.
- **Clear edges:** in one sentence each, you can name what starts it, what it needs, and what "done" looks like.

**Is it worth it?**
- **A number that matters:** time saved, faster response, fewer errors, more capacity or less risk. Ideally a KPI already in this manual.
- **Enough volume:** it happens often enough that the setup pays back, including the cost of each run.
- **Mistakes are survivable:** you can live with the kind of mistake it might make, given the review you put around it. Work near a [hard stop](governance-and-autonomy.md#hard-stops) stays at `A0`/`A1` regardless.
- **More than one safety net:** a person's review, a reconciliation or a second check means one missed error doesn't reach a customer.
- **Still useful in a year.**

### Check you are ready

A good job can still be not ready. Before you start, each of these should be in place or have a date:

- **Systems:** you know which systems the agent reads and writes, and you can connect them (or export from them) with an account that has only the access it needs ([tool scoping](governance-and-autonomy.md#tool-scoping)).
- **Procedure:** the SOP is current, its department settings are filled in `business-context.md`, and the edge cases people handle by instinct are written down.
- **Real cases:** you can collect 20 or more real past cases, following your data rules ([data handling](governance-and-autonomy.md#data-handling)).
- **People:** one **owner** who settles disputed cases (usually the SOP's accountable role), and a reviewer with an hour or two a week to check output.
- **Security review:** any new AI tool or connector goes through [IT-SOP-008](../it/sops/IT-SOP-008-new-software-and-vendor-review.md). Start it on day one. It often takes longer than the setup itself.

If the job is right but you are not ready, write down what is missing and come back to it. Don't start with a half-ready job: most delays come from this list, not from the agent.

## 2. Design it and set the bar

Write a one-page [agent brief](../../templates/agent-brief.md). Start it on the first day, even mostly empty: the gaps show you what to ask the people who do the work.

**Write down today's work and the new work side by side.** Today's work is usually the SOP plus what people really do. The new version says, step by step, which steps the agent does (and at what autonomy level), which stay with people, where a person reviews, and what happens to a case the agent can't handle. Write both at the same level of detail, so the person who does the work today can confirm nothing has been dropped.

**Record a baseline** before the agent starts: how many cases, how long each takes, how often they go wrong. Use the SOP's KPIs where they exist. Without a baseline you can't show the agent helped.

**Set the bar before you start, in writing, with whoever approves going live:**

- **Accuracy:** what share of cases must be right, and how you will check (which cases, how many).
- **Critical errors:** a short list of mistakes that must never happen, or must always be caught, for example a wrong amount, the wrong customer, or a promise the business can't keep. Critical errors count far more than minor ones.
- **Review points:** where a person checks or approves, using the [autonomy levels](governance-and-autonomy.md#autonomy-levels).
- **Access:** which systems it reads, which it may write to, and what stays human-only.
- **How people use it:** what starts it, where its output appears, and how someone overrides or escalates.
- **Business number:** the KPI you expect to move, against the baseline.

Treat your first targets as a starting point. Adjust them once you have tried real cases, because it is hard to know what is achievable before then. Then **lock the bar before the shadow run**. A bar that keeps moving is the most common reason a go-live stalls. The bar is the minimum to go live, not the finish line.

## 3. Test it, then run it in the shadow

### Build a test set from real cases

Collect 20 to 50 real past cases in a [test case sheet](../../templates/agent-test-cases.md). For each one, record what the agent would see, what the right result is, and **why** it is right.

- **Keep cases as they really arrived.** Don't tidy them. If real emails are messy, the test cases are messy too.
- **Match the real mix:** mostly everyday cases, plus the awkward ones and the known hard ones, in roughly the proportions you see.
- **Write down the reason,** not just the answer. "Wrong" with no reason doesn't tell you what to fix.
- **Hold some back.** Set aside about one case in five and don't look at it while you improve the setup. Check it before going live, so you know the agent learned the job and not just the test.
- **Freeze the set while you work on it.** Add new cases to the next version, so a better score means a better agent and not easier cases.
- **Agree how sensitive data is handled** before any of it is copied. Remove what the task doesn't need.

Avoid made-up cases beyond a first try. They rarely look like real work. For that first try, use the [starter test cases](../../templates/test-cases/README.md) where your department has them (Sales and Finance do). They also show what a good case looks like.

### Improve it in rounds

1. **Run every case.** Where your tool allows, run each case more than once, since answers can vary.
2. **Read the full output,** not just the final answer: what it looked up, what it assumed, where it went wrong.
3. **Group the mistakes** and fix the most common kind first, not the most recent case. Typical groups are "skipped a check", "used the wrong source" or "missed a rule in the SOP".
4. **Fix the instructions, not the case:** the SOP wording, the department settings in `business-context.md`, or the skill. Then rerun every case to confirm the fix helped and broke nothing else. Changes to an SOP or skill follow [OPS-SOP-009](../operations/sops/OPS-SOP-009-process-improvement-and-sop-changes.md).
5. **Check the answers too.** Sometimes the agent is right and the "right answer" was out of date, for example because a policy changed. Correct the test case and note why.

Decide in advance how many rounds you will run. Each round costs time and some usage. Use a small subset for quick checks, and save full runs for changes worth confirming.

### Run it in the shadow on live work

When it meets the bar on the test set, run it on live cases **alongside** the person who does the work today, for two to four weeks or about 20 live cases. The person works exactly as before. The agent works at `A0`, and nothing it produces is sent or applied. Check both against the same checklist.

The shadow run shows how the agent handles live work, which past cases never fully capture. It also shows the real time and cost per case, and the connector problems that only appear with real accounts. Add every case it gets wrong to the next version of the test set.

## 4. Go live

If the bar was agreed in phase 2 and the evidence gathered in phase 3, this decision should be quick.

- **One person decides,** usually the SOP's accountable role. Record go or no-go in the agent brief with the evidence against each part of the bar.
- **Set a rollback trigger** specific enough to act on without a meeting, for example "any critical error, or more than two other errors in a week: back to `A1` the same day". Rolling back follows the [kill switch](governance-and-autonomy.md#stop-all-agents-kill-switch) and [agent incidents](agent-incidents.md).
- **Start narrow.** Go live first on the kinds of case it handled best in the shadow run, then widen.
- **Start with full review.** Go live at `A1`, with a person checking every output. Move to checking a sample only when the evidence supports it, and raise autonomy one level at a time ([raising a step's level](governance-and-autonomy.md#raising-a-steps-level)).
- **Plan the switch-over,** including cases already in progress.
- **Tell the people who work with it** what it does, what it doesn't do, and how to override it. Make clear that overriding it is expected, not a sign of failure. Say what gets easier for them and what stays theirs.

Two things still commonly stall a go-live: nobody can make the final call, or nobody has been named to look after the agent afterwards. Settle both before this phase.

## 5. Keep it working

Unlike the first four phases, this one lasts as long as you use the agent.

- **Name an owner** before go-live, usually the SOP owner. The owner keeps the agent brief, the test set and the rollback trigger current, so someone other than the person who set it up can run it and change it.
- **Check a sample each month** against the brief's bar, and watch the time and cost per case ([operating rhythm](operating-rhythm.md#monthly)).
- **Rerun the test set after every change:** to the SOP, the skill, `business-context.md`, a connector, or the AI model or tool you use. With a test set, a model upgrade is a routine check, not a leap of faith.
- **Add every real mistake to the test set,** so the next change is checked against it.
- **Keep the SOP and the agent in step.** When the procedure changes, update the skill at the same time ([OPS-SOP-009](../operations/sops/OPS-SOP-009-process-improvement-and-sop-changes.md)). The reverse also holds: decisions made while testing the agent go back into the SOP, so your people get a sharper procedure too.
- **Retire it** when the work changes or the agent stops paying for itself.

## The second agent is faster

The first agent leaves more behind than itself: connected tools, a filled-in business context, a brief and test-set habit, and people who have done this once. Reuse them. The second agent in the same department should skip most of phase 1's readiness work.

*Adapted for small businesses from Anthropic's [How Anthropic's engineers turn ideas into AI agents](https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents) (December 2026), a playbook written for enterprise deployments.*
