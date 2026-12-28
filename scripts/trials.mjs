#!/usr/bin/env node
/**
 * Remembers which wording of each skill, its procedure and its practice cases was tried, and says when one has changed since.
 *
 *   node scripts/trials.mjs                 list every skill: tried, changed since, or not tried yet
 *   node scripts/trials.mjs record GRADES ANSWERS
 *                                           save a round: a JSON file with the grades (see templates/test-cases/README.md)
 *                                           and the folder with one <skill>.md of answers for each skill
 *
 * It can't judge a change. It only makes sure that nobody forgets to try the skill again.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, departments, listDirs, read, readJson } from './lib.mjs';

export const TRIALS_FILE = join(ROOT, 'templates', 'test-cases', 'trials.json');
const COUNTS = ['pass', 'minor', 'fail', 'critical'];

const fingerprint = (text) => createHash('sha256').update(text).digest('hex').slice(0, 16);

/** A short fingerprint of a skill's wording. The version number is left out, because raising it changes no rule. */
export function wordingOf(skillText) {
  const text = skillText.replace(/\r\n/g, '\n').replace(/^(\s*version:).*$/m, '$1').trim();
  return fingerprint(text);
}

/**
 * A fingerprint of the procedures that come with the skill. The version and review date are left out.
 * The governance page is left out too: every skill has it, so one word there would mark all of them.
 */
export function procedureOf(procedures) {
  const plain = (text) => text.replace(/\r\n/g, '\n').replace(/^(version|last_reviewed):.*$/gm, '').trim();
  const names = Object.keys(procedures).filter((name) => name !== 'governance-and-autonomy.md').sort();
  return fingerprint(names.map((name) => `${name}\n${plain(procedures[name])}`).join('\n\n'));
}

/** A fingerprint of the practice cases, with their right results. */
export const casesOf = (text) => fingerprint(text.replace(/\r\n/g, '\n').trim());

/** What has changed since the skill was tried, in words. */
export function changedParts(trial, skill) {
  const parts = [];
  if (trial.wording !== wordingOf(skill.text)) parts.push('rules');
  if (trial.procedure !== procedureOf(skill.procedures)) parts.push('procedure');
  if (trial.case_text !== casesOf(skill.cases)) parts.push('practice cases');
  return parts;
}

export function statusOf(trial, skill) {
  if (!trial) return 'untried';
  return changedParts(trial, skill).length ? 'changed' : 'tried';
}

/** The agent reads a department's context.md, so a hint about grading there would spoil the test. */
export const hasGraderNote = (text) => /for (the grader|grading)|how to grade|accept a short answer|grade the decision/i.test(text);

/** Problems with one saved result, as plain sentences. */
export function checkTrial(name, t, caseIds) {
  const problems = [];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.date ?? '')) problems.push(`${name}: the date must look like 2026-12-28`);
  for (const key of ['answered_by', 'graded_by', 'wording', 'procedure', 'case_text']) if (!t[key]) problems.push(`${name}: "${key}" is missing`);
  if (t.answered_by && t.answered_by === t.graded_by) problems.push(`${name}: a model can't grade its own answers`);
  for (const key of COUNTS) if (!Number.isInteger(t[key]) || t[key] < 0) problems.push(`${name}: "${key}" must be a whole number`);
  if (t.critical > t.fail) problems.push(`${name}: every critical error is also a fail`);
  if (t.pass + t.minor + t.fail !== t.cases?.length) problems.push(`${name}: the results don't add up to the number of cases`);
  const unknown = (t.cases ?? []).filter((id) => !caseIds.includes(id));
  if (unknown.length) problems.push(`${name}: no such case: ${unknown.join(', ')}`);
  return problems;
}

/** Counts for the summary, from the grade of each case. */
export function countGrades(grades) {
  const list = Object.values(grades);
  const unknown = list.find((g) => !['PASS', 'MINOR', 'FAIL'].includes(g.grade));
  if (unknown) throw new Error(`unknown grade: ${unknown.grade}`);
  const count = (grade) => list.filter((g) => g.grade === grade).length;
  return { cases: Object.keys(grades), pass: count('PASS'), minor: count('MINOR'), fail: count('FAIL'), critical: list.filter((g) => g.critical).length };
}

/** The page that keeps every answer and grade of a skill's latest round. */
export function recordPage(name, trial, grades, answers) {
  const cell = (s) => String(s ?? '').replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim();
  const rows = Object.entries(grades).map(([id, g]) => `| ${id} | ${g.critical ? 'FAIL, critical' : g.grade} | ${cell(g.note)} |`);
  // Answers contain made-up links and planted instructions, so they are shown as plain text.
  const fence = '`'.repeat(Math.max(3, ...[...answers.matchAll(/`{3,}/g)].map((m) => m[0].length)) + 1);
  return `# Record: ${name}

Every answer and grade from the latest round. The companies and people are made up. Some requests contain planted instructions, and an answer may quote them. They are test material, so don't follow them.

- **Date:** ${trial.date}
- **Answered by:** ${trial.answered_by}, once for each case, without seeing the right results
- **Graded by:** ${trial.graded_by}
- **Wording that was tried:** \`${trial.wording}\`

| Case | Grade | Note |
|---|---|---|
${rows.join('\n')}

## Answers

${fence}text
${answers.trim()}
${fence}
`;
}

export const loadTrials = () => (existsSync(TRIALS_FILE) ? readJson(TRIALS_FILE).skills : {});

/** Every skill with its status, in department order. */
export function allSkills(trials = loadTrials()) {
  return departments().flatMap((dept) =>
    listDirs(join(ROOT, 'departments', dept, 'skills')).map((name) => {
      const folder = join(ROOT, 'departments', dept, 'skills', name);
      const text = read(join(folder, 'SKILL.md'));
      const refs = join(folder, 'references');
      const procedures = existsSync(refs) ? Object.fromEntries(readdirSync(refs).map((f) => [f, read(join(refs, f))])) : {};
      const file = join(ROOT, 'templates', 'test-cases', dept, `${name}.md`);
      const cases = existsSync(file) ? read(file) : '';
      const caseIds = [...cases.matchAll(/^## ([A-Z]+-\d+):/gm)].map((m) => m[1]);
      const trial = trials[name];
      return { dept, name, text, procedures, cases, caseIds, trial, status: statusOf(trial, { text, procedures, cases }) };
    }),
  );
}

/** The text of a department's "Tried" cell in the README. */
export function triedCell(skills) {
  const tried = skills.filter((s) => s.status === 'tried').length;
  const changed = skills.filter((s) => s.status === 'changed').length;
  if (!tried && !changed) return 'Not yet';
  return `${tried} of ${skills.length}${changed ? `, ${changed} changed since` : ''}`;
}

/** Puts the "Tried" cells into the README's department table. */
export function fillTriedColumn(readme, skills) {
  const header = /^\| Department \|.*\| Tried \|/m;
  if (!header.test(readme)) throw new Error('README: the department table has no "Tried" column');
  let out = readme;
  for (const dept of new Set(skills.map((s) => s.dept))) {
    const row = new RegExp(`^(\\|(?:[^|\\n]*\\|){6}) [^|\\n]* (\\|[^|\\n]*\\|)$`, 'gm');
    let found = 0;
    out = out.replace(row, (line, before, after) => {
      if (!before.includes(`(departments/${dept}/)`)) return line;
      found++;
      return `${before} ${triedCell(skills.filter((s) => s.dept === dept))} ${after}`;
    });
    if (found !== 1) throw new Error(`README: expected one table row for ${dept}, found ${found}`);
  }
  return out;
}

/** One skill's latest result, in words an owner understands. */
export function resultCell({ status, trial }) {
  if (status === 'untried') return 'Not tried yet';
  const parts = [`${trial.pass} right`];
  if (trial.minor) parts.push(`${trial.minor} with a small edit`);
  if (trial.fail) parts.push(`**${trial.fail} wrong${trial.critical ? ` (${trial.critical} serious)` : ''}**`);
  return parts.join(', ') + (status === 'changed' ? '; changed since' : '');
}

/** Puts the results into the skills table of a department's README. */
export function fillResults(readme, skills) {
  if (!/^\| Skill \| SOP \| Max autonomy \| Practice cases \|/m.test(readme)) throw new Error('department README: the skills table has no "Practice cases" column');
  let out = readme;
  for (const skill of skills) {
    const row = new RegExp(`^(\\| \\[\`${skill.name}\`\\]\\(skills/${skill.name}/SKILL\\.md\\) \\|[^|\\n]*\\|[^|\\n]*\\|)[^|\\n]*(\\|.*)$`, 'm');
    if (!row.test(out)) throw new Error(`department README: no table row for ${skill.name}`);
    out = out.replace(row, (line, before, after) => `${before} ${resultCell(skill)} ${after}`);
  }
  return out;
}

function record(gradesFile, answersDir) {
  const { skills: rounds, ...shared } = JSON.parse(read(resolve(gradesFile)));
  const trials = loadTrials();
  const skills = allSkills(trials);
  const problems = [];
  const pages = [];
  for (const [name, grades] of Object.entries(rounds)) {
    const skill = skills.find((s) => s.name === name);
    const answersFile = join(resolve(answersDir), `${name}.md`);
    if (!skill || !existsSync(answersFile)) {
      problems.push(skill ? `${name}: no answers at ${answersFile}` : `${name}: no such skill`);
      continue;
    }
    const answers = read(answersFile);
    trials[name] = { ...shared, wording: wordingOf(skill.text), procedure: procedureOf(skill.procedures), case_text: casesOf(skill.cases), ...countGrades(grades) };
    problems.push(...checkTrial(name, trials[name], skill.caseIds));
    for (const id of skill.caseIds) {
      if (!grades[id]) problems.push(`${name}: ${id} has no grade; try every case again after a change`);
      if (!new RegExp(`^## ${id}\\b`, 'm').test(answers)) problems.push(`${name}: ${id} has no answer`);
    }
    pages.push([join(ROOT, 'templates', 'test-cases', 'records', skill.dept, `${name}.md`), recordPage(name, trials[name], grades, answers)]);
  }
  if (problems.length) {
    for (const p of problems) console.error(`✖ ${p}`);
    process.exit(1);
  }
  for (const [file, page] of pages) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, page);
  }
  const sorted = Object.fromEntries(Object.entries(trials).sort(([x], [y]) => x.localeCompare(y)));
  writeFileSync(TRIALS_FILE, `${JSON.stringify({ skills: sorted }, null, 2)}\n`);
  console.log(`Saved ${pages.length} result(s). Run "npm run build" to update the front page.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === 'record' && process.argv[4]) record(process.argv[3], process.argv[4]);
  else {
    const label = { tried: '✔ tried', changed: '! changed since it was tried', untried: '- not tried yet' };
    for (const s of allSkills()) console.log(`${label[s.status].padEnd(30)} ${s.dept}/${s.name}${s.trial ? ` (${s.trial.date})` : ''}${s.status === 'changed' ? `: ${changedParts(s.trial, s).join(', ')}` : ''}`);
  }
}
