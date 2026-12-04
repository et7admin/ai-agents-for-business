import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  ERROR_CODES,
  PROTOCOL_VERSION,
  SKILLS_EXTENSION_ID,
  buildSkillIndex,
} from '../index.mjs';
import { createHttpServer } from '../http.mjs';

const MODERN_META = {
  'io.modelcontextprotocol/protocolVersion': PROTOCOL_VERSION,
  'io.modelcontextprotocol/clientInfo': { name: 'transport-e2e-test', version: '1.0.0' },
  'io.modelcontextprotocol/clientCapabilities': {},
};

const index = buildSkillIndex();

async function startTestHttpServer(options = {}) {
  const server = createHttpServer({ index, ...options });
  await new Promise((resolveListen, rejectListen) => {
    server.once('error', rejectListen);
    server.listen(0, '127.0.0.1', resolveListen);
  });
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}/mcp`;
  const close = () =>
    new Promise((resolveClose) => {
      server.closeAllConnections?.();
      server.close(() => resolveClose());
    });
  return { server, baseUrl, close };
}

function modernHeaders(method, extra = {}) {
  return {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    'MCP-Protocol-Version': PROTOCOL_VERSION,
    'Mcp-Method': method,
    ...extra,
  };
}

test('HTTP end-to-end: discover -> list -> get -> read, transport rules, and clean shutdown', async () => {
  const { baseUrl, close } = await startTestHttpServer({ maxBodyBytes: 4096 });
  try {
    // 1. server/discover
    const discResp = await fetch(baseUrl, {
      method: 'POST',
      headers: modernHeaders('server/discover'),
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'server/discover',
        params: { _meta: MODERN_META },
      }),
    });
    assert.equal(discResp.status, 200);
    assert.match(discResp.headers.get('content-type') ?? '', /^application\/json/i);
    const discBody = await discResp.json();
    assert.equal(discBody.result.resultType, 'complete');
    assert.deepStrictEqual(discBody.result.capabilities.extensions, { [SKILLS_EXTENSION_ID]: {} });

    // 2. skills/list across all pages
    const allSkills = [];
    let cursor;
    while (true) {
      const listResp = await fetch(baseUrl, {
        method: 'POST',
        headers: modernHeaders('skills/list'),
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 2,
          method: 'skills/list',
          params: { _meta: MODERN_META, ...(cursor !== undefined ? { cursor } : {}) },
        }),
      });
      assert.equal(listResp.status, 200);
      const listBody = await listResp.json();
      allSkills.push(...listBody.result.skills);
      if (listBody.result.nextCursor === undefined) break;
      cursor = listBody.result.nextCursor;
    }
    assert.equal(allSkills.length, index.skills.length);

    // 3. skills/get
    const targetSkill = allSkills[0];
    const getResp = await fetch(baseUrl, {
      method: 'POST',
      headers: modernHeaders('skills/get'),
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 3,
        method: 'skills/get',
        params: { _meta: MODERN_META, uri: targetSkill.uri },
      }),
    });
    assert.equal(getResp.status, 200);
    const getBody = await getResp.json();
    assert.deepStrictEqual(getBody.result.skill, targetSkill);

    // 4. resources/read (plain Mcp-Name header)
    const readResp = await fetch(baseUrl, {
      method: 'POST',
      headers: modernHeaders('resources/read', { 'Mcp-Name': targetSkill.uri }),
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 4,
        method: 'resources/read',
        params: { _meta: MODERN_META, uri: targetSkill.uri },
      }),
    });
    assert.equal(readResp.status, 200);
    const readBody = await readResp.json();
    const rawBytes = Buffer.from(readBody.result.contents[0].text, 'utf8');
    const skillMeta = targetSkill.resources.find((r) => r.uri === targetSkill.uri);
    assert.equal(rawBytes.byteLength, skillMeta.size);
    assert.equal(`sha256:${createHash('sha256').update(rawBytes).digest('hex')}`, skillMeta.digest);

    // 5. resources/read with Base64 sentinel Mcp-Name header
    const b64Name = `=?base64?${Buffer.from(targetSkill.uri, 'utf8').toString('base64')}?=`;
    const b64Resp = await fetch(baseUrl, {
      method: 'POST',
      headers: modernHeaders('resources/read', { 'Mcp-Name': b64Name }),
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 5,
        method: 'resources/read',
        params: { _meta: MODERN_META, uri: targetSkill.uri },
      }),
    });
    assert.equal(b64Resp.status, 200);

    // 6. Origin validation: remote origin rejected with 403; loopback allowed
    const badOrigin = await fetch(baseUrl, {
      method: 'POST',
      headers: { ...modernHeaders('server/discover'), Origin: 'https://evil.example' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 6,
        method: 'server/discover',
        params: { _meta: MODERN_META },
      }),
    });
    assert.equal(badOrigin.status, 403);

    const loopbackOrigin = await fetch(baseUrl, {
      method: 'POST',
      headers: { ...modernHeaders('server/discover'), Origin: 'http://localhost:6274' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 7,
        method: 'server/discover',
        params: { _meta: MODERN_META },
      }),
    });
    assert.equal(loopbackOrigin.status, 200);

    // 7. GET and DELETE return 405 Method Not Allowed (no GET SSE stream)
    const getMethod = await fetch(baseUrl, { method: 'GET' });
    assert.equal(getMethod.status, 405);
    assert.equal(getMethod.headers.get('allow'), 'POST');

    const delMethod = await fetch(baseUrl, { method: 'DELETE' });
    assert.equal(delMethod.status, 405);

    // 7b. Liveness probe: GET /healthz is 200 "ok", HEAD has no body, POST is not a probe, other paths stay 404
    const healthUrl = new URL('/healthz', baseUrl);
    const health = await fetch(healthUrl);
    assert.equal(health.status, 200);
    assert.equal(await health.text(), 'ok');
    const healthHead = await fetch(healthUrl, { method: 'HEAD' });
    assert.equal(healthHead.status, 200);
    const healthPost = await fetch(healthUrl, { method: 'POST' });
    assert.equal(healthPost.status, 404);
    const otherPath = await fetch(new URL('/other', baseUrl));
    assert.equal(otherPath.status, 404);
    const healthBadOrigin = await fetch(healthUrl, { headers: { Origin: 'https://evil.example' } });
    assert.equal(healthBadOrigin.status, 403);

    // 8. Missing/mismatched headers return 400 + -32020 HeaderMismatch
    const missingProto = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 8,
        method: 'server/discover',
        params: { _meta: MODERN_META },
      }),
    });
    assert.equal(missingProto.status, 400);
    assert.equal((await missingProto.json()).error.code, ERROR_CODES.HEADER_MISMATCH);

    const mismatchedMethod = await fetch(baseUrl, {
      method: 'POST',
      headers: modernHeaders('skills/list'),
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 9,
        method: 'server/discover',
        params: { _meta: MODERN_META },
      }),
    });
    assert.equal(mismatchedMethod.status, 400);
    assert.equal((await mismatchedMethod.json()).error.code, ERROR_CODES.HEADER_MISMATCH);

    const missingMcpName = await fetch(baseUrl, {
      method: 'POST',
      headers: modernHeaders('resources/read'),
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 10,
        method: 'resources/read',
        params: { _meta: MODERN_META, uri: targetSkill.uri },
      }),
    });
    assert.equal(missingMcpName.status, 400);
    assert.equal((await missingMcpName.json()).error.code, ERROR_CODES.HEADER_MISMATCH);

    // 9. Unsupported protocol version header -> 400 + -32022
    const badProto = await fetch(baseUrl, {
      method: 'POST',
      headers: {
        ...modernHeaders('server/discover'),
        'MCP-Protocol-Version': '1900-01-01',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 11,
        method: 'server/discover',
        params: {
          _meta: {
            ...MODERN_META,
            'io.modelcontextprotocol/protocolVersion': '1900-01-01',
          },
        },
      }),
    });
    assert.equal(badProto.status, 400);
    assert.equal((await badProto.json()).error.code, ERROR_CODES.UNSUPPORTED_PROTOCOL_VERSION);

    // 10. Unknown method (resources/directory/read) -> 404 + -32601
    const unknownMethod = await fetch(baseUrl, {
      method: 'POST',
      headers: modernHeaders('resources/directory/read'),
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 12,
        method: 'resources/directory/read',
        params: { _meta: MODERN_META, uri: 'skill://sales/qualify-lead' },
      }),
    });
    assert.equal(unknownMethod.status, 404);
    assert.equal((await unknownMethod.json()).error.code, ERROR_CODES.METHOD_NOT_FOUND);

    // 11. Notification POST -> 202 Accepted with empty body
    const notifResp = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }),
    });
    assert.equal(notifResp.status, 202);
    assert.equal(await notifResp.text(), '');

    // 12. Body cap -> 413 Payload Too Large
    const oversized = await fetch(baseUrl, {
      method: 'POST',
      headers: modernHeaders('server/discover'),
      body: JSON.stringify({ padding: 'x'.repeat(5000) }),
    });
    assert.equal(oversized.status, 413);

    // 13. Legacy HTTP initialize + stateless 2025-11-25 request
    const legacyInit = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 13,
        method: 'initialize',
        params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'cc', version: '1.0' } },
      }),
    });
    assert.equal(legacyInit.status, 200);
    assert.equal((await legacyInit.json()).result.protocolVersion, '2025-11-25');

    const legacyList = await fetch(baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        'MCP-Protocol-Version': '2025-11-25',
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 14, method: 'skills/list', params: {} }),
    });
    assert.equal(legacyList.status, 200);
    assert.ok((await legacyList.json()).result.skills.length > 0);

    // 14. A 2025-03-26 client (no MCP-Protocol-Version header, no modern _meta) is served as legacy, so the
    //     version initialize can negotiate is one the HTTP transport actually honours.
    const init0326 = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 15,
        method: 'initialize',
        params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'old', version: '1.0' } },
      }),
    });
    assert.equal((await init0326.json()).result.protocolVersion, '2025-03-26');
    const noHeaderRead = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 16, method: 'resources/read', params: { uri: targetSkill.uri } }),
    });
    assert.equal(noHeaderRead.status, 200);
    assert.equal((await noHeaderRead.json()).result.contents[0].uri, targetSkill.uri);
  } finally {
    await close();
  }
});

function createStdioClient() {
  const stdioPath = fileURLToPath(new URL('../stdio.mjs', import.meta.url));
  const child = spawn(process.execPath, [stdioPath], {
    stdio: ['pipe', 'pipe', 'pipe'],
  });

  let stdoutBuf = '';
  let stderrBuf = '';
  const pendingLines = [];
  const waiters = [];

  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk) => {
    stdoutBuf += chunk;
    let idx = stdoutBuf.indexOf('\n');
    while (idx !== -1) {
      const line = stdoutBuf.slice(0, idx);
      stdoutBuf = stdoutBuf.slice(idx + 1);
      if (waiters.length > 0) {
        waiters.shift()(line);
      } else {
        pendingLines.push(line);
      }
      idx = stdoutBuf.indexOf('\n');
    }
  });

  child.stderr.setEncoding('utf8');
  child.stderr.on('data', (chunk) => {
    stderrBuf += chunk;
  });

  function send(msg) {
    child.stdin.write(`${JSON.stringify(msg)}\n`);
  }

  function nextResponse(timeoutMs = 5000) {
    if (pendingLines.length > 0) {
      return Promise.resolve(JSON.parse(pendingLines.shift()));
    }
    return new Promise((resolveLine, rejectLine) => {
      const timer = setTimeout(() => rejectLine(new Error('Timed out waiting for stdio response')), timeoutMs);
      waiters.push((line) => {
        clearTimeout(timer);
        try {
          resolveLine(JSON.parse(line));
        } catch (err) {
          rejectLine(err);
        }
      });
    });
  }

  function closeAndWaitExit(timeoutMs = 5000) {
    return new Promise((resolveExit, rejectExit) => {
      const timer = setTimeout(() => {
        child.kill();
        rejectExit(new Error('Timed out waiting for stdio server to exit'));
      }, timeoutMs);
      child.once('exit', (code, signal) => {
        clearTimeout(timer);
        resolveExit({ code, signal, stderr: stderrBuf });
      });
      child.stdin.end();
    });
  }

  return { child, send, nextResponse, closeAndWaitExit };
}

test('stdio end-to-end: discover -> list -> get -> read and clean EOF shutdown', async () => {
  const client = createStdioClient();
  try {
    client.send({
      jsonrpc: '2.0',
      id: 1,
      method: 'server/discover',
      params: { _meta: MODERN_META },
    });
    const disc = await client.nextResponse();
    assert.equal(disc.id, 1);
    assert.equal(disc.result.resultType, 'complete');
    assert.deepStrictEqual(disc.result.capabilities.extensions, { [SKILLS_EXTENSION_ID]: {} });

    client.send({
      jsonrpc: '2.0',
      id: 2,
      method: 'skills/list',
      params: { _meta: MODERN_META },
    });
    const list = await client.nextResponse();
    assert.equal(list.id, 2);
    assert.ok(list.result.skills.length > 0);
    const first = list.result.skills[0];

    client.send({
      jsonrpc: '2.0',
      id: 3,
      method: 'skills/get',
      params: { _meta: MODERN_META, uri: first.uri },
    });
    const got = await client.nextResponse();
    assert.equal(got.id, 3);
    assert.deepStrictEqual(got.result.skill, first);

    client.send({
      jsonrpc: '2.0',
      id: 4,
      method: 'resources/read',
      params: { _meta: MODERN_META, uri: first.uri },
    });
    const read = await client.nextResponse();
    assert.equal(read.id, 4);
    const rawBytes = Buffer.from(read.result.contents[0].text, 'utf8');
    const meta = first.resources.find((r) => r.uri === first.uri);
    assert.equal(rawBytes.byteLength, meta.size);
    assert.equal(`sha256:${createHash('sha256').update(rawBytes).digest('hex')}`, meta.digest);
  } finally {
    const exit = await client.closeAndWaitExit();
    assert.equal(exit.code, 0, `expected exit code 0, stderr: ${exit.stderr}`);
    assert.equal(exit.stderr, '');
  }
});

test('stdio legacy initialize flow works end-to-end and exits cleanly on EOF', async () => {
  const client = createStdioClient();
  try {
    client.send({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'legacy', version: '1.0' } },
    });
    const init = await client.nextResponse();
    assert.equal(init.id, 1);
    assert.equal(init.result.protocolVersion, '2025-11-25');

    // Notification must not produce a response on stdout.
    client.send({ jsonrpc: '2.0', method: 'notifications/initialized' });
    client.send({ jsonrpc: '2.0', id: 2, method: 'skills/list', params: {} });
    const list = await client.nextResponse();
    assert.equal(list.id, 2);
    assert.ok(list.result.skills.length > 0);
  } finally {
    const exit = await client.closeAndWaitExit();
    assert.equal(exit.code, 0, `expected exit code 0, stderr: ${exit.stderr}`);
    assert.equal(exit.stderr, '');
  }
});
