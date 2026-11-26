# Getting started

## Step 1: Write your business context (10–20 minutes)

Copy [`templates/business-context.md`](../templates/business-context.md) to a file named `business-context.md` and fill it in. Leave anything you don't know blank, and the agents will ask. Keep it private: it describes your business, and it never belongs in a public repo.

## Step 2: Pick how you'll run the agents

### Option A: Claude Code

```bash
claude plugin marketplace add et7admin/ai-agents-for-business
claude plugin install business-sales@ai-agents-for-business
```

Install only the departments you run: `business-marketing`, `business-customer-success`, `business-hr`, `business-it`, `business-finance` and `business-operations` are installed the same way.

Put `business-context.md` in your working folder. Skills load when they're relevant ("qualify this lead…", "prep me for my discovery call with…"), and role agents such as `account-executive` are available as subagents.

### Option B: Other agent tools (Codex, Cursor, GitHub Copilot, VS Code, Gemini CLI…)

These tools read Agent Skills from a skills folder. The exact folder depends on the tool (for example `.agents/skills/`, `.claude/skills/` or a user-level folder). Check your tool's docs.

```bash
git clone https://github.com/et7admin/ai-agents-for-business
cp -r ai-agents-for-business/departments/sales/skills/* <your-project>/.agents/skills/
```

Tools that support Agent Plugins 1.0 can load `departments/sales/` directly as a plugin.

### Option C: Chat apps (Claude Projects, ChatGPT, Microsoft Copilot)

1. Open [`packs/sales/`](../packs/sales/) and pick a role folder, for example `account-executive/`.
2. Paste `INSTRUCTIONS.md` into the project / GPT / agent **instructions** (it's under 8,000 characters).
3. Upload `KNOWLEDGE.md` and your `business-context.md` (plus any price list or playbook) as **knowledge files**.

Each pack is self-contained: the instructions define the role and its rules, and the knowledge file holds the skills and the full SOPs they follow.

## Step 3: Connect your tools (optional)

Connectors let agents read and update your CRM, email and calendar directly. Each department lists the options in its `tools-and-mcp.md` (for Sales: [`manual/sales/tools-and-mcp.md`](../manual/sales/tools-and-mcp.md)). Copy the entries you use from [`departments/sales/mcp.example.json`](../departments/sales/mcp.example.json) into your tool's MCP settings and sign in.

Without connectors everything still works: the agent asks you to paste or upload what it needs.

Connect only what a role needs. Each department's `mcp.example.json` lists many options, and you should copy only the tools your business actually uses. Clients that support **tool search** load connector tools only when they're needed, so several connectors don't crowd the agent's context. Fewer connections are still safer.

**Approvals still apply.** Many connectors now show their own confirmation before an action ("send this email to 1 recipient?"). Answer it yourself. It counts as the approval for that one action, and never set anything up to answer it automatically. See [how approvals are collected](../manual/00-company-foundations/governance-and-autonomy.md#how-approvals-are-collected).

## Step 4: Start at low autonomy

Run every skill at `A1` (the agent drafts, you send) for the first few weeks. Raise a step to `A2` or `A3` only when its output has been consistently right. See [governance and autonomy](../manual/00-company-foundations/governance-and-autonomy.md).

## Rolling out to a team

1. **One business context, owned by one person.** Keep the shared `business-context.md` in a place the team can read and only its owner can edit. Approval limits and autonomy settings live there.
2. **Give each person the departments they work in.** A seller installs `business-sales`, a bookkeeper `business-finance`. The role agents match the roles in each department's RACI chart.
3. **Let an admin authorize connectors once** where your AI tool supports it (some offer admin-managed sign-in for connectors, so people connect automatically). Each person then uses the access their own account already has, with no shared logins.
4. **Least privilege.** Agents act with the permissions of the account they're connected through. Don't connect through admin or super-user accounts for everyday work. That matters most for IT, Finance and HR.
5. **Review monthly at first.** Look at a sample of drafts and actions at A2 and A3 against the SOP's quality checks, and lower autonomy at once if something reached a customer, employee or supplier incorrectly.
6. **Coming:** a single connector URL that serves every department's skills and keeps them up to date (see the [roadmap](../ROADMAP.md#phase-2-skills-over-mcp-server)).
