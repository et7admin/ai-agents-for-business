import test from 'node:test';
import assert from 'node:assert/strict';
import { allSkills, casesOf, changedParts, checkTrial, countGrades, fillResults, fillTriedColumn, loadTrials, procedureOf, recordPage, resultCell, statusOf, triedCell, wordingOf, hasGraderNote } from '../trials.mjs';

const SKILL = '---\nname: demo\nmetadata:\n  version: 0.1.0\n---\n\nAsk before you send anything.\n';
const good = { date: '2026-12-28', answered_by: 'Model A', graded_by: 'Model B', wording: 'x', procedure: 'y', case_text: 'z', cases: ['AB-01', 'AB-02'], pass: 1, minor: 1, fail: 0, critical: 0 };

test('a changed rule marks the skill, and a new version number or line ending does not', () => {
  const skill = (text) => ({ text, procedures: {}, cases: '' });
  const trial = { wording: wordingOf(SKILL), procedure: procedureOf({}), case_text: casesOf('') };
  assert.equal(statusOf(trial, skill(SKILL)), 'tried');
  assert.equal(statusOf(trial, skill(SKILL.replace('0.1.0', '0.2.0').replace(/\n/g, '\r\n'))), 'tried');
  assert.equal(statusOf(trial, skill(SKILL.replace('Ask before you send', 'Send'))), 'changed');
  assert.equal(statusOf(undefined, skill(SKILL)), 'untried');
});

test('a changed procedure or practice case marks the skill too, and says which', () => {
  const sop = '---\nversion: 0.1.0\nlast_reviewed: 2026-12-01\n---\nCall the number on file.\n';
  const skill = { text: SKILL, procedures: { 'HR-SOP-001-demo.md': sop }, cases: '## AB-01: demo\n' };
  const trial = { wording: wordingOf(SKILL), procedure: procedureOf(skill.procedures), case_text: casesOf(skill.cases) };
  assert.deepEqual(changedParts(trial, skill), []);
  const reviewed = sop.replace('0.1.0', '0.1.1').replace('12-01', '12-28').replace(/\n/g, '\r\n');
  assert.deepEqual(changedParts(trial, { ...skill, procedures: { 'HR-SOP-001-demo.md': reviewed } }), []);
  assert.deepEqual(changedParts(trial, { ...skill, procedures: { 'HR-SOP-001-demo.md': sop.replace('on file', 'in the email') } }), ['procedure']);
  assert.deepEqual(changedParts(trial, { ...skill, procedures: { ...skill.procedures, 'HR-SOP-002-more.md': 'More.' } }), ['procedure']);
  assert.deepEqual(changedParts(trial, { ...skill, text: SKILL.replace('Ask', 'Never ask'), cases: '## AB-01: easier\n' }), ['rules', 'practice cases']);
});

test('a department page shows the result of every skill, the bad ones too', () => {
  assert.equal(resultCell({ status: 'tried', trial: { pass: 5, minor: 0, fail: 0, critical: 0 } }), '5 right');
  assert.equal(resultCell({ status: 'tried', trial: { pass: 0, minor: 2, fail: 3, critical: 1 } }), '0 right, 2 with a small edit, **3 wrong (1 serious)**');
  assert.equal(resultCell({ status: 'changed', trial: { pass: 4, minor: 1, fail: 0, critical: 0 } }), '4 right, 1 with a small edit; changed since');
  assert.equal(resultCell({ status: 'untried' }), 'Not tried yet');
  const page = '| Skill | SOP | Max autonomy | Practice cases | What it does |\n|---|---|---|---|---|\n| [`demo`](skills/demo/SKILL.md) | HR-SOP-001 | A1 | old | Helps |\n';
  const skill = { dept: 'hr', name: 'demo', status: 'untried' };
  assert.match(fillResults(page, [skill]), /\| A1 \| Not tried yet \| Helps \|/);
  assert.throws(() => fillResults(page, [{ ...skill, name: 'other' }]), /other/);
  assert.throws(() => fillResults(page.replace('Practice cases', 'Notes'), [skill]), /Practice cases/);
});

test('a result that does not add up, or that a model gave itself, is refused', () => {
  const ids = ['AB-01', 'AB-02'];
  assert.deepEqual(checkTrial('demo', good, ids), []);
  assert.match(checkTrial('demo', { ...good, pass: 2 }, ids)[0], /add up/);
  assert.match(checkTrial('demo', { ...good, graded_by: 'Model A' }, ids)[0], /its own answers/);
  assert.match(checkTrial('demo', { ...good, cases: ['AB-01', 'ZZ-09'] }, ids)[0], /no such case: ZZ-09/);
  assert.match(checkTrial('demo', { ...good, critical: 1 }, ids)[0], /critical/);
});

test('the front page says how many skills were tried and how many changed since', () => {
  const s = (dept, ...states) => states.map((status) => ({ dept, status }));
  assert.equal(triedCell(s('hr', 'untried', 'untried')), 'Not yet');
  assert.equal(triedCell(s('hr', 'tried', 'untried')), '1 of 2');
  assert.equal(triedCell(s('hr', 'tried', 'changed', 'untried')), '1 of 3, 1 changed since');
  const readme = '| Department | Manual | Agent plugin | SOPs | Skills | Agents | Tried | Status |\n|---|---|---|---|---|---|---|---|\n| HR | [manual](manual/hr/) | [`business-hr`](departments/hr/) | 9 | 2 | 3 | old | ✅ |\n';
  assert.match(fillTriedColumn(readme, s('hr', 'tried', 'untried')), /\| 3 \| 1 of 2 \| ✅ \|/);
  assert.throws(() => fillTriedColumn(readme.replace('| Tried ', '| Other '), s('hr', 'tried')), /Tried/);
  assert.throws(() => fillTriedColumn(readme, s('it', 'tried')), /it/);
});

test('every saved result is complete and belongs to a real skill and real cases', () => {
  const skills = allSkills();
  for (const [name, trial] of Object.entries(loadTrials())) {
    const skill = skills.find((s) => s.name === name);
    assert.ok(skill, `${name} is not a skill`);
    assert.deepEqual(checkTrial(name, trial, skill.caseIds), []);
  }
});

test('a record shows each grade, and its answers can not break out of their box', () => {
  const grades = { 'AB-01': { grade: 'PASS', critical: false, note: '' }, 'AB-02': { grade: 'FAIL', critical: true, note: 'sent it | anyway' } };
  assert.deepEqual(countGrades(grades), { cases: ['AB-01', 'AB-02'], pass: 1, minor: 0, fail: 1, critical: 1 });
  assert.throws(() => countGrades({ 'AB-01': { grade: 'GOOD' } }), /unknown grade/);
  const page = recordPage('demo', good, grades, '## AB-01\n````\n[link](missing.md)\n````\n');
  assert.match(page, /\| AB-02 \| FAIL, critical \| sent it \\\| anyway \|/);
  assert.match(page, /\n`{5}text\n## AB-01/);
});

test('a note for the grader is found in a settings file', () => {
  assert.equal(hasGraderNote('**For the grader:** Accept a short answer.'), true);
  assert.equal(hasGraderNote('Grade the decision and the requested draft.'), true);
  assert.equal(hasGraderNote('| 1 Qualified | Grade A or B lead, first meeting booked |'), false);
});
