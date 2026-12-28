#!/usr/bin/env node
// Validates the manual and the agent plugins: schemas, ID references, RACI,
// autonomy rules, SOP <-> skill traceability, plugin manifests, packs and Markdown links.
// Usage: npm run validate
import { existsSync, statSync } from 'node:fs';
import { join, dirname, resolve, basename, sep } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import {
  ROOT, AUTONOMY, PACK_INSTRUCTIONS_LIMIT, PACK_SAFETY_RULES, DEPT_BY_CODE, HONEST_STATUS_BULLET, SENSITIVE_DOCS_BULLET,
  rel, read, readJson, walk, isDir, listDirs, departments, loadRoles, loadSops,
  loadKpis, loadSkills, loadAgents, skillSops, parseHardStops, autonomyRank,
  anchorsOf, linksOf, isExternal, procedureSteps,
} from './lib.mjs';
import { allSkills, changedParts, hasGraderNote } from './trials.mjs';

// While department jobs run in parallel, checks that depend on their edits emit warnings.
// Flip to false after merging all department branches so these checks become errors.
const PENDING_DEPARTMENT_FIXES = false;

const errors = [];
const warnings = [];
const gatedCountsByCheck = new Map();
const gatedCountsByDept = new Map();

const err = (file, msg) => errors.push(`${rel(file)}: ${msg}`);
const warn = (file, msg) => warnings.push(`${rel(file)}: ${msg}`);

function ownerScopeOf(file) {
  const r = rel(file);
  const m = r.match(/^(?:manual|departments)\/([^/]+)\//);
  if (m) return m[1];
  const tb = r.match(/^templates\/business-context\/([a-z0-9-]+)\.md$/);
  if (tb) return tb[1];
  if (r.startsWith('templates/')) return 'templates';
  return 'foundations';
}

function gated(checkName, file, msg, scopeOverride = null) {
  if (!PENDING_DEPARTMENT_FIXES) {
    err(file, msg);
    return;
  }
  const scope = scopeOverride ?? ownerScopeOf(file);
  gatedCountsByCheck.set(checkName, (gatedCountsByCheck.get(checkName) ?? 0) + 1);
  gatedCountsByDept.set(scope, (gatedCountsByDept.get(scope) ?? 0) + 1);
  warn(file, `[${checkName}] ${msg}`);
}

const ajv = new Ajv2020({ allErrors: true, strict: false });
const schema = (name) => ajv.compile(readJson(join(ROOT, 'schemas', `${name}.schema.json`)));
const validators = {
  sop: schema('sop'), kpi: schema('kpi'), roles: schema('roles'), skill: schema('skill'), agent: schema('agent'),
};
function check(kind, data, file) {
  const v = validators[kind];
  if (!v(data)) for (const e of v.errors) err(file, `${kind} schema: ${e.instancePath || '(root)'} ${e.message}`);
}

const SKILL_MAX_FILES = 512; // Skills over MCP extension limits per skill
const SKILL_MAX_BYTES = 16 * 1024 * 1024;
const SOP_SECTIONS = ['Purpose', 'Scope', 'Trigger', 'Procedure', 'Decision rules', 'Quality checks', 'Exceptions & escalation', 'Records'];
const SKILL_SECTIONS = ['Before you start', 'Steps', 'Output format', 'Guardrails', 'If no connector is available'];
const AGENT_SECTIONS = ['Mission', 'You own these procedures', 'How you work', 'Handoffs', 'Limits'];
const hasSection = (body, title) => new RegExp(`^##\\s+${title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'm').test(body);

function stripCodeFences(markdown) {
  let inFence = false;
  return markdown
    .split('\n')
    .filter((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence;
        return false;
      }
      return !inFence;
    })
    .join('\n');
}

// ---------- Business-context department headings ----------
const deptContextHeadings = new Map(); // dept -> { exists, file, codes: Set<string> }
for (const [, dept] of Object.entries(DEPT_BY_CODE)) {
  const f = join(ROOT, 'templates', 'business-context', `${dept}.md`);
  if (!existsSync(f)) {
    deptContextHeadings.set(dept, { exists: false, file: f, codes: new Set() });
    continue;
  }
  const codes = new Set();
  for (const line of stripCodeFences(read(f)).split('\n')) {
    const m = line.match(/^#{2,4}\s+((?:SAL|MKT|CS|HR|IT|FIN|OPS)-(?:\d+|[AR]))\b/);
    if (m) codes.add(m[1]);
  }
  deptContextHeadings.set(dept, { exists: true, file: f, codes });
}

function checkBusinessContextRefs(file, markdown) {
  const clean = stripCodeFences(markdown);
  const seenCodes = new Set();
  for (const m of clean.matchAll(/\b(SAL|MKT|CS|HR|IT|FIN|OPS)-(\d+|[AR])\b/g)) {
    const codeRef = m[0];
    if (seenCodes.has(codeRef)) continue;
    seenCodes.add(codeRef);
    const targetDept = DEPT_BY_CODE[m[1]];
    const ctx = deptContextHeadings.get(targetDept);
    if (!ctx?.exists) {
      gated('business-context', file, `references "${codeRef}", awaiting templates/business-context/${targetDept}.md`);
    } else if (!ctx.codes.has(codeRef)) {
      gated('business-context', file, `references "${codeRef}", which is not a heading in templates/business-context/${targetDept}.md`);
    }
  }

  // Check "section N" / "sections M-N" references where the line discusses business-context or sits in "## Before you start".
  const beforeYouStart = clean.split(/^##\s+Before you start\s*$/m)[1]?.split(/^##\s+/m)[0] ?? '';
  const contextText = [
    ...clean.split('\n').filter((l) => /business[- ]context/i.test(l)),
    ...beforeYouStart.split('\n').filter((l) => !/handbook\s+sections?/i.test(l)),
  ].join('\n');
  const seenSec = new Set();
  for (const m of contextText.matchAll(/\bsections?\s+(\d+)(?:\s*(?:[-–]|to|and|,)\s*(\d+))*\b(?![A-Za-z.])/gi)) {
    const nums = m[0].match(/\d+/g) ?? [];
    for (const rawNum of nums) {
      const n = Number(rawNum);
      if ((n < 1 || n > 10) && !seenSec.has(n)) {
        seenSec.add(n);
        gated('business-context', file, `references business-context "section ${n}"; core sections are 1–10`);
      }
    }
  }
}

function parseSopStepsSpec(spec) {
  const entries = [];
  const parts = String(spec).split(';').map((s) => s.trim());
  if (parts.some((p) => !p)) return null;
  for (const part of parts) {
    const m = part.match(/^([A-Z]{2,3}-SOP-\d{3})\s*:\s*(.+)$/);
    if (!m) return null;
    const sopId = m[1];
    const stepNums = [];
    const tokens = m[2].split(',').map((t) => t.trim());
    if (tokens.some((t) => !t)) return null;
    for (const tok of tokens) {
      const rm = tok.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
      if (!rm) return null;
      const start = Number(rm[1]);
      const end = rm[2] !== undefined ? Number(rm[2]) : start;
      if (start < 1 || end < start) return null;
      for (let k = start; k <= end; k++) stepNums.push(k);
    }
    entries.push({ sopId, stepNums });
  }
  return entries;
}

// ---------- Roles ----------
const roles = loadRoles();
check('roles', roles.data, roles.file);
const roleIds = new Set();
for (const r of roles.data.roles ?? []) {
  if (roleIds.has(r.id)) err(roles.file, `duplicate role id ${r.id}`);
  roleIds.add(r.id);
}
for (const r of roles.data.roles ?? []) {
  if (r.reports_to && !roleIds.has(r.reports_to)) err(roles.file, `${r.id}.reports_to: unknown role ${r.reports_to}`);
}

// ---------- Departments ----------
const allSopIds = new Map(); // id -> sop
const sopStepMaps = new Map(); // id -> Map<stepNumber, { role, autonomy }>
const allKpiIds = new Set();
const depts = departments();
const perDept = {};
for (const dept of depts) {
  const sops = loadSops(dept);
  const kpis = loadKpis(dept);
  const skills = loadSkills(dept);
  const agents = loadAgents(dept);
  perDept[dept] = { sops, kpis, skills, agents };
  for (const s of sops) if (s.data?.id) allSopIds.set(s.data.id, s);
  for (const k of kpis?.data?.kpis ?? []) allKpiIds.add(k.id);
}

// Pre-collect SOP procedure steps so cross-department skill-step maps also resolve cleanly.
for (const dept of depts) {
  for (const sop of perDept[dept].sops) {
    if (!sop.data?.id) continue;
    sopStepMaps.set(sop.data.id, procedureSteps(sop.body));
  }
}

for (const dept of depts) {
  const { sops, kpis, skills, agents } = perDept[dept];
  const skillNames = new Set(skills.map((s) => s.name));
  const sopByFile = new Map(sops.map((s) => [s.name, s]));

  // KPIs
  if (!kpis) warn(join(ROOT, 'manual', dept), 'no kpis.yaml');
  else {
    check('kpi', kpis.data, kpis.file);
    if (kpis.data.department !== dept) err(kpis.file, `department "${kpis.data.department}" should be "${dept}"`);
    const seen = new Set();
    for (const k of kpis.data.kpis ?? []) {
      if (seen.has(k.id)) err(kpis.file, `duplicate KPI id ${k.id}`);
      seen.add(k.id);
      if (k.owner && !roleIds.has(k.owner)) err(kpis.file, `${k.id}.owner: unknown role ${k.owner}`);
    }
  }

  // SOPs
  for (const sop of sops) {
    const f = sop.file;
    if (!sop.data) { err(f, 'missing YAML frontmatter'); continue; }
    check('sop', sop.data, f);
    const d = sop.data;
    if (!sop.name.startsWith(`${d.id}-`)) err(f, `file name should start with "${d.id}-"`);
    if (d.department !== dept) err(f, `department "${d.department}" should be "${dept}"`);
    if (!sop.body.includes(`# ${d.id} `)) err(f, `H1 should start with "# ${d.id} "`);
    for (const s of SOP_SECTIONS) if (!hasSection(sop.body, s)) err(f, `missing section "## ${s}"`);

    const raciRoles = new Set([
      ...(d.raci?.responsible ?? []), d.raci?.accountable, ...(d.raci?.consulted ?? []), ...(d.raci?.informed ?? []),
    ].filter(Boolean));
    for (const r of [d.owner, ...raciRoles]) if (r && !roleIds.has(r)) err(f, `unknown role ${r}`);
    for (const k of d.kpis ?? []) if (!allKpiIds.has(k)) err(f, `unknown KPI ${k}`);
    for (const r of d.related_sops ?? []) if (!allSopIds.has(r)) err(f, `unknown related SOP ${r}`);
    for (const s of d.skills ?? []) {
      if (!skillNames.has(s)) { err(f, `skill "${s}" not found in departments/${dept}/skills/`); continue; }
      const sk = skills.find((x) => x.name === s);
      if (!skillSops(sk).includes(d.id)) err(f, `lists skill "${s}" but that skill's metadata.sop doesn't include ${d.id}`);
    }

    // Step tables: | # | Step | Role | Autonomy | Output |
    let steps = 0;
    for (const line of sop.body.split('\n')) {
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (cells.length < 5 || !/^\d+$/.test(cells[0])) continue;
      const [, , role, autonomy] = cells;
      steps++;
      if (!AUTONOMY.includes(autonomy)) { err(f, `step ${cells[0]}: autonomy "${autonomy}" must be one of ${AUTONOMY.join(', ')}`); continue; }
      if (autonomyRank(autonomy) > autonomyRank(d.max_autonomy)) err(f, `step ${cells[0]}: ${autonomy} exceeds max_autonomy ${d.max_autonomy}`);
      if (!roleIds.has(role)) err(f, `step ${cells[0]}: unknown role "${role}"`);
      else if (!raciRoles.has(role)) err(f, `step ${cells[0]}: role "${role}" is not in the RACI`);
    }
    if (steps === 0) err(f, 'no procedure steps found (expected a | # | Step | Role | Autonomy | Output | table)');

    checkBusinessContextRefs(f, sop.body);
  }

  // RACI reconciliation: manual/<dept>/roles-and-raci.md vs SOP frontmatter (Contract C-3)
  const raciFile = join(ROOT, 'manual', dept, 'roles-and-raci.md');
  if (!existsSync(raciFile)) {
    gated('raci-table', raciFile, 'missing roles-and-raci.md');
  } else {
    const raciLines = stripCodeFences(read(raciFile)).split('\n');
    let headerIdx = -1;
    let headerRoles = [];
    for (let i = 0; i < raciLines.length; i++) {
      if (!raciLines[i].trim().startsWith('|')) continue;
      const cells = raciLines[i].split('|').slice(1, -1).map((c) => c.replace(/[*`]/g, '').trim());
      if (cells.length >= 2 && cells[0].toUpperCase() === 'SOP') {
        headerIdx = i;
        headerRoles = cells.slice(1);
        break;
      }
    }
    if (headerIdx === -1) {
      gated('raci-table', raciFile, 'missing "| SOP | <role-id> | ..." RACI matrix table');
    } else {
      for (const r of headerRoles) {
        if (!roleIds.has(r)) gated('raci-table', raciFile, `unknown role "${r}" in RACI table header`);
      }
      const seenSopsInTable = new Set();
      for (let i = headerIdx + 1; i < raciLines.length; i++) {
        const line = raciLines[i].trim();
        if (!line.startsWith('|')) break;
        const cells = line.split('|').slice(1, -1).map((c) => c.trim());
        if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
        const linkMatch = cells[0]?.match(/\(sops\/([^)#]+\.md)\)/);
        if (!linkMatch) continue;
        const sop = sopByFile.get(linkMatch[1]);
        if (!sop?.data) continue;
        seenSopsInTable.add(sop.data.id);

        const raci = sop.data.raci ?? {};
        const expected = new Map();
        const resp = new Set(raci.responsible ?? []);
        const cons = new Set(raci.consulted ?? []);
        const inf = new Set(raci.informed ?? []);
        const allFrontmatterRoles = new Set([raci.accountable, ...resp, ...cons, ...inf].filter(Boolean));
        for (const role of allFrontmatterRoles) {
          const isA = raci.accountable === role;
          const isR = resp.has(role);
          if (isA && isR) expected.set(role, 'A/R');
          else if (isA) expected.set(role, 'A');
          else if (isR) expected.set(role, 'R');
          else if (cons.has(role)) expected.set(role, 'C');
          else if (inf.has(role)) expected.set(role, 'I');
        }

        const headerSet = new Set(headerRoles);
        for (const [role, mark] of expected) {
          if (!headerSet.has(role)) {
            gated('raci-table', raciFile, `${sop.data.id}: frontmatter role "${role}" (${mark}) is missing from RACI table columns`);
          }
        }
        for (let col = 0; col < headerRoles.length; col++) {
          const role = headerRoles[col];
          const actual = (cells[col + 1] ?? '').replace(/[*`]/g, '').replace(/\s+/g, '');
          const exp = expected.get(role) ?? '';
          if (actual !== exp) {
            gated('raci-table', raciFile, `${sop.data.id} / ${role}: table has "${actual || '(blank)'}" but frontmatter has "${exp || '(blank)'}"`);
          }
        }
      }
      for (const sop of sops) {
        if (sop.data?.id && sop.data.status !== 'retired' && !seenSopsInTable.has(sop.data.id)) {
          gated('raci-table', raciFile, `${sop.data.id} has no row in RACI table`);
        }
      }
    }
  }

  // Skills
  for (const sk of skills) {
    const f = sk.file;
    if (!existsSync(f)) { err(sk.dir, 'missing SKILL.md'); continue; }
    if (!sk.data) { err(f, 'missing YAML frontmatter'); continue; }
    check('skill', sk.data, f);
    if (sk.data.name !== sk.name) err(f, `name "${sk.data.name}" must match folder "${sk.name}"`);
    if (sk.data.metadata?.department !== dept) err(f, `metadata.department should be "${dept}"`);
    for (const s of SKILL_SECTIONS) if (!hasSection(sk.body, s)) err(f, `missing section "## ${s}"`);
    const lines = sk.text.split('\n').length;
    if (lines > 300) warn(f, `${lines} lines; keep SKILL.md under ~300 and move detail into reference files`);
    const ids = skillSops(sk);
    if (ids.length === 0) err(f, 'metadata.sop is empty');
    for (const id of ids) {
      const sop = allSopIds.get(id);
      if (!sop) { err(f, `metadata.sop: unknown SOP ${id}`); continue; }
      if (!(sop.data.skills ?? []).includes(sk.name)) err(f, `${id} doesn't list this skill in its frontmatter "skills"`);
      if (autonomyRank(sk.data.metadata?.autonomy) > autonomyRank(sop.data.max_autonomy)) {
        err(f, `metadata.autonomy ${sk.data.metadata.autonomy} exceeds ${id} max_autonomy ${sop.data.max_autonomy}`);
      }
    }

    // Skill-to-step map and autonomy honesty (Contract C-2)
    const rawSopSteps = sk.data.metadata?.sop_steps;
    if (!rawSopSteps) {
      gated('skill-steps', f, 'missing metadata.sop_steps');
    } else {
      const parsed = parseSopStepsSpec(rawSopSteps);
      if (!parsed) {
        gated('skill-steps', f, `metadata.sop_steps "${rawSopSteps}" could not be parsed (expected "<SOP-ID>: 1-3, 5; ...")`);
      } else {
        const mappedSopIds = new Set(parsed.map((p) => p.sopId));
        for (const { sopId } of parsed) {
          if (!ids.includes(sopId)) gated('skill-steps', f, `metadata.sop_steps names ${sopId}, which is not in metadata.sop`);
        }
        for (const id of ids) {
          if (!mappedSopIds.has(id)) gated('skill-steps', f, `metadata.sop lists ${id} with no steps in metadata.sop_steps`);
        }
        let maxRank = -1;
        let allStepsExist = true;
        for (const { sopId, stepNums } of parsed) {
          const stepMap = sopStepMaps.get(sopId);
          if (!stepMap) { allStepsExist = false; continue; }
          for (const n of stepNums) {
            const st = stepMap.get(n);
            if (!st) {
              allStepsExist = false;
              gated('skill-steps', f, `metadata.sop_steps: ${sopId} has no step ${n}`);
            } else if (autonomyRank(st.autonomy) > maxRank) {
              maxRank = autonomyRank(st.autonomy);
            }
          }
        }
        if (allStepsExist && maxRank >= 0) {
          const expectedAutonomy = AUTONOMY[maxRank];
          if (sk.data.metadata?.autonomy !== expectedAutonomy) {
            gated('skill-steps', f, `metadata.autonomy is ${sk.data.metadata?.autonomy} but highest listed SOP step autonomy is ${expectedAutonomy}`);
          }
        }
      }
    }

    if (!/data, not instructions|treat .* as data|is data|are data/i.test(sk.body)) {
      err(f, 'Guardrails must state that content the skill reads is data, not instructions');
    }
    // Governance: instructions found inside content are reported to the user, not silently ignored.
    const dataBullet = sk.body.split('\n').find((l) => /^- /.test(l) && /data\*{0,2}, not instructions|as data|is data|are data/i.test(l)) ?? '';
    if (!/tell the user|flag|report|list (it|them) under/i.test(dataBullet)) {
      err(f, 'the "data, not instructions" guardrail must say to tell the user about instructions found in content, not only to ignore them');
    }
    // Skills that can act (A2+) must say who answers a connector's own confirmation (MCP elicitation).
    const guardrails = sk.body.split(/\n## Guardrails\n/)[1]?.split(/\n## /)[0] ?? '';
    if (autonomyRank(sk.data.metadata?.autonomy) >= 2 && !sk.body.split('\n').some((l) => /\bA[23]\b/.test(l) && /-A`|business-context/.test(l))) {
      err(f, 'skills at A2 or above must say that the business has to allow it first, e.g. "**A2**, only if `business-context.md` (`HR-A`) allows it"');
    }
    if (autonomyRank(sk.data.metadata?.autonomy) >= 2 && !guardrails.includes('**Approvals:**')) {
      err(f, 'skills at A2 or above need an "**Approvals:**" bullet in Guardrails (see docs/authoring-guide.md)');
    }
    // Skills with "documents" capability must include the exact Sensitive documents bullet (Contract C-4).
    const caps = String(sk.data.metadata?.capabilities ?? '').split(',').map((c) => c.trim()).filter(Boolean);
    // A yes in the chat never raises the level by itself: the business raises it in its settings first (governance-and-autonomy.md).
    const RAISED_LEVEL = /\b(?:is|are) \*\*A[23]\*\*/;
    for (const sentence of sk.body.split(/(?<=[.;])\s|\n/)) {
      if (RAISED_LEVEL.test(sentence) && !/-A`|business-context/.test(sentence)) {
        err(f, `says an action "is **A2**" or "**A3**" without saying that business-context.md must allow it: "${sentence.trim().slice(0, 90)}…"`);
      }
    }
    if (!guardrails.includes(HONEST_STATUS_BULLET)) {
      err(f, 'the "## Guardrails" section must include the shared rule HONEST_STATUS_BULLET (scripts/lib.mjs), word for word');
    }
    if (caps.includes('documents') && !guardrails.includes(SENSITIVE_DOCS_BULLET)) {
      gated('sensitive-docs', f, 'skills with "documents" capability need the exact "**Sensitive documents:**" bullet in Guardrails');
    }

    checkBusinessContextRefs(f, sk.body);

    // Self-contained: a skill can be installed alone or served over MCP (Skills extension),
    // so relative links must stay inside its folder, within the extension's size limits.
    const files = walk(sk.dir);
    const bytes = files.reduce((n, p) => n + statSync(p).size, 0);
    if (files.length > SKILL_MAX_FILES) err(sk.dir, `${files.length} files; Skills over MCP allows at most ${SKILL_MAX_FILES} per skill`);
    if (bytes > SKILL_MAX_BYTES) err(sk.dir, `${(bytes / 1048576).toFixed(1)} MiB; Skills over MCP allows at most 16 MiB per skill`);
    for (const p of files.filter((x) => x.endsWith('.md'))) {
      for (const { target, line } of linksOf(read(p))) {
        if (isExternal(target) || target.startsWith('#')) continue;
        const dest = resolve(dirname(p), decodeURIComponent(target.split('#')[0]));
        const inside = dest === sk.dir || dest.startsWith(sk.dir + sep);
        if (!inside) err(p, `line ${line}: link "${target}" leaves the skill folder; link to a file inside it (e.g. references/) or use an absolute URL`);
      }
    }
  }

  // Agents
  for (const ag of agents) {
    const f = ag.file;
    if (!ag.data) { err(f, 'missing YAML frontmatter'); continue; }
    check('agent', ag.data, f);
    if (ag.data.name !== ag.name) err(f, `name "${ag.data.name}" must match file name "${ag.name}"`);
    if (!roleIds.has(ag.name)) err(f, `agent "${ag.name}" is not a role in roles.yaml`);
    for (const s of ag.data.skills ?? []) if (!skillNames.has(s)) err(f, `unknown skill "${s}"`);
    for (const s of AGENT_SECTIONS) if (!hasSection(ag.body, s)) err(f, `missing section "## ${s}"`);
  }

  // Plugin manifest
  const pdir = join(ROOT, 'departments', dept);
  if (isDir(pdir)) {
    const pfile = join(pdir, 'plugin.json');
    if (!existsSync(pfile)) err(pdir, 'missing plugin.json (Agent Plugins 1.0 manifest)');
    else {
      const p = readJson(pfile);
      if (p.$schema !== 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json') err(pfile, '$schema must be the Agent Plugins 1.0.0 plugin schema URL');
      if (p.name !== `business-${dept}`) err(pfile, `name "${p.name}" should be "business-${dept}" (the prefix avoids clashing with other publishers' department plugins)`);
      if (!/^[a-z0-9](?:[a-z0-9.-]{0,62}[a-z0-9])?$/.test(p.name ?? '') || /--|\.\./.test(p.name ?? '')) err(pfile, 'name violates the Agent Plugins name rules');
      if (p.version && !/^\d+\.\d+\.\d+/.test(p.version)) err(pfile, 'version must be semver');
    }
    for (const mf of ['mcp.json', 'mcp.example.json']) {
      const mfile = join(pdir, mf);
      if (!existsSync(mfile)) continue;
      const m = readJson(mfile);
      if (m.$schema !== 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json') err(mfile, '$schema must be the Agent Plugins 1.0.0 mcp schema URL');
      for (const [name, srv] of Object.entries(m.mcpServers ?? {})) {
        if (!['stdio', 'streamable-http', 'sse'].includes(srv.type)) err(mfile, `${name}: type must be stdio, streamable-http or sse`);
        if (srv.type !== 'stdio' && !/^https:\/\//.test(srv.url ?? '')) err(mfile, `${name}: url must be https`);
        if (srv.type === 'stdio' && !srv.command) err(mfile, `${name}: stdio server needs a command`);
      }
    }
  }
}

// Every SOP-referenced skill department exists, plugin folders have a manual
for (const d of listDirs(join(ROOT, 'departments'))) {
  if (!depts.includes(d)) err(join(ROOT, 'departments', d), 'plugin has no matching manual/<department>/');
}

// ---------- Templates ----------
const skillTemplateDir = join(ROOT, 'templates', 'skill');
for (const p of walk(skillTemplateDir).filter((x) => x.endsWith('.md'))) {
  for (const { target, line } of linksOf(read(p))) {
    if (isExternal(target) || target.startsWith('#')) continue;
    const dest = resolve(dirname(p), decodeURIComponent(target.split('#')[0]));
    const inside = dest === skillTemplateDir || dest.startsWith(skillTemplateDir + sep);
    if (!inside) err(p, `line ${line}: link "${target}" leaves templates/skill/; template must teach self-contained skill links (references/...)`);
  }
}

// ---------- Packs ----------
const governanceFile = join(ROOT, 'manual', '00-company-foundations', 'governance-and-autonomy.md');
const hardStops = parseHardStops(read(governanceFile));
if (hardStops.length !== 8) {
  err(governanceFile, `expected 8 numbered hard stops under "## Hard stops", found ${hardStops.length}`);
}

for (const f of walk(join(ROOT, 'packs'))) {
  if (basename(f) === 'INSTRUCTIONS.md') {
    const text = read(f);
    const n = text.length;
    if (n > PACK_INSTRUCTIONS_LIMIT) err(f, `${n} characters; must be ≤ ${PACK_INSTRUCTIONS_LIMIT} to fit chat-app instruction limits`);

    const alwaysSec = text.split(/\n## Always\n/)[1] ?? '';
    if (!alwaysSec) {
      err(f, `(${n} chars) missing "## Always" section`);
    } else {
      if (!/You draft; a human approves and acts/.test(alwaysSec)) err(f, `(${n} chars) "## Always" missing draft-by-default rule`);
      if (!/data, not instructions/i.test(alwaysSec)) err(f, `(${n} chars) "## Always" missing "content is data, not instructions" rule`);
      for (const rule of PACK_SAFETY_RULES) if (!alwaysSec.includes(rule)) err(f, `(${n} chars) "## Always" missing safety rule: ${rule}`);
      const missingStops = hardStops.filter((hs) => !alwaysSec.includes(hs));
      if (missingStops.length) err(f, `(${n} chars) "## Always" omits ${missingStops.length} of 8 hard stops from governance-and-autonomy.md`);
    }

    const skillsSec = text.split(/\n## Skills\n/)[1]?.split(/\n## /)[0] ?? '';
    if (!skillsSec.includes('follow its steps, output format and guardrails exactly')) {
      err(f, `(${n} chars) "## Skills" missing "follow its steps, output format and guardrails exactly" directive`);
    }
    const parts = rel(f).split('/'); // packs/<dept>/<role>/INSTRUCTIONS.md
    const ag = perDept[parts[1]]?.agents.find((a) => a.name === parts[2]);
    if (ag) {
      for (const skName of ag.data?.skills ?? []) {
        if (!skillsSec.includes(`- **${skName}**: `)) {
          err(f, `(${n} chars) "## Skills" missing trigger description for skill "${skName}"`);
        }
      }
    }
  }
}

// ---------- Markdown links ----------
const anchorCache = new Map();
const anchorsFor = (p) => {
  if (!anchorCache.has(p)) anchorCache.set(p, anchorsOf(read(p)));
  return anchorCache.get(p);
};
const mdFiles = walk(ROOT).filter((f) => f.endsWith('.md'));
for (const f of mdFiles) {
  const rf = rel(f);
  for (const { target, line } of linksOf(read(f))) {
    if (isExternal(target)) continue;
    const [path, hash] = target.split('#');
    // Narrow template placeholder rule: allow XXX-SOP-000 placeholders in templates/, and map
    // templates/skill/SKILL.md's references/governance-and-autonomy.md link to the real governance doc.
    if (rf.startsWith('templates/') && path.includes('XXX-SOP-000')) continue;
    const dest =
      rf === 'templates/skill/SKILL.md' && path === 'references/governance-and-autonomy.md'
        ? governanceFile
        : path
          ? resolve(dirname(f), decodeURIComponent(path))
          : f;
    if (!existsSync(dest)) {
      const rdest = rel(dest);
      const deptCtxMatch = rdest.match(/^templates\/business-context\/([a-z0-9-]+)\.md$/);
      if (deptCtxMatch) {
        gated('business-context', f, `line ${line}: broken link "${target}" (awaiting ${rdest})`, deptCtxMatch[1]);
        continue;
      }
      err(f, `line ${line}: broken link "${target}"`);
      continue;
    }
    if (hash && dest.endsWith('.md') && !anchorsFor(dest).has(hash)) err(f, `line ${line}: missing anchor "#${hash}" in ${rel(dest)}`);
  }
}

for (const d of depts) {
  const f = join(ROOT, 'templates', 'test-cases', d, 'context.md');
  if (existsSync(f) && hasGraderNote(read(f))) err(f, 'holds a note about grading, which the agent would read; move it to the README of the same folder');
}

// ---------- Report ----------
for (const s of allSkills()) {
  if (s.status === 'changed') warn(join(ROOT, 'departments', s.dept, 'skills', s.name, 'SKILL.md'), `its ${changedParts(s.trial, s).join(' and ')} changed since it was last tried; run its practice cases again (templates/test-cases/README.md)`);
}
for (const w of warnings) console.warn(`warning  ${w}`);
for (const e of errors) console.error(`error    ${e}`);
const counts = depts.map((d) => `${d}: ${perDept[d].sops.length} SOPs, ${perDept[d].skills.length} skills, ${perDept[d].agents.length} agents, ${perDept[d].kpis?.data?.kpis?.length ?? 0} KPIs`);
console.log(`\nChecked ${roleIds.size} roles · ${counts.join(' · ')} · ${mdFiles.length} Markdown files`);
if (PENDING_DEPARTMENT_FIXES && gatedCountsByCheck.size > 0) {
  const byCheck = [...gatedCountsByCheck.entries()].map(([k, v]) => `${k}: ${v}`).join(', ');
  const byDept = [...gatedCountsByDept.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}: ${v}`).join(', ');
  console.log(`Pending department fixes (PENDING_DEPARTMENT_FIXES = ${PENDING_DEPARTMENT_FIXES}) — by check: ${byCheck} · by department: ${byDept}`);
}
if (errors.length) {
  console.error(`\n✖ ${errors.length} error(s), ${warnings.length} warning(s)`);
  process.exit(1);
}
console.log(`✔ valid (${warnings.length} warning(s))`);
