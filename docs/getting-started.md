# Getting started

**New here? Start with [Chase late invoices in ten minutes](../start-here/late-invoices.md).** You paste one text into a chat app. There is nothing to install and no form to fill in.

This page is the next step: it sets up whole departments with your own business details.

## Step 1: Write your business context (10–20 minutes)

1. Copy [`templates/business-context.md`](../templates/business-context.md) to a new file named **`business-context.md`**, and paste in the department files you use from `templates/business-context/<dept>.md` under section `10. Department settings`.
2. **Fill in these eight first,** and leave the rest blank until a task needs it: company name and address, what you do, what you sell and for how much, who may give a discount and how much, your payment terms, how you like to sound, your email sign-off, and who approves what (in a small business, often just you). Agents ask for anything else when they need it.
3. **Keep it private.** Store your filled-in `business-context.md` **outside any cloned copy of this repository** (for example in your own private company folder or working directory). As a safety net, `.gitignore` also ignores `business-context.md`, `business-context.local.md` and `business-context.restricted.md` if you ever place one inside a local clone.
4. **Separate restricted details.** Confidential settings marked `<CODE>-R` in department templates (such as HR pay bands and individual pay, IT break-glass accounts, and Finance bank details or cash floors) belong in a separate **`business-context.restricted.md`** that only the named roles can open—never in the shared `business-context.md`, and **never** uploaded to a shared chat project or custom GPT.

## Step 2: Pick how you'll run the agents

### Option A: Chat apps — no code needed (Claude Projects, ChatGPT, Microsoft Copilot)

1. Download this repository (click **Code → Download ZIP** on GitHub, or browse online) and open [`packs/`](../packs/), then pick a department and role folder—for example [`packs/sales/account-executive/`](../packs/sales/account-executive/).
2. Paste `INSTRUCTIONS.md` into the project / custom GPT / agent **instructions** (every pack is under 8,000 characters and includes all skill triggers and all eight company hard stops).
3. Upload `KNOWLEDGE.md` and your filled-in `business-context.md` (plus any price list or handbook) as **knowledge files**. **Never** upload `business-context.restricted.md` to a shared project or custom GPT.

### Option B: Claude Code

```bash
claude plugin marketplace add et7admin/ai-agents-for-business
claude plugin install business-sales@ai-agents-for-business
```

Install only the departments you run: `business-marketing`, `business-customer-success`, `business-hr`, `business-it`, `business-finance` and `business-operations` install the same way.

Put `business-context.md` in your private working folder. Skills load on demand when you ask ("qualify this lead…", "prep me for my discovery call with…"), and role agents such as `account-executive` are available as subagents.

### Option C: Other agent tools (Codex, Cursor, GitHub Copilot, VS Code, Gemini CLI…)

These tools read Agent Skills from a skills folder (such as `.agents/skills/`, `.claude/skills/` or a user-level skills directory—check your tool's docs). Download the ZIP from GitHub or clone the repo, then copy the skills you want:

macOS / Linux:
```bash
git clone https://github.com/et7admin/ai-agents-for-business
cp -r ai-agents-for-business/departments/sales/skills/* <your-project>/.agents/skills/
```

Windows (PowerShell):
```powershell
git clone https://github.com/et7admin/ai-agents-for-business
Copy-Item -Recurse ai-agents-for-business\departments\sales\skills\* <your-project>\.agents\skills\
```

Tools that support Agent Plugins 1.0 can load `departments/sales/` directly as a plugin.

## Step 3: Connect your tools (optional)

Connectors let agents read and update your CRM, email, helpdesk or accounting system directly. Without connectors everything still works: the agent asks you to paste or upload what it needs and returns clean text or tables to copy back.

Each department lists its options in `tools-and-mcp.md` (for Sales: [`manual/sales/tools-and-mcp.md`](../manual/sales/tools-and-mcp.md)). Copy only the servers your business actually uses from `departments/<dept>/mcp.example.json` into your tool's MCP config and sign in.

> **Claude Code `.mcp.json` note:** the `mcp.example.json` files follow the Agent Plugins 1.0 schema and set `"type": "streamable-http"` on remote servers. In Claude Code's `.mcp.json`, set `"type": "http"` for remote HTTP MCP servers (Claude Code also accepts `"streamable-http"` as an alias, whereas a URL entry with no `"type"` field is treated as `stdio` and skipped).

Connect only what a role needs, with an account that can only read or draft. Switch off write and send tools in your platform's connector settings where you can. The `allowed-tools` field in a skill is not a lock: it lets the skill use those tools without asking you.

**These rules are written instructions, not locks.** An AI model can misread them or be tricked into ignoring them. The connected account's own permissions are the real limit, so give read-only or draft-only access where you can, and never connect a login that can release payments.

**Approvals still apply.** Many connectors show their own confirmation before an action ("send this email to 1 recipient?"). Answer it yourself—never set up a hook or setting to auto-confirm it. See [how approvals are collected](../manual/00-company-foundations/governance-and-autonomy.md#how-approvals-are-collected).

## Step 4: Start at low autonomy

Every skill starts at **`A1` (the agent drafts, you review and act)**. Keep new skills at `A1` for the first few weeks. Raise a step one level at a time only when its output has been consistently right, and record a per-hour/day rate cap whenever a step is raised to `A3`. See [governance and autonomy](../manual/00-company-foundations/governance-and-autonomy.md) and [agent incidents](../manual/00-company-foundations/agent-incidents.md).

Before you rely on an agent for a job, follow [Adopting an agent](../manual/00-company-foundations/adopting-agents.md). In short:

1. **Check the job suits an agent,** and that a simpler tool or a fixed rule wouldn't do.
2. **Write a one-page [agent brief](../templates/agent-brief.md)** with the bar it must meet, agreed with whoever approves it before you start.
3. **Test it on 20 or more real past cases** in a [test case sheet](../templates/agent-test-cases.md), holding some back. For a first try before that, run the [starter test cases](../templates/test-cases/README.md).
4. **Run it in the shadow** next to the person who does the work today, for two to four weeks, before anything it produces is used.
5. **Go live narrow, with a rollback trigger,** and name an owner who rechecks it after every change, including a new AI model.

## Rolling out to a team

1. **One shared context, separate restricted files.** Keep the shared `business-context.md` somewhere the team can read and only its owner can edit, outside any public repo. Store confidential `<CODE>-R` parameters in `business-context.restricted.md` with access restricted to the named roles (`owner-ceo`, `head-of-people`, `head-of-it`, `finance-manager`).
2. **Give each person the departments they work in.** A seller installs `business-sales`, a bookkeeper `business-finance`. Role agents match the roles in each department's RACI chart.
3. **Let an admin authorize connectors once** where your AI platform supports it, so each person connects with their own individual account—never a shared login.
4. **Least privilege.** Agents act with the permissions of the connected account. Never connect everyday agents through super-admin accounts, especially in IT, Finance and HR.
5. **Audit from system logs and know your kill switch.** Review a sample of A2/A3 actions in your CRM, sent-mail or admin audit logs (not just the agent's own chat summary). If an agent acts wrongly, pull the [kill switch](../manual/00-company-foundations/governance-and-autonomy.md#stop-all-agents-kill-switch) and follow [agent incidents](../manual/00-company-foundations/agent-incidents.md).
6. **Coming:** a single connector URL that serves every department's skills and keeps them up to date (see the [roadmap](../ROADMAP.md#phase-2-skills-over-mcp-server)).
