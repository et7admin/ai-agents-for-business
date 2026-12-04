# Read-only Skills over MCP server (servers/skills-mcp), Streamable HTTP on port 8080.
# Build from a clean checkout of a release tag: the served digests are computed from these exact bytes.
FROM node:24.14-alpine3.22

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=8080

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force

# Only what the server reads at startup: the department list (manual/), the built skill folders
# (departments/*/skills/), the shared helpers and the server itself. .dockerignore enforces the same list.
COPY scripts/lib.mjs scripts/lib.mjs
COPY servers/skills-mcp/ servers/skills-mcp/
COPY manual/ manual/
COPY departments/ departments/

USER node
EXPOSE 8080
CMD ["node", "servers/skills-mcp/http.mjs"]
