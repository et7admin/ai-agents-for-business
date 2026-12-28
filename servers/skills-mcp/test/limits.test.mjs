// The public service must survive clients that send too much, too slowly or on too many connections.
import test from 'node:test';
import assert from 'node:assert/strict';
import { connect } from 'node:net';
import { buildSkillIndex } from '../index.mjs';
import { DEFAULT_LIMITS, DEFAULT_MAX_BODY_BYTES, createHttpServer } from '../http.mjs';

const index = buildSkillIndex();
const HEADERS = 'POST /mcp HTTP/1.1\r\nHost: localhost\r\nContent-Type: application/json\r\nAccept: application/json\r\n';

async function withServer(options, run) {
  const server = createHttpServer({ index, ...options });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  try {
    await run({ server, port: server.address().port });
  } finally {
    server.closeAllConnections();
    await new Promise((done) => server.close(done));
  }
}

/** Opens a raw connection, sends text, and collects what comes back until the server closes it. */
function rawClient(port, text) {
  const socket = connect(port, '127.0.0.1');
  let received = '';
  socket.setEncoding('utf8');
  socket.on('data', (d) => (received += d));
  socket.on('error', () => {});
  const closed = new Promise((done) => socket.once('close', () => done(received)));
  socket.write(text);
  return { socket, closed };
}

const within = (promise, ms, what) => {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, fail) => (timer = setTimeout(() => fail(new Error(`${what} took longer than ${ms} ms`)), ms))),
  ]).finally(() => clearTimeout(timer));
};

const discover = (port) =>
  fetch(`http://127.0.0.1:${port}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'skills/list', params: {} }),
  });

test('the default limits keep the worst case well inside a 256 MB machine', () => {
  assert.ok(DEFAULT_MAX_BODY_BYTES * DEFAULT_LIMITS.maxConnections <= 32 * 1024 * 1024);
  assert.ok(DEFAULT_LIMITS.requestTimeoutMs <= 15_000);
});

test('the limits are set on the server', () => {
  const server = createHttpServer({ index });
  assert.equal(server.maxConnections, DEFAULT_LIMITS.maxConnections);
  assert.equal(server.requestTimeout, DEFAULT_LIMITS.requestTimeoutMs);
  assert.ok(server.headersTimeout > 0 && server.headersTimeout <= server.requestTimeout);
  assert.equal(server.timeout, DEFAULT_LIMITS.idleTimeoutMs);
});

test('an unfinished request is closed after the time limit, and others still get answers', async () => {
  const limits = { requestTimeoutMs: 300, checkEveryMs: 50 };
  await withServer({ limits }, async ({ port }) => {
    const stuck = Array.from({ length: 40 }, () => rawClient(port, `${HEADERS}Content-Length: 60000\r\n\r\n{"jsonrpc"`));
    assert.equal((await discover(port)).status, 200);
    const answers = await within(Promise.all(stuck.map((c) => c.closed)), 5000, 'closing unfinished requests');
    for (const a of answers) assert.match(a, /^(HTTP\/1\.1 408 |$)/);
    assert.equal((await discover(port)).status, 200);
  });
});

test('a request that never stops sending gets 413 and is cut off', async () => {
  await withServer({}, async ({ port }) => {
    const { socket, closed } = rawClient(port, `${HEADERS}Transfer-Encoding: chunked\r\n\r\n`);
    const chunk = `4000\r\n${'x'.repeat(0x4000)}\r\n`;
    let sent = 0;
    const pump = setInterval(() => {
      if (socket.destroyed) return clearInterval(pump);
      for (let i = 0; i < 16; i++) socket.write(chunk);
      sent += 16 * 0x4000;
    }, 5);
    try {
      const answer = await within(closed, 5000, 'cutting off an endless request');
      if (answer) assert.match(answer, /^HTTP\/1\.1 413 /);
      assert.ok(sent < 64 * 1024 * 1024);
    } finally {
      clearInterval(pump);
    }
    assert.equal((await discover(port)).status, 200);
  });
});

test('a body sent one byte at a time is still read correctly', async () => {
  await withServer({}, async ({ port }) => {
    const body = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'skills/list', params: {} });
    const { socket, closed } = rawClient(port, `${HEADERS}Connection: close\r\nContent-Length: ${body.length}\r\n\r\n`);
    socket.setNoDelay(true);
    for (const c of body) {
      socket.write(c);
      await new Promise((r) => setImmediate(r));
    }
    assert.match(await within(closed, 5000, 'reading a slow body'), /^HTTP\/1\.1 200 /);
  });
});

test('connections over the limit are refused, and a place frees up again', async () => {
  await withServer({ limits: { maxConnections: 5 } }, async ({ port }) => {
    const held = Array.from({ length: 5 }, () => rawClient(port, HEADERS));
    await new Promise((r) => setTimeout(r, 100));
    assert.equal(await within(rawClient(port, HEADERS).closed, 2000, 'refusing a sixth connection'), '');
    for (const c of held) c.socket.destroy();
    await new Promise((r) => setTimeout(r, 100));
    assert.equal((await discover(port)).status, 200);
  });
});

test('an unexpected error answers 500 and the service keeps running', async () => {
  let broken = true;
  const handler = {
    handleMessageWithStatus: (msg) => {
      if (broken) throw new Error('secret detail');
      return { httpStatus: 200, response: { jsonrpc: '2.0', id: msg.id, result: {} } };
    },
  };
  await withServer({ handler }, async ({ port }) => {
    const res = await discover(port);
    assert.equal(res.status, 500);
    assert.doesNotMatch(await res.text(), /secret detail/);
    broken = false;
    assert.equal((await discover(port)).status, 200);
  });
});
