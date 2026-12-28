# Skills over MCP server

A small, read-only, stateless Node MCP server that serves every department skill in this repository through the [MCP Skills extension](https://modelcontextprotocol.io/extensions/skills/overview) (`io.modelcontextprotocol/skills`).

## Status

The MCP Skills extension (`io.modelcontextprotocol/skills`) is Final as SEP-2640 (specified against MCP base protocol revision `2026-07-28`), and client and SDK support is still rolling out. This server implements revision `2026-07-28` (`server/discover`, `skills/list`, `skills/get`, `resources/list`, `resources/templates/list` and `resources/read`) and also supports the legacy `initialize` handshake so current MCP clients can connect. Until Skills-extension support is widely available in clients, the department plugins, skill folders and chat packs in the [main README](../../README.md) remain the main ways to use these skills.

## What it serves

At startup, the server scans `departments/<department>/skills/<skill>/` for every department in `manual/` and builds an in-memory index of:

- `SKILL.md` (with verbatim YAML frontmatter parsed as JSON)
- Every file under that skill folder, including the built `references/` folder

Nothing else is served. It does not serve `business-context.md`, does not write to disk, and never touches the filesystem using request input.

## URI scheme

Each file is addressed under the `skill://` scheme:

- Skill root file: `skill://<department>/<skill>/SKILL.md`
- Supporting files: `skill://<department>/<skill>/<relative-path>` (for example `skill://sales/qualify-lead/references/SAL-SOP-001-lead-qualification.md`)

Every file entry in `skills/list` and `skills/get` includes its exact byte `size` and raw-byte `sha256:<hex>` digest. `resources/read` returns content that encodes back to those exact bytes so hosts can verify integrity on demand.

## Run locally

Requires Node.js 20+ (tested on Node 24) and `npm install` at the repository root.

### Streamable HTTP (default `http://127.0.0.1:3333/mcp`)

macOS / Linux (bash):

```bash
npm run serve:skills
# Custom host, port, or allowed browser origins:
HOST=127.0.0.1 PORT=3333 ALLOWED_ORIGINS=http://localhost:6274 node servers/skills-mcp/http.mjs
```

Windows (PowerShell):

```powershell
npm run serve:skills
# Custom host, port, or allowed browser origins:
$env:HOST="127.0.0.1"; $env:PORT="3333"; $env:ALLOWED_ORIGINS="http://localhost:6274"; node servers/skills-mcp/http.mjs
```

### stdio

macOS / Linux (bash):

```bash
node servers/skills-mcp/stdio.mjs
```

Windows (PowerShell):

```powershell
node servers\skills-mcp\stdio.mjs
```

## Add to Claude Code

In Claude Code's `.mcp.json` (project or user config), add either the HTTP endpoint or the local stdio command.

HTTP (with the server running locally or behind your HTTPS reverse proxy):

```json
{
  "mcpServers": {
    "ai-agents-for-business-skills": {
      "type": "http",
      "url": "http://127.0.0.1:3333/mcp"
    }
  }
}
```

stdio (replace `<path-to-repo>` with the absolute path to your clone):

```json
{
  "mcpServers": {
    "ai-agents-for-business-skills": {
      "type": "stdio",
      "command": "node",
      "args": ["<path-to-repo>/servers/skills-mcp/stdio.mjs"]
    }
  }
}
```

## Self-hosting notes

- **Reverse proxy and TLS:** The HTTP server binds to `127.0.0.1` by default and speaks plain HTTP. For team or remote access, keep it bound to loopback and terminate TLS at a reverse proxy (such as nginx or Caddy) forwarding `/mcp`. Set `ALLOWED_ORIGINS` if browser-based clients connect from specific origins; requests with unrecognized `Origin` headers are rejected with `403 Forbidden`.
- **Read-only and unauthenticated:** The server has no authentication layer because it serves only public MIT-licensed content from this repository. Do not place private company files (such as `business-context.md` or `business-context.restricted.md`) inside any skill directory.
- **Updating skills after `git pull`:** Because the index is built once at startup, run `npm run build` (if source files changed) and restart the server after `git pull`. Restarting updates the published file digests in `skills/list` and `skills/get`, which causes conforming hosts to revoke prior content-bound approvals and prompt users to re-approve changed skills.
- **Limits:** a request may hold at most 64 KiB and must arrive within 15 seconds. The server keeps at most 512 connections and closes idle ones after 30 seconds. Too much data gets `413`, too slow gets `408`. In our load test, 400 unfinished requests of 1 MB raised its memory from 85 MB to 101 MB; before these limits it reached 493 MB. There is no limit on how often one client may ask, so set that at your host or proxy if you need it.
- **Health check:** `GET /healthz` returns `200 ok` for load balancers and hosts. It sits outside the MCP endpoint and reveals nothing else.

## Deploy as a container (Fly.io)

The repository root has a `Dockerfile`, an allowlist `.dockerignore` and a `fly.toml` for one always-on machine. The image holds only what the server reads: `package.json`, the lockfile, `scripts/lib.mjs`, the server modules, `manual/` (for the department list) and `departments/` (the built skills). It never includes a filled-in `business-context.md` or any `*.restricted.md` file.

Deploy from a clean checkout of a release tag, so the served digests match a published version and users are asked to re-approve skills only when a release changes them:

```bash
git worktree add ../aafb-deploy vX.Y.Z
cd ../aafb-deploy
fly deploy --ha=false   # one machine; Fly builds the image remotely
```

`--ha=false` keeps a single machine. Without it, Fly creates a spare machine and the cost roughly doubles. For a custom domain, run `fly certs add <hostname>` and create the DNS record it prints (a `CNAME` to the app's `.fly.dev` name works for a subdomain).
