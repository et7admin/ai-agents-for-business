// Read-only, transport-independent Skills over MCP server (io.modelcontextprotocol/skills).
// Builds the in-memory skill and resource index once at startup from raw bytes on disk.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, extname, join, relative, sep } from 'node:path';
import YAML from 'yaml';
import { ROOT, departments } from '../../scripts/lib.mjs';

export const PROTOCOL_VERSION = '2026-07-28';
export const LEGACY_VERSIONS = Object.freeze(['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']);
export const SUPPORTED_VERSIONS = Object.freeze([PROTOCOL_VERSION, '2025-11-25']);
export const SKILLS_EXTENSION_ID = 'io.modelcontextprotocol/skills';
export const SERVER_NAME = 'ai-agents-for-business-skills';

// 5 minutes: catalog only changes on rebuild/restart, so clients avoid redundant fetches
// during a session while picking up restarts/deployments promptly.
export const DEFAULT_TTL_MS = 300_000;
export const DEFAULT_CACHE_SCOPE = 'public';
export const DEFAULT_SKILLS_PAGE_SIZE = 25;
export const DEFAULT_RESOURCES_PAGE_SIZE = 50;

export const MAX_RESOURCES_PER_SKILL = 512;
export const MAX_BYTES_PER_SKILL = 16 * 1024 * 1024; // 16 MiB (16,777,216 bytes)

export const SERVER_INSTRUCTIONS =
  'Read-only catalog of ai-agents-for-business department skills. Call skills/list to enumerate all available skills and their file manifests, skills/get with a skill SKILL.md URI to refresh one skill, and resources/read to fetch SKILL.md or its references/ files on demand.';

export const ERROR_CODES = Object.freeze({
  PARSE_ERROR: -32700,
  INVALID_REQUEST: -32600,
  METHOD_NOT_FOUND: -32601,
  INVALID_PARAMS: -32602,
  INTERNAL_ERROR: -32603,
  HEADER_MISMATCH: -32020,
  MISSING_REQUIRED_CLIENT_CAPABILITY: -32021,
  UNSUPPORTED_PROTOCOL_VERSION: -32022,
});

const SKILL_NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const UTF8_DECODER = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

const MIME_BY_EXT = Object.freeze({
  '.md': 'text/markdown',
  '.markdown': 'text/markdown',
  '.txt': 'text/plain',
  '.json': 'application/json',
  '.yaml': 'application/yaml',
  '.yml': 'application/yaml',
  '.csv': 'text/csv',
  '.html': 'text/html',
  '.htm': 'text/html',
  '.xml': 'application/xml',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.cjs': 'text/javascript',
  '.ts': 'text/typescript',
  '.py': 'text/x-python',
  '.sh': 'text/x-sh',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.pdf': 'application/pdf',
});

const BINARY_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.pdf', '.zip', '.gz', '.wasm']);

export function readServerVersion(root = ROOT) {
  const pkgPath = join(root, 'package.json');
  if (!existsSync(pkgPath)) return '0.0.0';
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  return typeof pkg.version === 'string' && pkg.version.length > 0 ? pkg.version : '0.0.0';
}

export function inferMimeType(relPath, isText) {
  const ext = extname(relPath).toLowerCase();
  if (Object.hasOwn(MIME_BY_EXT, ext)) return MIME_BY_EXT[ext];
  return isText ? 'text/plain' : 'application/octet-stream';
}

/**
 * Parse YAML frontmatter from raw SKILL.md text without normalizing line endings.
 * Returns the verbatim frontmatter parsed as a plain JSON-compatible object, or null if absent.
 */
export function parseFrontmatterFromRaw(rawText) {
  const text = rawText.startsWith('\uFEFF') ? rawText.slice(1) : rawText;
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return null;
  const parsed = YAML.parse(match[1]);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  return JSON.parse(JSON.stringify(parsed));
}

function walkFilesSorted(dir) {
  const files = [];
  const entries = readdirSync(dir).sort();
  for (const name of entries) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      files.push(...walkFilesSorted(full));
    } else if (st.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function listSubdirsSorted(dir) {
  if (!existsSync(dir) || !statSync(dir).isDirectory()) return [];
  return readdirSync(dir)
    .filter((name) => statSync(join(dir, name)).isDirectory())
    .sort();
}

function decodeResourceContent(rawBytes, relPath) {
  const ext = extname(relPath).toLowerCase();
  if (!BINARY_EXTS.has(ext)) {
    try {
      const text = UTF8_DECODER.decode(rawBytes);
      if (Buffer.from(text, 'utf8').equals(rawBytes)) {
        return { isText: true, text };
      }
    } catch {
      // Fall through to binary base64 representation.
    }
  }
  return { isText: false, blob: rawBytes.toString('base64') };
}

/**
 * Build the in-memory skill and resource index from disk once at startup.
 * Fails loudly if any skill violates naming, frontmatter, or Skills-extension size/count limits.
 */
export function buildSkillIndex({ root = ROOT, depts = null, version = null } = {}) {
  const deptList = depts ?? (root === ROOT ? departments() : listSubdirsSorted(join(root, 'departments')));
  const serverVersion = version ?? readServerVersion(root);

  const skills = [];
  const skillsByUri = new Map();
  const resources = [];
  const resourcesByUri = new Map();

  for (const dept of deptList) {
    const skillsDir = join(root, 'departments', dept, 'skills');
    const skillFolders = listSubdirsSorted(skillsDir);

    for (const skillFolder of skillFolders) {
      const skillDir = join(skillsDir, skillFolder);
      const skillMdPath = join(skillDir, 'SKILL.md');
      if (!existsSync(skillMdPath) || !statSync(skillMdPath).isFile()) {
        throw new Error(`Skill "${dept}/${skillFolder}" is missing required SKILL.md`);
      }

      const rawSkillMd = readFileSync(skillMdPath);
      const decodedSkillMd = decodeResourceContent(rawSkillMd, 'SKILL.md');
      if (!decodedSkillMd.isText) {
        throw new Error(`Skill "${dept}/${skillFolder}" SKILL.md is not valid UTF-8 text`);
      }

      const frontmatter = parseFrontmatterFromRaw(decodedSkillMd.text);
      if (!frontmatter) {
        throw new Error(`Skill "${dept}/${skillFolder}" SKILL.md is missing valid YAML frontmatter`);
      }

      if (typeof frontmatter.name !== 'string' || frontmatter.name.length === 0) {
        throw new Error(`Skill "${dept}/${skillFolder}" frontmatter is missing a string "name"`);
      }
      if (frontmatter.name.length > 64 || !SKILL_NAME_RE.test(frontmatter.name)) {
        throw new Error(
          `Skill "${dept}/${skillFolder}" frontmatter name "${frontmatter.name}" violates Agent Skills naming rules`,
        );
      }
      if (frontmatter.name !== skillFolder) {
        throw new Error(
          `Skill "${dept}/${skillFolder}" frontmatter name "${frontmatter.name}" must equal folder name "${skillFolder}"`,
        );
      }
      if (typeof frontmatter.description !== 'string' || frontmatter.description.trim().length === 0) {
        throw new Error(`Skill "${dept}/${skillFolder}" frontmatter is missing a non-empty string "description"`);
      }

      const filePaths = walkFilesSorted(skillDir);
      const relPaths = filePaths
        .map((full) => ({ full, relPath: relative(skillDir, full).split(sep).join('/') }))
        .sort((a, b) => {
          if (a.relPath === 'SKILL.md') return -1;
          if (b.relPath === 'SKILL.md') return 1;
          return a.relPath < b.relPath ? -1 : a.relPath > b.relPath ? 1 : 0;
        });

      if (relPaths.length > MAX_RESOURCES_PER_SKILL) {
        throw new Error(
          `Skill "${dept}/${skillFolder}" has ${relPaths.length} files, exceeding the ${MAX_RESOURCES_PER_SKILL}-file limit`,
        );
      }

      const skillResources = [];
      let totalBytes = 0;

      for (const { full, relPath } of relPaths) {
        const rawBytes = relPath === 'SKILL.md' ? rawSkillMd : readFileSync(full);
        const size = rawBytes.byteLength;
        totalBytes += size;
        if (totalBytes > MAX_BYTES_PER_SKILL) {
          throw new Error(
            `Skill "${dept}/${skillFolder}" exceeds the ${MAX_BYTES_PER_SKILL}-byte (16 MiB) total size limit`,
          );
        }

        const digest = `sha256:${createHash('sha256').update(rawBytes).digest('hex')}`;
        const uri = `skill://${dept}/${skillFolder}/${relPath}`;
        const content = relPath === 'SKILL.md' ? decodedSkillMd : decodeResourceContent(rawBytes, relPath);
        const mimeType = relPath === 'SKILL.md' ? 'text/markdown' : inferMimeType(relPath, content.isText);

        skillResources.push({ uri, digest, size });

        const descriptor =
          relPath === 'SKILL.md'
            ? {
                uri,
                name: frontmatter.name,
                description: frontmatter.description,
                mimeType,
                size,
              }
            : {
                uri,
                name: basename(relPath),
                mimeType,
                size,
              };

        const resourceContent = content.isText
          ? { uri, mimeType, text: content.text }
          : { uri, mimeType, blob: content.blob };

        resources.push(descriptor);
        resourcesByUri.set(uri, { descriptor, content: resourceContent, size, digest });
      }

      const skillUri = `skill://${dept}/${skillFolder}/SKILL.md`;
      const entry = {
        uri: skillUri,
        frontmatter,
        resources: skillResources,
      };
      skills.push(entry);
      skillsByUri.set(skillUri, entry);
    }
  }

  return {
    serverInfo: {
      name: SERVER_NAME,
      version: serverVersion,
    },
    skills,
    skillsByUri,
    resources,
    resourcesByUri,
  };
}

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isValidRequestId(id) {
  return typeof id === 'string' || (typeof id === 'number' && Number.isInteger(id));
}

export function makeErrorResponse(id, code, message, data) {
  const error = { code, message };
  if (data !== undefined) error.data = data;
  const response = { jsonrpc: '2.0', error };
  if (id !== undefined) response.id = id;
  return response;
}

function makeResultResponse(id, result) {
  return { jsonrpc: '2.0', id, result };
}

function encodeCursor(offset) {
  return Buffer.from(JSON.stringify({ offset }), 'utf8').toString('base64url');
}

function decodeCursor(cursor, totalItems) {
  if (cursor === undefined) return { ok: true, offset: 0 };
  if (typeof cursor !== 'string' || cursor.length === 0) {
    return { ok: false, message: 'Invalid cursor: must be a non-empty string' };
  }
  let parsed;
  try {
    const raw = Buffer.from(cursor, 'base64url').toString('utf8');
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, message: 'Invalid cursor' };
  }
  if (
    !isPlainObject(parsed) ||
    Object.keys(parsed).length !== 1 ||
    typeof parsed.offset !== 'number' ||
    !Number.isInteger(parsed.offset) ||
    parsed.offset <= 0 ||
    parsed.offset >= totalItems ||
    encodeCursor(parsed.offset) !== cursor
  ) {
    return { ok: false, message: 'Invalid or out-of-range cursor' };
  }
  return { ok: true, offset: parsed.offset };
}

function paginate(items, cursor, pageSize) {
  const decoded = decodeCursor(cursor, items.length);
  if (!decoded.ok) return decoded;
  const start = decoded.offset;
  const end = Math.min(start + pageSize, items.length);
  const page = items.slice(start, end);
  const nextCursor = end < items.length ? encodeCursor(end) : undefined;
  return { ok: true, page, nextCursor };
}

function validateModernMeta(params) {
  if (!isPlainObject(params) || !isPlainObject(params._meta)) {
    return {
      ok: false,
      code: ERROR_CODES.INVALID_PARAMS,
      message: 'Missing required params._meta object',
      httpStatus: 400,
    };
  }
  const meta = params._meta;
  const protocolVersion = meta['io.modelcontextprotocol/protocolVersion'];
  if (typeof protocolVersion !== 'string' || protocolVersion.length === 0) {
    return {
      ok: false,
      code: ERROR_CODES.INVALID_PARAMS,
      message: 'Missing or invalid _meta["io.modelcontextprotocol/protocolVersion"]',
      httpStatus: 400,
    };
  }
  const clientCapabilities = meta['io.modelcontextprotocol/clientCapabilities'];
  if (!isPlainObject(clientCapabilities)) {
    return {
      ok: false,
      code: ERROR_CODES.INVALID_PARAMS,
      message: 'Missing or invalid _meta["io.modelcontextprotocol/clientCapabilities"]',
      httpStatus: 400,
    };
  }
  const clientInfo = meta['io.modelcontextprotocol/clientInfo'];
  if (clientInfo !== undefined && !isPlainObject(clientInfo)) {
    return {
      ok: false,
      code: ERROR_CODES.INVALID_PARAMS,
      message: 'Invalid _meta["io.modelcontextprotocol/clientInfo"]: expected an object',
      httpStatus: 400,
    };
  }
  if (protocolVersion !== PROTOCOL_VERSION) {
    return {
      ok: false,
      code: ERROR_CODES.UNSUPPORTED_PROTOCOL_VERSION,
      message: 'Unsupported protocol version',
      data: {
        supported: [...SUPPORTED_VERSIONS],
        requested: protocolVersion,
      },
      httpStatus: 400,
    };
  }
  return { ok: true, protocolVersion };
}

function buildCapabilities() {
  return {
    resources: {},
    extensions: {
      [SKILLS_EXTENSION_ID]: {},
    },
  };
}

/**
 * Create a transport-independent MCP JSON-RPC message handler bound to an index.
 */
export function createHandler(
  index,
  {
    ttlMs = DEFAULT_TTL_MS,
    cacheScope = DEFAULT_CACHE_SCOPE,
    skillsPageSize = DEFAULT_SKILLS_PAGE_SIZE,
    resourcesPageSize = DEFAULT_RESOURCES_PAGE_SIZE,
  } = {},
) {
  const serverInfoMeta = { 'io.modelcontextprotocol/serverInfo': index.serverInfo };

  function wrapModernResult(fields) {
    return {
      resultType: 'complete',
      ...fields,
      ttlMs,
      cacheScope,
      _meta: serverInfoMeta,
    };
  }

  function handleMessageWithStatus(message, context = {}) {
    if (!isPlainObject(message)) {
      return {
        response: makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, 'Invalid Request'),
        httpStatus: 400,
      };
    }

    const hasId = Object.hasOwn(message, 'id');
    if (hasId && !isValidRequestId(message.id)) {
      return {
        response: makeErrorResponse(undefined, ERROR_CODES.INVALID_REQUEST, 'Invalid Request: id must be a string or integer'),
        httpStatus: 400,
      };
    }
    const id = hasId ? message.id : undefined;

    if (message.jsonrpc !== '2.0' || typeof message.method !== 'string' || message.method.length === 0) {
      return {
        response: makeErrorResponse(id, ERROR_CODES.INVALID_REQUEST, 'Invalid Request'),
        httpStatus: 400,
      };
    }

    if (message.params !== undefined && !isPlainObject(message.params)) {
      return {
        response: makeErrorResponse(id, ERROR_CODES.INVALID_REQUEST, 'Invalid Request: params must be an object'),
        httpStatus: 400,
      };
    }

    // Notifications carry no id and receive no JSON-RPC response.
    if (!hasId) {
      return { response: null, httpStatus: 202 };
    }

    const method = message.method;
    const params = message.params;

    try {
      const hasModernMeta = isPlainObject(params) && isPlainObject(params._meta) &&
        Object.hasOwn(params._meta, 'io.modelcontextprotocol/protocolVersion');

      // Legacy initialize handshake (for 2025-11-25 and earlier clients such as Claude Code). A request framed as
      // 2026-07-28 (modern _meta) never takes it: initialize was removed in that revision, so it falls through to
      // the modern path and gets Method not found (HTTP 404), as the spec requires for removed methods.
      if (method === 'initialize' && !hasModernMeta) {
        const requested = typeof params?.protocolVersion === 'string' ? params.protocolVersion : null;
        const negotiated = requested && LEGACY_VERSIONS.includes(requested) ? requested : '2025-11-25';
        return {
          response: makeResultResponse(id, {
            protocolVersion: negotiated,
            capabilities: buildCapabilities(),
            serverInfo: index.serverInfo,
            instructions: SERVER_INSTRUCTIONS,
          }),
          httpStatus: 200,
          legacyInitialized: negotiated,
        };
      }

      const useLegacy = Boolean(context.legacy) && !hasModernMeta;

      if (!useLegacy) {
        const metaCheck = validateModernMeta(params);
        if (!metaCheck.ok) {
          return {
            response: makeErrorResponse(id, metaCheck.code, metaCheck.message, metaCheck.data),
            httpStatus: metaCheck.httpStatus,
          };
        }
      }

      if (method === 'server/discover') {
        return {
          response: makeResultResponse(
            id,
            wrapModernResult({
              supportedVersions: [...SUPPORTED_VERSIONS],
              capabilities: buildCapabilities(),
              instructions: SERVER_INSTRUCTIONS,
            }),
          ),
          httpStatus: 200,
        };
      }

      if (method === 'skills/list') {
        const page = paginate(index.skills, params?.cursor, skillsPageSize);
        if (!page.ok) {
          return {
            response: makeErrorResponse(id, ERROR_CODES.INVALID_PARAMS, page.message),
            httpStatus: 200,
          };
        }
        const payload = { skills: page.page };
        if (page.nextCursor !== undefined) payload.nextCursor = page.nextCursor;
        return {
          response: makeResultResponse(id, wrapModernResult(payload)),
          httpStatus: 200,
        };
      }

      if (method === 'skills/get') {
        const uri = params?.uri;
        if (typeof uri !== 'string' || uri.length === 0) {
          return {
            response: makeErrorResponse(id, ERROR_CODES.INVALID_PARAMS, 'Missing or invalid "uri" parameter'),
            httpStatus: 200,
          };
        }
        const skill = index.skillsByUri.get(uri);
        if (!skill) {
          return {
            response: makeErrorResponse(id, ERROR_CODES.INVALID_PARAMS, `No skill is served at ${uri}`),
            httpStatus: 200,
          };
        }
        return {
          response: makeResultResponse(id, wrapModernResult({ skill })),
          httpStatus: 200,
        };
      }

      if (method === 'resources/list') {
        const page = paginate(index.resources, params?.cursor, resourcesPageSize);
        if (!page.ok) {
          return {
            response: makeErrorResponse(id, ERROR_CODES.INVALID_PARAMS, page.message),
            httpStatus: 200,
          };
        }
        const payload = { resources: page.page };
        if (page.nextCursor !== undefined) payload.nextCursor = page.nextCursor;
        return {
          response: makeResultResponse(id, useLegacy ? payload : wrapModernResult(payload)),
          httpStatus: 200,
        };
      }

      if (method === 'resources/templates/list') {
        const page = paginate([], params?.cursor, resourcesPageSize);
        if (!page.ok) {
          return {
            response: makeErrorResponse(id, ERROR_CODES.INVALID_PARAMS, page.message),
            httpStatus: 200,
          };
        }
        const payload = { resourceTemplates: [] };
        return {
          response: makeResultResponse(id, useLegacy ? payload : wrapModernResult(payload)),
          httpStatus: 200,
        };
      }

      if (method === 'resources/read') {
        const uri = params?.uri;
        if (typeof uri !== 'string' || uri.length === 0) {
          return {
            response: makeErrorResponse(id, ERROR_CODES.INVALID_PARAMS, 'Missing or invalid "uri" parameter'),
            httpStatus: 200,
          };
        }
        const resource = index.resourcesByUri.get(uri);
        if (!resource) {
          return {
            response: makeErrorResponse(id, ERROR_CODES.INVALID_PARAMS, 'Resource not found', { uri }),
            httpStatus: 200,
          };
        }
        const payload = { contents: [resource.content] };
        return {
          response: makeResultResponse(id, useLegacy ? payload : wrapModernResult(payload)),
          httpStatus: 200,
        };
      }

      if (useLegacy && method === 'ping') {
        return {
          response: makeResultResponse(id, {}),
          httpStatus: 200,
        };
      }

      return {
        response: makeErrorResponse(id, ERROR_CODES.METHOD_NOT_FOUND, `Method not found: ${method}`),
        httpStatus: 404,
      };
    } catch (err) {
      return {
        response: makeErrorResponse(
          id,
          ERROR_CODES.INTERNAL_ERROR,
          err instanceof Error ? err.message : 'Internal error',
        ),
        httpStatus: 500,
      };
    }
  }

  function handleMessage(message, context = {}) {
    return handleMessageWithStatus(message, context).response;
  }

  return {
    index,
    handleMessage,
    handleMessageWithStatus,
  };
}
