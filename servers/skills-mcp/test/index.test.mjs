import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT, departments, listDirs } from '../../../scripts/lib.mjs';
import {
  ERROR_CODES,
  MAX_BYTES_PER_SKILL,
  MAX_RESOURCES_PER_SKILL,
  PROTOCOL_VERSION,
  buildSkillIndex,
  createHandler,
  parseFrontmatterFromRaw,
} from '../index.mjs';

const MODERN_META = {
  'io.modelcontextprotocol/protocolVersion': PROTOCOL_VERSION,
  'io.modelcontextprotocol/clientInfo': { name: 'skills-mcp-test', version: '1.0.0' },
  'io.modelcontextprotocol/clientCapabilities': {},
};

function makeRequest(id, method, extraParams = {}) {
  return {
    jsonrpc: '2.0',
    id,
    method,
    params: {
      _meta: MODERN_META,
      ...extraParams,
    },
  };
}

function listAllSkills(handler) {
  const collected = [];
  const seenCursors = new Set();
  let cursor;
  let pages = 0;

  while (true) {
    pages++;
    const params = cursor !== undefined ? { cursor } : {};
    const res = handler.handleMessage(makeRequest(`list-${pages}`, 'skills/list', params));
    assert.equal(res.error, undefined, `unexpected error on page ${pages}: ${JSON.stringify(res.error)}`);
    assert.equal(res.result.resultType, 'complete');
    assert.equal(res.result.cacheScope, 'public');
    assert.ok(Number.isInteger(res.result.ttlMs) && res.result.ttlMs >= 0);
    collected.push(...res.result.skills);

    if (res.result.nextCursor === undefined) break;
    assert.equal(typeof res.result.nextCursor, 'string');
    assert.ok(!seenCursors.has(res.result.nextCursor), 'cursor loop detected');
    seenCursors.add(res.result.nextCursor);
    cursor = res.result.nextCursor;
  }

  return { skills: collected, pages };
}

const repoIndex = buildSkillIndex();
const repoHandler = createHandler(repoIndex);

test('catalog count matches every department skill folder on disk', () => {
  let expectedCount = 0;
  for (const dept of departments()) {
    expectedCount += listDirs(join(ROOT, 'departments', dept, 'skills')).length;
  }
  assert.ok(expectedCount > 0, 'expected at least one skill folder in repo');
  const { skills } = listAllSkills(repoHandler);
  assert.equal(skills.length, expectedCount);
});

test('every listed skill has valid digests, byte sizes, frontmatter parity, and URI naming', () => {
  const { skills } = listAllSkills(repoHandler);
  const digestRe = /^sha256:[0-9a-f]{64}$/;

  for (const skill of skills) {
    assert.ok(skill.uri.startsWith('skill://') && skill.uri.endsWith('/SKILL.md'), `unexpected URI: ${skill.uri}`);
    const prefix = skill.uri.slice(0, -'/SKILL.md'.length);
    const finalSegment = prefix.split('/').at(-1);
    assert.equal(
      finalSegment,
      skill.frontmatter.name,
      `final URI segment "${finalSegment}" must equal frontmatter.name "${skill.frontmatter.name}"`,
    );

    assert.ok(Array.isArray(skill.resources), `resources must be an array for ${skill.uri}`);
    assert.ok(skill.resources.length >= 1 && skill.resources.length <= MAX_RESOURCES_PER_SKILL);

    const seenUris = new Set();
    let totalBytes = 0;
    let foundSkillMd = false;

    for (const resEntry of skill.resources) {
      assert.ok(!seenUris.has(resEntry.uri), `duplicate resource URI ${resEntry.uri}`);
      seenUris.add(resEntry.uri);
      assert.ok(resEntry.uri.startsWith(`${prefix}/`), `resource ${resEntry.uri} outside skill prefix ${prefix}`);
      assert.match(resEntry.digest, digestRe, `invalid digest format for ${resEntry.uri}`);
      assert.ok(Number.isInteger(resEntry.size) && resEntry.size >= 0);
      totalBytes += resEntry.size;

      const readRes = repoHandler.handleMessage(makeRequest('read', 'resources/read', { uri: resEntry.uri }));
      assert.equal(readRes.error, undefined, `resources/read failed for ${resEntry.uri}`);
      assert.equal(readRes.result.resultType, 'complete');
      assert.equal(readRes.result.cacheScope, 'public');
      assert.equal(readRes.result.contents.length, 1);

      const content = readRes.result.contents[0];
      assert.equal(content.uri, resEntry.uri);
      const bytes =
        typeof content.text === 'string'
          ? Buffer.from(content.text, 'utf8')
          : Buffer.from(content.blob, 'base64');

      assert.equal(bytes.byteLength, resEntry.size, `size mismatch for ${resEntry.uri}`);
      const actualDigest = `sha256:${createHash('sha256').update(bytes).digest('hex')}`;
      assert.equal(actualDigest, resEntry.digest, `digest mismatch for ${resEntry.uri}`);

      // Independent of the server: the digest and size must match the file's raw bytes on disk.
      const [dept, skillFolder, ...fileParts] = resEntry.uri.slice('skill://'.length).split('/');
      const diskPath = join(ROOT, 'departments', dept, 'skills', skillFolder, ...fileParts);
      const diskBytes = readFileSync(diskPath);
      assert.equal(diskBytes.byteLength, resEntry.size, `size differs from disk for ${resEntry.uri}`);
      assert.equal(
        `sha256:${createHash('sha256').update(diskBytes).digest('hex')}`,
        resEntry.digest,
        `digest differs from disk bytes for ${resEntry.uri}`,
      );

      if (resEntry.uri === skill.uri) {
        foundSkillMd = true;
        assert.equal(content.mimeType, 'text/markdown');
        const parsedFm = parseFrontmatterFromRaw(content.text);
        assert.deepStrictEqual(parsedFm, skill.frontmatter, `frontmatter mismatch for ${skill.uri}`);
      }
    }

    assert.ok(foundSkillMd, `SKILL.md entry missing from resources of ${skill.uri}`);
    assert.ok(totalBytes <= MAX_BYTES_PER_SKILL);
  }
});

test('skills/list pagination visits every skill once without splitting resources', () => {
  const smallPageHandler = createHandler(repoIndex, { skillsPageSize: 7 });
  const { skills: paginated, pages } = listAllSkills(smallPageHandler);
  assert.ok(pages > 1, 'expected multiple pages');

  const uris = paginated.map((s) => s.uri);
  assert.equal(new Set(uris).size, repoIndex.skills.length, 'each skill must appear exactly once');
  assert.deepStrictEqual(
    uris,
    repoIndex.skills.map((s) => s.uri),
  );

  for (const listed of paginated) {
    const got = smallPageHandler.handleMessage(makeRequest('get', 'skills/get', { uri: listed.uri }));
    assert.equal(got.error, undefined);
    assert.deepStrictEqual(listed.resources, got.result.skill.resources, `resources split for ${listed.uri}`);
  }
});

test('skills/list rejects invalid and out-of-range cursors with -32602', () => {
  const badCursors = ['', 'not-base64!!!', Buffer.from('{"offset":0}').toString('base64url'), Buffer.from('{"offset":999999}').toString('base64url'), 123];
  for (const cursor of badCursors) {
    const res = repoHandler.handleMessage(makeRequest('bad-cursor', 'skills/list', { cursor }));
    assert.equal(res.error?.code, ERROR_CODES.INVALID_PARAMS, `expected -32602 for cursor ${JSON.stringify(cursor)}`);
  }
});

test('skills/get matches every listed entry and rejects unknown or traversal URIs with -32602', () => {
  for (const expected of repoIndex.skills) {
    const res = repoHandler.handleMessage(makeRequest('get', 'skills/get', { uri: expected.uri }));
    assert.equal(res.error, undefined);
    assert.equal(res.result.resultType, 'complete');
    assert.equal(res.result.cacheScope, 'public');
    assert.ok(Number.isInteger(res.result.ttlMs) && res.result.ttlMs >= 0);
    assert.deepStrictEqual(res.result.skill, expected);
  }

  const firstSkill = repoIndex.skills[0];
  const firstRef = firstSkill.resources.find((r) => r.uri !== firstSkill.uri);
  const badUris = [
    'skill://sales/does-not-exist/SKILL.md',
    'skill://sales/qualify-lead',
    'skill://sales/qualify-lead/',
    'skill://sales/qualify-lead/../qualify-lead/SKILL.md',
    'skill://sales/qualify-lead/%2e%2e/qualify-lead/SKILL.md',
    'skill://sales/../../package.json',
    'file:///etc/passwd',
    'https://example.com/SKILL.md',
    '__proto__',
    'constructor',
    '',
  ];
  if (firstRef) badUris.push(firstRef.uri);

  for (const uri of badUris) {
    const getRes = repoHandler.handleMessage(makeRequest('bad-get', 'skills/get', { uri }));
    assert.equal(getRes.error?.code, ERROR_CODES.INVALID_PARAMS, `skills/get should reject ${uri}`);
  }

  const badReadUris = [
    'skill://sales/does-not-exist/SKILL.md',
    'skill://sales/qualify-lead/../qualify-lead/SKILL.md',
    'skill://sales/qualify-lead/%2e%2e/qualify-lead/SKILL.md',
    'skill://sales/qualify-lead/references/../../SKILL.md',
    'file:///etc/passwd',
    'https://example.com/SKILL.md',
    '__proto__',
    'constructor',
    '',
  ];
  for (const uri of badReadUris) {
    const readRes = repoHandler.handleMessage(makeRequest('bad-read', 'resources/read', { uri }));
    assert.equal(readRes.error?.code, ERROR_CODES.INVALID_PARAMS, `resources/read should reject ${uri}`);
  }
});

test('CRLF files preserve raw bytes in digest, size, frontmatter, and resources/read round-trip', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'skills-mcp-crlf-'));
  try {
    const skillDir = join(tmp, 'departments', 'demo', 'skills', 'crlf-skill');
    const refDir = join(skillDir, 'references');
    mkdirSync(refDir, { recursive: true });
    writeFileSync(join(tmp, 'package.json'), JSON.stringify({ version: '1.2.3' }));

    const skillText =
      '---\r\n' +
      'name: crlf-skill\r\n' +
      'description: Tests raw CRLF byte preservation for digests and reads.\r\n' +
      'license: MIT\r\n' +
      'metadata:\r\n' +
      '  custom: keep-verbatim\r\n' +
      '---\r\n\r\n' +
      '# CRLF Skill\r\n\r\nLine one.\r\nLine two.\r\n';
    const refText = '# Reference\r\n\r\nAlpha\r\nBeta\r\n';

    const skillBytes = Buffer.from(skillText, 'utf8');
    const refBytes = Buffer.from(refText, 'utf8');
    writeFileSync(join(skillDir, 'SKILL.md'), skillBytes);
    writeFileSync(join(refDir, 'note.md'), refBytes);

    const expectedSkillDigest = `sha256:${createHash('sha256').update(skillBytes).digest('hex')}`;
    const expectedLfDigest = `sha256:${createHash('sha256').update(Buffer.from(skillText.replace(/\r\n/g, '\n'), 'utf8')).digest('hex')}`;
    assert.notEqual(expectedSkillDigest, expectedLfDigest, 'test precondition: CRLF and LF digests must differ');

    const expectedRefDigest = `sha256:${createHash('sha256').update(refBytes).digest('hex')}`;

    const fixtureIndex = buildSkillIndex({ root: tmp, depts: ['demo'] });
    const fixtureHandler = createHandler(fixtureIndex);

    const got = fixtureHandler.handleMessage(
      makeRequest('get-crlf', 'skills/get', { uri: 'skill://demo/crlf-skill/SKILL.md' }),
    );
    assert.equal(got.error, undefined);
    assert.deepStrictEqual(got.result.skill.frontmatter, {
      name: 'crlf-skill',
      description: 'Tests raw CRLF byte preservation for digests and reads.',
      license: 'MIT',
      metadata: { custom: 'keep-verbatim' },
    });

    const skillResMeta = got.result.skill.resources.find((r) => r.uri === 'skill://demo/crlf-skill/SKILL.md');
    const refResMeta = got.result.skill.resources.find((r) => r.uri === 'skill://demo/crlf-skill/references/note.md');
    assert.equal(skillResMeta.size, skillBytes.byteLength);
    assert.equal(skillResMeta.digest, expectedSkillDigest);
    assert.equal(refResMeta.size, refBytes.byteLength);
    assert.equal(refResMeta.digest, expectedRefDigest);

    const readSkill = fixtureHandler.handleMessage(
      makeRequest('read-crlf-skill', 'resources/read', { uri: 'skill://demo/crlf-skill/SKILL.md' }),
    );
    assert.equal(readSkill.error, undefined);
    const roundTrippedSkill = Buffer.from(readSkill.result.contents[0].text, 'utf8');
    assert.ok(roundTrippedSkill.equals(skillBytes), 'SKILL.md text must round-trip to exact CRLF bytes');

    const readRef = fixtureHandler.handleMessage(
      makeRequest('read-crlf-ref', 'resources/read', { uri: 'skill://demo/crlf-skill/references/note.md' }),
    );
    assert.equal(readRef.error, undefined);
    const roundTrippedRef = Buffer.from(readRef.result.contents[0].text, 'utf8');
    assert.ok(roundTrippedRef.equals(refBytes), 'reference text must round-trip to exact CRLF bytes');
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('buildSkillIndex fails startup loudly on name mismatch, >512 files, or >16 MiB', () => {
  // 1. Name mismatch
  const tmpMismatch = mkdtempSync(join(tmpdir(), 'skills-mcp-mismatch-'));
  try {
    const dir = join(tmpMismatch, 'departments', 'demo', 'skills', 'folder-name');
    mkdirSync(dir, { recursive: true });
    writeFileSync(
      join(dir, 'SKILL.md'),
      '---\nname: other-name\ndescription: Mismatched skill name.\n---\n# Body\n',
    );
    assert.throws(() => buildSkillIndex({ root: tmpMismatch, depts: ['demo'] }), /must equal folder name/);
  } finally {
    rmSync(tmpMismatch, { recursive: true, force: true });
  }

  // 2. Exceeds 512 files
  const tmpFiles = mkdtempSync(join(tmpdir(), 'skills-mcp-files-'));
  try {
    const dir = join(tmpFiles, 'departments', 'demo', 'skills', 'too-many');
    const refDir = join(dir, 'references');
    mkdirSync(refDir, { recursive: true });
    writeFileSync(
      join(dir, 'SKILL.md'),
      '---\nname: too-many\ndescription: Too many files in one skill.\n---\n# Body\n',
    );
    for (let i = 0; i < MAX_RESOURCES_PER_SKILL; i++) {
      writeFileSync(join(refDir, `f-${String(i).padStart(4, '0')}.txt`), 'x');
    }
    assert.throws(() => buildSkillIndex({ root: tmpFiles, depts: ['demo'] }), /exceeding the 512-file limit/);
  } finally {
    rmSync(tmpFiles, { recursive: true, force: true });
  }

  // 3. Exceeds 16 MiB
  const tmpBytes = mkdtempSync(join(tmpdir(), 'skills-mcp-bytes-'));
  try {
    const dir = join(tmpBytes, 'departments', 'demo', 'skills', 'too-big');
    const refDir = join(dir, 'references');
    mkdirSync(refDir, { recursive: true });
    writeFileSync(
      join(dir, 'SKILL.md'),
      '---\nname: too-big\ndescription: Exceeds the 16 MiB skill limit.\n---\n# Body\n',
    );
    writeFileSync(join(refDir, 'huge.txt'), Buffer.alloc(MAX_BYTES_PER_SKILL + 1, 0x61));
    assert.throws(() => buildSkillIndex({ root: tmpBytes, depts: ['demo'] }), /16 MiB/);
  } finally {
    rmSync(tmpBytes, { recursive: true, force: true });
  }
});
