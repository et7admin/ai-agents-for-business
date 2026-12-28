import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { ROOT, PACK_SAFETY_RULES, read, loadSkills, parseHardStops } from '../lib.mjs';
import { START_PROMPT_LIMIT, buildStartPrompt, insertPrompt } from '../start-here.mjs';

const skillText = loadSkills('finance').find((s) => s.name === 'chase-overdue-invoices').text;
const governance = read(join(ROOT, 'manual', '00-company-foundations', 'governance-and-autonomy.md'));
const hardStops = parseHardStops(governance);
const template = read(join(ROOT, 'scripts', 'start-here', 'late-invoices.prompt.md'));
const build = (over = {}) => buildStartPrompt({ skillText, hardStops, template, ...over });

test('the copied text carries every stage of the reminder ladder from the skill', () => {
  const prompt = build();
  for (const range of ['1–2 days', '3–13 days', '14–29 days', '30–44 days', '45–59 days', '60+ days']) assert.ok(prompt.includes(range), range);
});

test('the copied text carries the earlier-reminder, dispute and fraud rules', () => {
  const prompt = build();
  for (const words of ['at least 7 days between two reminders', 'final notice', 'Disputed', 'different bank account']) assert.ok(prompt.includes(words), words);
});

test('the copied text carries the rules that the first tries got wrong', () => {
  const prompt = build();
  for (const words of ['Never move a due date', 'undisputed balance, with its amount', 'Check that our email is safe before sending', 'It approves nothing', 'without saying whether they are right', 'If it is an earlier one, the next one is due, also when both are friendly', '"to confirm" if the due date is missing']) assert.ok(prompt.includes(words), words);
});

test('the copied text carries all eight hard stops and both safety rules', () => {
  const prompt = build();
  const plain = (s) => s.replaceAll('`business-context.md`', 'the facts I gave you').replaceAll('*', '');
  assert.equal(hardStops.length, 8);
  for (const rule of [...hardStops, ...PACK_SAFETY_RULES]) assert.ok(prompt.includes(plain(rule)), rule);
});

test('the copied text has no codes or role IDs that a newcomer would not know', () => {
  assert.doesNotMatch(build(), /`|\b[A-Z]{2,3}-(SOP|KPI|\d|[AR]\b)|\bA[0-3]\b|business-context/);
});

test('the copied text fits in one chat message', () => {
  assert.ok(build().length <= START_PROMPT_LIMIT, `${build().length} characters`);
});

test('a rule that disappears from the skill stops the build', () => {
  const without = skillText.replace('**Check earlier reminders before drafting.**', '**Something else.**');
  assert.throws(() => build({ skillText: without }), /Check earlier reminders before drafting/);
});

test('a new role ID or code in the skill stops the build until it has plain words', () => {
  const withCode = skillText.replace('no reminder yet.', 'no reminder yet, see `new-role` and FIN-SOP-099.');
  assert.throws(() => build({ skillText: withCode }), /plain words/);
});

test('a placeholder missing from the template stops the build', () => {
  assert.throws(() => build({ template: template.replace('{{SAFETY}}', '') }), /SAFETY/);
});

test('the text goes between the markers and the rest of the page stays as it was', () => {
  const page = 'before\n<!-- PROMPT START -->\nold\n<!-- PROMPT END -->\nafter\n';
  assert.equal(insertPrompt(page, 'new $& text'), 'before\n<!-- PROMPT START -->\n```text\nnew $& text\n```\n<!-- PROMPT END -->\nafter\n');
  assert.throws(() => insertPrompt('no markers', 'x'), /marker/);
});

test('the page in the repository holds the current text', () => {
  const page = read(join(ROOT, 'start-here', 'late-invoices.md'));
  assert.equal(insertPrompt(page, build()), page);
});
