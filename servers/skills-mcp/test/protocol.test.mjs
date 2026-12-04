import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../../../scripts/lib.mjs';
import {
  ERROR_CODES,
  PROTOCOL_VERSION,
  SERVER_NAME,
  SKILLS_EXTENSION_ID,
  buildSkillIndex,
  createHandler,
} from '../index.mjs';

const MODERN_META = {
  'io.modelcontextprotocol/protocolVersion': PROTOCOL_VERSION,
  'io.modelcontextprotocol/clientInfo': { name: 'protocol-test', version: '1.0.0' },
  'io.modelcontextprotocol/clientCapabilities': {},
};

const index = buildSkillIndex();
const handler = createHandler(index);
const rootVersion = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version;

test('server/discover returns required revision 2026-07-28 shape and capabilities', () => {
  const outcome = handler.handleMessageWithStatus({
    jsonrpc: '2.0',
    id: 'discover-1',
    method: 'server/discover',
    params: { _meta: MODERN_META },
  });

  assert.equal(outcome.httpStatus, 200);
  const res = outcome.response;
  assert.equal(res.jsonrpc, '2.0');
  assert.equal(res.id, 'discover-1');
  assert.equal(res.error, undefined);

  const result = res.result;
  assert.equal(result.resultType, 'complete');
  assert.ok(result.supportedVersions.includes(PROTOCOL_VERSION));
  assert.deepStrictEqual(result.capabilities, {
    resources: {},
    extensions: {
      [SKILLS_EXTENSION_ID]: {},
    },
  });
  assert.equal(result.capabilities.extensions[SKILLS_EXTENSION_ID].directoryRead, undefined);
  assert.deepStrictEqual(result._meta['io.modelcontextprotocol/serverInfo'], {
    name: SERVER_NAME,
    version: rootVersion,
  });
  assert.equal(typeof result.instructions, 'string');
  assert.match(result.instructions, /skills\/list/);
  assert.ok(Number.isInteger(result.ttlMs) && result.ttlMs >= 0);
  assert.equal(result.cacheScope, 'public');
});

test('missing or invalid _meta returns -32602 with HTTP status 400', () => {
  const cases = [
    { name: 'no params', params: undefined },
    { name: 'no _meta', params: {} },
    { name: 'non-object _meta', params: { _meta: 'bad' } },
    {
      name: 'missing protocolVersion',
      params: { _meta: { 'io.modelcontextprotocol/clientCapabilities': {} } },
    },
    {
      name: 'missing clientCapabilities',
      params: { _meta: { 'io.modelcontextprotocol/protocolVersion': PROTOCOL_VERSION } },
    },
    {
      name: 'non-object clientCapabilities',
      params: {
        _meta: {
          'io.modelcontextprotocol/protocolVersion': PROTOCOL_VERSION,
          'io.modelcontextprotocol/clientCapabilities': [],
        },
      },
    },
    {
      name: 'non-object clientInfo',
      params: {
        _meta: {
          'io.modelcontextprotocol/protocolVersion': PROTOCOL_VERSION,
          'io.modelcontextprotocol/clientCapabilities': {},
          'io.modelcontextprotocol/clientInfo': 'bad',
        },
      },
    },
  ];

  for (const tc of cases) {
    const req = { jsonrpc: '2.0', id: 1, method: 'skills/list' };
    if (tc.params !== undefined) req.params = tc.params;
    const outcome = handler.handleMessageWithStatus(req);
    assert.equal(outcome.httpStatus, 400, `${tc.name}: expected httpStatus 400`);
    assert.equal(outcome.response.error?.code, ERROR_CODES.INVALID_PARAMS, `${tc.name}: expected -32602`);
  }
});

test('unsupported protocol version returns -32022 UnsupportedProtocolVersionError', () => {
  const outcome = handler.handleMessageWithStatus({
    jsonrpc: '2.0',
    id: 2,
    method: 'skills/list',
    params: {
      _meta: {
        'io.modelcontextprotocol/protocolVersion': '1900-01-01',
        'io.modelcontextprotocol/clientCapabilities': {},
      },
    },
  });

  assert.equal(outcome.httpStatus, 400);
  assert.equal(outcome.response.error?.code, ERROR_CODES.UNSUPPORTED_PROTOCOL_VERSION);
  assert.equal(outcome.response.error?.data?.requested, '1900-01-01');
  assert.ok(outcome.response.error?.data?.supported.includes(PROTOCOL_VERSION));
});

test('unknown methods and undeclared resources/directory/read return -32601 with HTTP 404', () => {
  for (const method of ['resources/directory/read', 'tools/list', 'prompts/list', 'subscriptions/listen', 'nope/method']) {
    const outcome = handler.handleMessageWithStatus({
      jsonrpc: '2.0',
      id: 3,
      method,
      params: { _meta: MODERN_META },
    });
    assert.equal(outcome.httpStatus, 404, `${method}: expected httpStatus 404`);
    assert.equal(outcome.response.error?.code, ERROR_CODES.METHOD_NOT_FOUND, `${method}: expected -32601`);
  }
});

test('invalid JSON-RPC messages return -32600 and notifications return null', () => {
  const nullId = handler.handleMessageWithStatus({ jsonrpc: '2.0', id: null, method: 'server/discover' });
  assert.equal(nullId.httpStatus, 400);
  assert.equal(nullId.response.error?.code, ERROR_CODES.INVALID_REQUEST);
  assert.equal(Object.hasOwn(nullId.response, 'id'), false);

  const badVersion = handler.handleMessageWithStatus({ jsonrpc: '1.0', id: 1, method: 'server/discover' });
  assert.equal(badVersion.httpStatus, 400);
  assert.equal(badVersion.response.error?.code, ERROR_CODES.INVALID_REQUEST);

  const notif = handler.handleMessageWithStatus({ jsonrpc: '2.0', method: 'notifications/initialized' });
  assert.equal(notif.response, null);
  assert.equal(notif.httpStatus, 202);
});

test('resources/list and resources/templates/list conform to base Resources spec', () => {
  const collected = [];
  let cursor;
  while (true) {
    const res = handler.handleMessage({
      jsonrpc: '2.0',
      id: 'rl',
      method: 'resources/list',
      params: { _meta: MODERN_META, ...(cursor !== undefined ? { cursor } : {}) },
    });
    assert.equal(res.error, undefined);
    assert.equal(res.result.resultType, 'complete');
    assert.equal(res.result.cacheScope, 'public');
    assert.ok(Number.isInteger(res.result.ttlMs) && res.result.ttlMs >= 0);
    collected.push(...res.result.resources);
    if (res.result.nextCursor === undefined) break;
    cursor = res.result.nextCursor;
  }
  assert.equal(collected.length, index.resources.length);
  const firstSkillMd = collected.find((r) => r.uri.endsWith('/SKILL.md'));
  assert.ok(firstSkillMd);
  assert.equal(firstSkillMd.mimeType, 'text/markdown');
  assert.equal(typeof firstSkillMd.name, 'string');
  assert.equal(typeof firstSkillMd.description, 'string');
  assert.ok(Number.isInteger(firstSkillMd.size) && firstSkillMd.size > 0);

  const templatesRes = handler.handleMessage({
    jsonrpc: '2.0',
    id: 'rtl',
    method: 'resources/templates/list',
    params: { _meta: MODERN_META },
  });
  assert.equal(templatesRes.error, undefined);
  assert.equal(templatesRes.result.resultType, 'complete');
  assert.deepStrictEqual(templatesRes.result.resourceTemplates, []);
  assert.equal(templatesRes.result.cacheScope, 'public');
});

test('initialize framed as 2026-07-28 (modern _meta) is a removed method: 404 / Method not found', () => {
  const outcome = handler.handleMessageWithStatus({
    jsonrpc: '2.0',
    id: 'init-modern',
    method: 'initialize',
    params: { _meta: MODERN_META },
  });
  assert.equal(outcome.httpStatus, 404);
  assert.equal(outcome.response.error.code, ERROR_CODES.METHOD_NOT_FOUND);
  assert.equal(outcome.response.id, 'init-modern');
  assert.equal(outcome.legacyInitialized, undefined);
});

test('legacy initialize handshake and post-initialize calls work without modern _meta', () => {
  const initOutcome = handler.handleMessageWithStatus({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2025-11-25',
      capabilities: {},
      clientInfo: { name: 'legacy-client', version: '0.1.0' },
    },
  });

  assert.equal(initOutcome.httpStatus, 200);
  assert.equal(initOutcome.legacyInitialized, '2025-11-25');
  assert.equal(initOutcome.response.result.protocolVersion, '2025-11-25');
  assert.deepStrictEqual(initOutcome.response.result.serverInfo, {
    name: SERVER_NAME,
    version: rootVersion,
  });
  assert.deepStrictEqual(initOutcome.response.result.capabilities, {
    resources: {},
    extensions: {
      [SKILLS_EXTENSION_ID]: {},
    },
  });

  const listRes = handler.handleMessage(
    { jsonrpc: '2.0', id: 2, method: 'skills/list', params: {} },
    { legacy: true },
  );
  assert.equal(listRes.error, undefined);
  assert.ok(listRes.result.skills.length > 0);

  const skillUri = listRes.result.skills[0].uri;
  const readRes = handler.handleMessage(
    { jsonrpc: '2.0', id: 3, method: 'resources/read', params: { uri: skillUri } },
    { legacy: true },
  );
  assert.equal(readRes.error, undefined);
  assert.equal(readRes.result.contents[0].uri, skillUri);
});
