#!/usr/bin/env node
/**
 * Refuses a department whose files changed while its version number stayed the same.
 *
 * Installed plugins compare version numbers. If the number doesn't go up, people who already
 * installed the department never receive the change.
 *
 * Usage: node scripts/check-versions.mjs [earlier commit]   (default: origin/main, the published branch)
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const base = process.argv[2] || 'origin/main';

const git = (...args) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
  } catch {
    return null;
  }
};
const parse = (v) => /^(\d+)\.(\d+)\.(\d+)$/.exec(v ?? '')?.slice(1).map(Number);
const isHigher = (a, b) => {
  const [x, y] = [parse(a), parse(b)];
  if (!x || !y) return false;
  const i = x.findIndex((n, k) => n !== y[k]);
  return i !== -1 && x[i] > y[i];
};

const baseCommit = git('rev-parse', '--verify', '--quiet', `${base}^{commit}`)?.trim();
if (!baseCommit) {
  const message = `can't find the earlier commit "${base}", so changed departments can't be compared`;
  if (process.env.CI || process.argv[2]) {
    console.error(`✖ version check: ${message}`);
    process.exit(1);
  }
  console.log(`- version check skipped: ${message}`);
  process.exit(0);
}

const changed = git('diff', '--name-only', '--no-renames', baseCommit, '--', 'departments');
const added = git('ls-files', '--others', '--exclude-standard', '--', 'departments');
if (changed === null || added === null) {
  console.error('✖ version check: git could not list the changed files');
  process.exit(1);
}

const departments = [...new Set(`${changed}\n${added}`.split('\n').filter(Boolean).map((f) => f.split('/')[1]))].sort();
let failed = 0;
for (const dept of departments) {
  const file = `departments/${dept}/plugin.json`;
  const before = git('show', `${baseCommit}:${file}`);
  if (before === null || !existsSync(file)) continue; // a new or a removed department
  const was = JSON.parse(before).version;
  const now = JSON.parse(readFileSync(file, 'utf8')).version;
  if (isHigher(now, was)) continue;
  failed++;
  console.error(`✖ ${file}: files in this department changed, but its version is ${now}. Set one higher than ${was}, then run "npm run build". People who installed ${was} only receive the change under a new number.`);
}
if (failed) process.exit(1);
console.log(`✔ version check: ${departments.length} changed department(s), each with a new version number`);
