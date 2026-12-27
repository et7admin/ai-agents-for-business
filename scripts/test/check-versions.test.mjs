// The version check runs against real, throwaway git repositories, the way CI and a contributor run it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('../check-versions.mjs', import.meta.url));

function repo(t) {
  const dir = mkdtempSync(join(tmpdir(), 'versions-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  const write = (path, text) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  };
  const version = (dept, v) => write(`departments/${dept}/plugin.json`, JSON.stringify({ name: `business-${dept}`, version: v }));
  const commit = () => { git('add', '-A'); git('commit', '-qm', 'x'); return git('rev-parse', 'HEAD'); };
  const check = (base, env = {}) => {
    const { CI, ...rest } = process.env;
    const r = spawnSync(process.execPath, [SCRIPT, ...(base ? [base] : [])], { cwd: dir, encoding: 'utf8', env: { ...rest, ...env } });
    return { code: r.status, out: r.stdout + r.stderr };
  };
  git('init', '-q');
  for (const dept of ['sales', 'it']) {
    version(dept, '1.9.0');
    write(`departments/${dept}/skills/a/SKILL.md`, 'old wording\n');
  }
  return { dir, git, write, version, commit, check, base: commit() };
}

test('passes when no department changed', (t) => {
  const r = repo(t);
  r.write('README.md', 'new');
  r.commit();
  assert.equal(r.check(r.base).code, 0);
});

test('refuses a changed skill under the old version number, and names the department', (t) => {
  const r = repo(t);
  r.write('departments/it/skills/a/SKILL.md', 'new wording\n');
  r.commit();
  const { code, out } = r.check(r.base);
  assert.equal(code, 1);
  assert.match(out, /departments\/it\/plugin\.json/);
  assert.match(out, /1\.9\.0/);
  assert.doesNotMatch(out, /departments\/sales/);
});

test('accepts a changed skill with a higher version number', (t) => {
  const r = repo(t);
  r.write('departments/it/skills/a/SKILL.md', 'new wording\n');
  r.version('it', '1.10.0');
  r.commit();
  assert.equal(r.check(r.base).code, 0);
});

test('refuses a lower version number', (t) => {
  const r = repo(t);
  r.write('departments/it/skills/a/SKILL.md', 'new wording\n');
  r.version('it', '1.8.0');
  r.commit();
  const { code, out } = r.check(r.base);
  assert.equal(code, 1);
  assert.match(out, /higher than 1\.9\.0/);
});

test('sees changes that are not committed yet, including new files', (t) => {
  const r = repo(t);
  r.write('departments/sales/skills/b/SKILL.md', 'brand new\n');
  const { code, out } = r.check(r.base);
  assert.equal(code, 1);
  assert.match(out, /departments\/sales\/plugin\.json/);
});

test('sees a deleted skill file', (t) => {
  const r = repo(t);
  rmSync(join(r.dir, 'departments/it/skills/a/SKILL.md'));
  const { code, out } = r.check(r.base);
  assert.equal(code, 1);
  assert.match(out, /departments\/it\/plugin\.json/);
});

test('accepts a new department', (t) => {
  const r = repo(t);
  r.version('legal', '0.1.0');
  r.write('departments/legal/skills/a/SKILL.md', 'new\n');
  r.commit();
  assert.equal(r.check(r.base).code, 0);
});

test('fails in CI when the earlier commit is missing, so the check can never pass by accident', (t) => {
  const r = repo(t);
  const { code, out } = r.check('0123456789012345678901234567890123456789', { CI: 'true' });
  assert.equal(code, 1);
  assert.match(out, /can't find/i);
});

test('on a computer without the published branch, says that it was skipped', (t) => {
  const r = repo(t);
  const { code, out } = r.check();
  assert.equal(code, 0);
  assert.match(out, /skipped/i);
});
