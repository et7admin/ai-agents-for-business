#!/usr/bin/env node
// Stateless, read-only Streamable HTTP transport for the Skills over MCP server (revision 2026-07-28).
// Uses only the Node built-in http module. Binds to 127.0.0.1 by default (override via HOST / PORT).
import { realpathSync } from 'node:fs';
import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ERROR_CODES,
  PROTOCOL_VERSION,
  SUPPORTED_VERSIONS,
  buildSkillIndex,
  createHandler,
  isValidRequestId,
  makeErrorResponse,
} from './index.mjs';

export const DEFAULT_HOST = '127.0.0.1';
export const DEFAULT_PORT = 3333;
export const DEFAULT_PATH = '/mcp';
export const DEFAULT_MAX_BODY_BYTES = 64 * 1024; // 64 KiB: a real request is a few hundred bytes
// Together with the body limit, these keep the worst case at about 32 MiB of waiting requests, so many
// large or slow requests can't use up the memory of a small machine.
export const DEFAULT_LIMITS = Object.freeze({
  maxConnections: 512,
  headersTimeoutMs: 10_000,
  requestTimeoutMs: 15_000, // the whole request must arrive within this time
  idleTimeoutMs: 30_000, // a connection that neither sends nor reads is closed
  keepAliveTimeoutMs: 20_000,
  checkEveryMs: 2_000, // how often Node looks for requests that are too slow
});
// An oversized body is thrown away up to this many times the limit, so the client can still read the 413.
const DISCARD_FACTOR = 16;
export const HEALTH_PATH = '/healthz';

// Earlier Streamable HTTP revisions that carry MCP-Protocol-Version without 2026-07-28 headers/_meta.
const LEGACY_HTTP_VERSIONS = new Set(['2025-11-25', '2025-06-18']);
const BASE64_PREFIX = '=?base64?';
const BASE64_SUFFIX = '?=';
const BASE64_RE = /^[A-Za-z0-9+/]*={0,2}$/;
const HEADER_SAFE_RE = /^[\t \x21-\x7e]*$/;
const UTF8_DECODER = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

export function parseAllowedOrigins(raw) {
  if (!raw) return null;
  const set = new Set();
  for (const part of String(raw).split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    try {
      const url = new URL(trimmed);
      if ((url.protocol === 'http:' || url.protocol === 'https:') && url.origin === trimmed) {
        set.add(url.origin);
      }
    } catch {
      // Ignore malformed entries.
    }
  }
  return set.size > 0 ? set : null;
}

/**
 * Validate the HTTP Origin header to prevent DNS rebinding attacks.
 * Non-browser clients that omit Origin are allowed. When Origin is present:
 * - If allowedOrigins is configured, only those exact origins are allowed.
 * - Otherwise, only loopback http(s) origins (127.0.0.1, localhost, [::1]) are allowed.
 */
export function isAllowedOrigin(originHeader, allowedOrigins = null) {
  if (originHeader === undefined) return true;
  if (typeof originHeader !== 'string' || originHeader.length === 0 || originHeader === 'null') {
    return false;
  }
  let parsed;
  try {
    parsed = new URL(originHeader);
  } catch {
    return false;
  }
  if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || parsed.origin !== originHeader) {
    return false;
  }
  if (allowedOrigins && allowedOrigins.size > 0) {
    return allowedOrigins.has(parsed.origin);
  }
  return parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost' || parsed.hostname === '[::1]';
}

/**
 * Decode an Mcp-Name (or Mcp-Param-*) HTTP header value per the Value Encoding spec:
 * supports plain RFC 9110 ASCII or the exact lowercase `=?base64?{b64}?=` sentinel.
 */
export function decodeHeaderValue(rawValue) {
  if (typeof rawValue !== 'string') return { ok: false };
  if (rawValue.startsWith(BASE64_PREFIX) && rawValue.endsWith(BASE64_SUFFIX)) {
    const b64 = rawValue.slice(BASE64_PREFIX.length, -BASE64_SUFFIX.length);
    if (b64.length % 4 !== 0 || !BASE64_RE.test(b64)) {
      return { ok: false };
    }
    const bytes = Buffer.from(b64, 'base64');
    if (bytes.toString('base64') !== b64) {
      return { ok: false };
    }
    try {
      return { ok: true, value: UTF8_DECODER.decode(bytes) };
    } catch {
      return { ok: false };
    }
  }
  if (!HEADER_SAFE_RE.test(rawValue)) {
    return { ok: false };
  }
  return { ok: true, value: rawValue };
}

function isJsonContentType(contentType) {
  if (typeof contentType !== 'string') return false;
  return contentType.split(';')[0].trim().toLowerCase() === 'application/json';
}

function acceptsJson(acceptHeader) {
  if (acceptHeader === undefined || acceptHeader.trim() === '') return true;
  for (const part of String(acceptHeader).split(',')) {
    const segments = part.trim().split(';');
    const mediaRange = segments[0].trim().toLowerCase();
    let q = 1;
    for (let i = 1; i < segments.length; i++) {
      const [k, v] = segments[i].split('=').map((s) => s.trim());
      if (k.toLowerCase() === 'q') {
        const parsed = Number(v);
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (q <= 0) continue;
    if (mediaRange === 'application/json' || mediaRange === 'application/*' || mediaRange === '*/*') {
      return true;
    }
  }
  return false;
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(body, 'utf8'),
    ...extraHeaders,
  });
  res.end(body);
}

function readRequestBody(req, maxBodyBytes) {
  return new Promise((resolveBody) => {
    let body = Buffer.alloc(0); // grows by doubling, so thousands of tiny chunks don't each keep an object
    let totalBytes = 0;
    const finish = (result) => {
      req.removeListener('data', onData);
      body = null;
      resolveBody(result);
    };
    const onData = (chunk) => {
      const start = totalBytes;
      totalBytes += chunk.length;
      if (totalBytes > maxBodyBytes) {
        body = null;
        if (totalBytes > maxBodyBytes * DISCARD_FACTOR) finish({ ok: false, reason: 'too_large' });
        return;
      }
      if (totalBytes > body.length) {
        const grown = Buffer.allocUnsafeSlow(Math.min(maxBodyBytes, Math.max(totalBytes, body.length * 2, 1024)));
        body.copy(grown, 0, 0, start);
        body = grown;
      }
      chunk.copy(body, start);
    };
    req.on('data', onData);
    req.once('end', () =>
      finish(totalBytes > maxBodyBytes ? { ok: false, reason: 'too_large' } : { ok: true, body: body?.subarray(0, totalBytes) }),
    );
    req.once('error', () => finish({ ok: false, reason: 'error' }));
    req.once('close', () => finish({ ok: false, reason: 'error' }));
  });
}

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Create a Node http.Server implementing Streamable HTTP for the Skills over MCP server.
 */
export function createHttpServer({
  index = null,
  handler = null,
  path = DEFAULT_PATH,
  maxBodyBytes = DEFAULT_MAX_BODY_BYTES,
  limits = {},
  allowedOrigins = null,
  handlerOptions = {},
} = {}) {
  const activeHandler = handler ?? createHandler(index ?? buildSkillIndex(), handlerOptions);
  const originAllowlist =
    allowedOrigins instanceof Set
      ? allowedOrigins
      : Array.isArray(allowedOrigins)
        ? parseAllowedOrigins(allowedOrigins.join(','))
        : typeof allowedOrigins === 'string'
          ? parseAllowedOrigins(allowedOrigins)
          : null;

  const handleRequest = async (req, res) => {
    // 1. Validate Origin header on every incoming request to prevent DNS rebinding.
    if (!isAllowedOrigin(req.headers.origin, originAllowlist)) {
      sendJson(res, 403, makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, 'Forbidden origin'));
      return;
    }

    // 2. Match the single MCP endpoint path.
    let pathname;
    try {
      pathname = new URL(req.url ?? '/', 'http://localhost').pathname;
    } catch {
      sendJson(res, 400, makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, 'Invalid request URL'));
      return;
    }
    // Liveness probe for hosts and load balancers (outside the MCP endpoint; reveals nothing but "ok").
    if (pathname === HEALTH_PATH && (req.method === 'GET' || req.method === 'HEAD')) {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(req.method === 'HEAD' ? undefined : 'ok');
      return;
    }
    if (pathname !== path) {
      sendJson(res, 404, makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, 'Not found'));
      return;
    }

    // 3. Only POST is supported; GET and DELETE return 405 Method Not Allowed (no GET SSE stream, no sessions).
    if (req.method !== 'POST') {
      res.writeHead(405, { Allow: 'POST' });
      res.end();
      return;
    }

    // 4. Validate Content-Type and Accept headers.
    if (!isJsonContentType(req.headers['content-type'])) {
      sendJson(
        res,
        415,
        makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, 'Content-Type must be application/json'),
      );
      return;
    }
    if (!acceptsJson(req.headers.accept)) {
      sendJson(
        res,
        406,
        makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, 'Accept header must allow application/json'),
      );
      return;
    }

    // 5. Read body up to maxBodyBytes.
    const bodyResult = await readRequestBody(req, maxBodyBytes);
    if (!bodyResult.ok) {
      if (bodyResult.reason === 'too_large') {
        sendJson(
          res,
          413,
          makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, `Request body exceeds ${maxBodyBytes} bytes`),
          { Connection: 'close' },
        );
      } else if (!res.writableEnded) {
        sendJson(res, 400, makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, 'Failed to read request body'));
      }
      return;
    }

    // 6. Parse JSON body.
    let msg;
    try {
      msg = JSON.parse(bodyResult.body.toString('utf8'));
    } catch {
      sendJson(res, 400, makeErrorResponse(undefined, ERROR_CODES.PARSE_ERROR, 'Parse error'));
      return;
    }

    // 7. Basic JSON-RPC 2.0 single-message structural validation (no batch arrays or client responses).
    if (!isPlainObject(msg)) {
      sendJson(res, 400, makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, 'Invalid Request'));
      return;
    }
    const hasId = Object.hasOwn(msg, 'id');
    if (hasId && !isValidRequestId(msg.id)) {
      sendJson(
        res,
        400,
        makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, 'Invalid Request: id must be a string or integer'),
      );
      return;
    }
    const id = hasId ? msg.id : undefined;
    if (msg.jsonrpc !== '2.0' || typeof msg.method !== 'string' || msg.method.length === 0) {
      sendJson(res, 400, makeErrorResponse(id, ERROR_CODES.INVALID_REQUEST, 'Invalid Request'));
      return;
    }
    if (msg.params !== undefined && !isPlainObject(msg.params)) {
      sendJson(
        res,
        400,
        makeErrorResponse(id, ERROR_CODES.INVALID_REQUEST, 'Invalid Request: params must be an object'),
      );
      return;
    }

    // 8. JSON-RPC notifications receive 202 Accepted with no body.
    if (!hasId) {
      res.writeHead(202);
      res.end();
      return;
    }

    // 9. Determine modern (2026-07-28) vs legacy (2025-11-25 / 2025-06-18) HTTP request semantics.
    const rawProtoHeader = req.headers['mcp-protocol-version'];
    const bodyProto =
      isPlainObject(msg.params) &&
      isPlainObject(msg.params._meta) &&
      typeof msg.params._meta['io.modelcontextprotocol/protocolVersion'] === 'string'
        ? msg.params._meta['io.modelcontextprotocol/protocolVersion']
        : undefined;

    if (msg.method === 'initialize' && bodyProto === undefined) {
      const outcome = activeHandler.handleMessageWithStatus(msg, { legacy: true });
      sendJson(res, outcome.httpStatus, outcome.response);
      return;
    }

    // Legacy: a 2025-06-18 / 2025-11-25 header, or (2025-03-26 clients, which predate the header) no header at all.
    // The transport spec lets a server treat a request that omits the header as 2025-03-26. Requests that carry
    // modern _meta never take this path, so a modern client that forgets the header still gets -32020 below.
    if (
      bodyProto === undefined &&
      (rawProtoHeader === undefined || (typeof rawProtoHeader === 'string' && LEGACY_HTTP_VERSIONS.has(rawProtoHeader)))
    ) {
      const outcome = activeHandler.handleMessageWithStatus(msg, { legacy: true });
      sendJson(res, outcome.httpStatus, outcome.response);
      return;
    }

    // 10. Modern 2026-07-28 Streamable HTTP header validation.
    if (typeof rawProtoHeader !== 'string' || rawProtoHeader.length === 0 || !HEADER_SAFE_RE.test(rawProtoHeader)) {
      sendJson(
        res,
        400,
        makeErrorResponse(id, ERROR_CODES.HEADER_MISMATCH, 'Missing or malformed MCP-Protocol-Version header'),
      );
      return;
    }

    if (bodyProto !== undefined && bodyProto !== rawProtoHeader) {
      sendJson(
        res,
        400,
        makeErrorResponse(
          id,
          ERROR_CODES.HEADER_MISMATCH,
          `Header mismatch: MCP-Protocol-Version '${rawProtoHeader}' does not match body '${bodyProto}'`,
        ),
      );
      return;
    }

    if (rawProtoHeader !== PROTOCOL_VERSION) {
      sendJson(
        res,
        400,
        makeErrorResponse(id, ERROR_CODES.UNSUPPORTED_PROTOCOL_VERSION, 'Unsupported protocol version', {
          supported: [...SUPPORTED_VERSIONS],
          requested: rawProtoHeader,
        }),
      );
      return;
    }

    const rawMethodHeader = req.headers['mcp-method'];
    if (typeof rawMethodHeader !== 'string' || rawMethodHeader.length === 0 || !HEADER_SAFE_RE.test(rawMethodHeader)) {
      sendJson(
        res,
        400,
        makeErrorResponse(id, ERROR_CODES.HEADER_MISMATCH, 'Missing or malformed Mcp-Method header'),
      );
      return;
    }
    if (rawMethodHeader !== msg.method) {
      sendJson(
        res,
        400,
        makeErrorResponse(
          id,
          ERROR_CODES.HEADER_MISMATCH,
          `Header mismatch: Mcp-Method '${rawMethodHeader}' does not match body method '${msg.method}'`,
        ),
      );
      return;
    }

    if (msg.method === 'resources/read') {
      const rawNameHeader = req.headers['mcp-name'];
      if (typeof rawNameHeader !== 'string' || rawNameHeader.length === 0) {
        sendJson(
          res,
          400,
          makeErrorResponse(id, ERROR_CODES.HEADER_MISMATCH, 'Missing required Mcp-Name header for resources/read'),
        );
        return;
      }
      const decodedName = decodeHeaderValue(rawNameHeader);
      if (!decodedName.ok) {
        sendJson(res, 400, makeErrorResponse(id, ERROR_CODES.HEADER_MISMATCH, 'Malformed Mcp-Name header'));
        return;
      }
      if (typeof msg.params?.uri === 'string' && decodedName.value !== msg.params.uri) {
        sendJson(
          res,
          400,
          makeErrorResponse(
            id,
            ERROR_CODES.HEADER_MISMATCH,
            `Header mismatch: Mcp-Name '${decodedName.value}' does not match body uri '${msg.params.uri}'`,
          ),
        );
        return;
      }
    } else if (msg.method === 'tools/call' || msg.method === 'prompts/get') {
      const rawNameHeader = req.headers['mcp-name'];
      if (rawNameHeader !== undefined) {
        const decodedName = decodeHeaderValue(rawNameHeader);
        if (!decodedName.ok || (typeof msg.params?.name === 'string' && decodedName.value !== msg.params.name)) {
          sendJson(
            res,
            400,
            makeErrorResponse(id, ERROR_CODES.HEADER_MISMATCH, 'Header mismatch: Mcp-Name does not match body'),
          );
          return;
        }
      }
    }

    // 11. Dispatch to core protocol handler.
    const outcome = activeHandler.handleMessageWithStatus(msg, { legacy: false });
    sendJson(res, outcome.httpStatus, outcome.response);
  };

  const active = { ...DEFAULT_LIMITS, ...limits };
  const server = createServer(
    {
      requestTimeout: active.requestTimeoutMs,
      headersTimeout: Math.min(active.headersTimeoutMs, active.requestTimeoutMs),
      keepAliveTimeout: active.keepAliveTimeoutMs,
      connectionsCheckingInterval: active.checkEveryMs,
    },
    (req, res) => {
      handleRequest(req, res).catch((err) => {
        // One bad request must never stop the service. The details stay in the log.
        process.stderr.write(`skills-mcp request failed: ${err instanceof Error ? err.message : String(err)}\n`);
        if (res.headersSent) res.destroy();
        else sendJson(res, 500, makeErrorResponse(undefined, ERROR_CODES.INTERNAL_ERROR, 'Internal error'), { Connection: 'close' });
      });
    },
  );
  server.maxConnections = active.maxConnections;
  server.setTimeout(active.idleTimeoutMs);

  return server;
}

function isMainModule(metaUrl) {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(metaUrl));
  } catch {
    return resolve(process.argv[1]) === fileURLToPath(metaUrl);
  }
}

if (isMainModule(import.meta.url)) {
  try {
    const host = process.env.HOST || DEFAULT_HOST;
    const port = process.env.PORT !== undefined ? Number(process.env.PORT) : DEFAULT_PORT;
    if (!Number.isInteger(port) || port < 0 || port > 65535) {
      throw new Error(`Invalid PORT: ${process.env.PORT}`);
    }
    const path = process.env.MCP_PATH || DEFAULT_PATH;
    const allowedOrigins = parseAllowedOrigins(process.env.ALLOWED_ORIGINS);
    const index = buildSkillIndex();
    const server = createHttpServer({ index, path, allowedOrigins });

    server.listen(port, host, () => {
      const addr = server.address();
      const boundHost = typeof addr === 'object' && addr ? addr.address : host;
      const boundPort = typeof addr === 'object' && addr ? addr.port : port;
      process.stderr.write(
        `skills-mcp HTTP server listening on http://${boundHost}:${boundPort}${path} (${index.skills.length} skills, ${index.resources.length} resources)\n`,
      );
    });

    const shutdown = () => {
      server.close(() => process.exit(0));
      server.closeAllConnections?.();
    };
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    process.stderr.write(`Failed to start skills-mcp HTTP server: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exit(1);
  }
}
