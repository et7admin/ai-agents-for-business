// Builds the relationship maps from the same frontmatter that validate.mjs checks.
// Nothing here is inferred: every link comes from an explicit field.
//   manual/<dept>/map.md                               agents -> skills -> SOP steps, with RACI, KPIs and linked procedures
//   manual/00-company-foundations/company-map.md       how departments link through related procedures
//   manual/00-company-foundations/graph.json           every node and edge, for agents and tools to query
import { join } from 'node:path';
import {
  ROOT, rel, readJson, departments, loadRoles, loadSops, loadKpis, loadSkills, loadAgents, skillSops, procedureSteps,
} from './lib.mjs';

/** "FIN-SOP-003: 1-5, 7; FIN-SOP-005: 2" -> Map { 'FIN-SOP-003' => '1-5, 7', 'FIN-SOP-005' => '2' } */
export function parseSopSteps(value) {
  const out = new Map();
  for (const part of String(value ?? '').split(';')) {
    const m = part.match(/^\s*([A-Z]+-SOP-\d+)\s*:\s*(.+?)\s*$/);
    if (m) out.set(m[1], m[2]);
  }
  return out;
}

/** "1-5, 7" -> [1, 2, 3, 4, 5, 7] */
export function expandSteps(spec) {
  const out = [];
  for (const tok of String(spec ?? '').split(',')) {
    const m = tok.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) continue;
    const end = m[2] !== undefined ? Number(m[2]) : Number(m[1]);
    for (let k = Number(m[1]); k <= end; k++) out.push(k);
  }
  return out;
}

/** [1, 2, 3, 5] -> "1-3, 5" */
function compactSteps(nums) {
  const s = [...new Set(nums)].sort((a, b) => a - b);
  const parts = [];
  for (let i = 0; i < s.length; i++) {
    let j = i;
    while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++;
    parts.push(j > i ? `${s[i]}-${s[j]}` : `${s[i]}`);
    i = j;
  }
  return parts.join(', ');
}

const mid = (prefix, id) => `${prefix}_${id.replace(/[^A-Za-z0-9]/g, '_')}`;
const mlabel = (s) => String(s).replace(/"/g, '#quot;');
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const roleLink = (id) => `[\`${id}\`](../00-company-foundations/roles-directory.md#${id})`;
const stepsFor = (skill, sopId) => parseSopSteps(skill.data?.metadata?.sop_steps).get(sopId) ?? '';

/** Load every department once and index it. */
function loadAll() {
  const roles = loadRoles().data.roles;
  const depts = departments().map((dept) => ({
    dept,
    sops: loadSops(dept),
    kpis: loadKpis(dept)?.data.kpis ?? [],
    skills: loadSkills(dept).filter((s) => s.data).map((s) => ({ ...s, dept })),
    agents: loadAgents(dept).map((a) => ({ ...a, dept })),
  }));
  const sopById = new Map();
  for (const d of depts) for (const s of d.sops) sopById.set(s.data.id, { ...s, dept: d.dept, steps: procedureSteps(s.body) });

  const skillByName = new Map();
  for (const d of depts) for (const s of d.skills) {
    if (skillByName.has(s.name)) throw new Error(`Skill name ${s.name} is used in both ${skillByName.get(s.name).dept} and ${d.dept}`);
    skillByName.set(s.name, s);
  }
  const skillsBySop = new Map(); // SOP id -> skills (any department) that carry it out
  for (const s of skillByName.values()) for (const id of skillSops(s)) {
    if (!skillsBySop.has(id)) skillsBySop.set(id, []);
    skillsBySop.get(id).push(s);
  }
  const agentsBySkill = new Map(); // skill name -> agents that use it
  for (const d of depts) for (const ag of d.agents) for (const n of ag.data.skills ?? []) {
    if (!agentsBySkill.has(n)) agentsBySkill.set(n, []);
    agentsBySkill.get(n).push(ag);
  }
  return { roles, depts, sopById, skillByName, skillsBySop, agentsBySkill };
}

/** Steps of a SOP that at least one skill carries out, and the ones left to people. */
function coverage(all, sopId) {
  const sop = all.sopById.get(sopId);
  const total = [...sop.steps.keys()];
  const helped = new Set((all.skillsBySop.get(sopId) ?? []).flatMap((k) => expandSteps(stepsFor(k, sopId))));
  const covered = total.filter((n) => helped.has(n));
  const people = total.filter((n) => !helped.has(n));
  return { total: total.length, covered: covered.length, people };
}

function deptMap(d, title, all, banner) {
  const { dept, sops, skills, agents } = d;
  const cov = new Map(sops.map((s) => [s.data.id, coverage(all, s.data.id)]));
  const stepTotal = [...cov.values()].reduce((n, c) => n + c.total, 0);
  const stepCovered = [...cov.values()].reduce((n, c) => n + c.covered, 0);
  // Skills from other departments that carry out this department's SOPs.
  const visiting = [...new Set(sops.flatMap((s) => all.skillsBySop.get(s.data.id) ?? []))].filter((k) => k.dept !== dept);
  const unskilled = sops.filter((s) => !all.skillsBySop.has(s.data.id));

  let md = banner(`the frontmatter of manual/${dept}/sops, departments/${dept}/skills and departments/${dept}/agents`);
  md += `# ${title}: map\n\n`;
  md += 'How this department\'s role agents, skills and procedures connect. Every line comes from a field in the source files (agent `skills`, skill `metadata.sop_steps`, SOP `raci`, `kpis` and `related_sops`), so the map is as current as the last build.\n\n';
  md += `**${sops.length}** procedures · **${skills.length}** skills · **${agents.length}** role agents · **${d.kpis.length}** KPIs · agent skills help with **${stepCovered} of ${stepTotal}** procedure steps\n\n`;

  // Diagram
  md += '## Agents, skills and procedures\n\n';
  md += 'Read left to right: a role agent uses skills, and each skill carries out the numbered steps of a procedure. Steps a skill doesn\'t list stay with people.';
  if (unskilled.length) md += ' Dashed procedures have no agent skill at all.';
  md += '\n\n```mermaid\nflowchart LR\n';
  md += '  classDef agent fill:#E6ECFB,stroke:#2F5BD3,color:#14213D\n';
  md += '  classDef skill fill:#FFFFFF,stroke:#56627A,color:#14213D\n';
  md += '  classDef sop fill:#E2F2E9,stroke:#1D7349,color:#14213D\n';
  md += '  classDef people fill:#FFFFFF,stroke:#8F5A00,color:#14213D,stroke-dasharray:5 4\n';
  md += '  subgraph Agents\n';
  for (const ag of agents) md += `    ${mid('ag', ag.name)}["${mlabel(ag.name)}"]:::agent\n`;
  md += '  end\n  subgraph Skills\n';
  for (const sk of skills) md += `    ${mid('sk', sk.name)}["${mlabel(sk.name)}<br/>${sk.data.metadata?.autonomy ?? ''}"]:::skill\n`;
  for (const sk of visiting) md += `    ${mid('sk', sk.name)}["${mlabel(sk.name)}<br/>(${sk.dept})"]:::skill\n`;
  md += '  end\n  subgraph Procedures\n';
  for (const s of sops) {
    const c = cov.get(s.data.id);
    const cls = all.skillsBySop.has(s.data.id) ? 'sop' : 'people';
    md += `    ${mid('sop', s.data.id)}["${mlabel(s.data.id)}<br/>${mlabel(s.data.title)}<br/>${c.covered} of ${c.total} steps"]:::${cls}\n`;
  }
  md += '  end\n';
  const shown = new Set([...skills, ...visiting].map((k) => k.name));
  for (const ag of agents) for (const n of ag.data.skills ?? []) {
    if (shown.has(n)) md += `  ${mid('ag', ag.name)} --> ${mid('sk', n)}\n`;
  }
  const ownSops = new Set(sops.map((s) => s.data.id));
  for (const sk of [...skills, ...visiting]) for (const id of skillSops(sk)) {
    if (!ownSops.has(id)) continue;
    const steps = stepsFor(sk, id);
    md += `  ${mid('sk', sk.name)} -->${steps ? `|"steps ${mlabel(steps)}"|` : ''} ${mid('sop', id)}\n`;
  }
  md += '```\n\n';

  // Procedure table
  md += '## Procedures\n\n';
  md += '| SOP | Accountable | Responsible | Agent skills (steps) | Agents | Steps with agent help | KPIs | Max autonomy |\n|---|---|---|---|---|---|---|---|\n';
  for (const s of sops) {
    const r = s.data.raci ?? {};
    const sks = all.skillsBySop.get(s.data.id) ?? [];
    const skCell = sks.map((k) => {
      const steps = stepsFor(k, s.data.id);
      return `[\`${k.name}\`](../../departments/${k.dept}/skills/${k.name}/SKILL.md)${steps ? ` (${steps})` : ''}`;
    });
    const ags = [...new Map(sks.flatMap((k) => all.agentsBySkill.get(k.name) ?? []).map((a) => [a.name, a])).values()]
      .map((a) => `[${a.name}](../../departments/${a.dept}/agents/${a.name}.md)`);
    const kp = (s.data.kpis ?? []).map((k) => `[${k}](kpis.md#${k.toLowerCase()})`);
    const c = cov.get(s.data.id);
    const covCell = `${c.covered} of ${c.total}${c.people.length ? `<br>people: ${compactSteps(c.people)}` : ''}`;
    md += `| [${s.data.id}](sops/${s.name}) ${esc(s.data.title)} | ${r.accountable ? roleLink(r.accountable) : ''} | ${(r.responsible ?? []).map(roleLink).join(', ')} | ${skCell.join('<br>') || '*None*'} | ${ags.join(', ')} | ${covCell} | ${kp.join(', ')} | ${s.data.max_autonomy ?? ''} |\n`;
  }
  md += '\n';

  // Linked procedures in other departments
  const cross = [];
  for (const s of sops) for (const id of s.data.related_sops ?? []) {
    const t = all.sopById.get(id);
    if (t && t.dept !== dept) cross.push([s, t]);
  }
  md += '## Linked procedures in other departments\n\n';
  if (!cross.length) md += 'None.\n\n';
  else {
    md += 'From each SOP\'s `related_sops`: the places where work passes to, or depends on, another department.\n\n| This department | Linked procedure | Department |\n|---|---|---|\n';
    for (const [s, t] of cross) md += `| [${s.data.id}](sops/${s.name}) ${esc(s.data.title)} | [${t.data.id}](../${t.dept}/sops/${t.name}) ${esc(t.data.title)} | ${t.dept} |\n`;
    md += '\n';
  }
  md += 'See also: [company map](../00-company-foundations/company-map.md) · [roles and RACI](roles-and-raci.md) · [KPIs](kpis.md)\n';
  return md;
}

function companyMap(all, titles, banner) {
  const { depts, sopById } = all;
  const pairs = new Map();
  for (const d of depts) for (const s of d.sops) for (const id of s.data.related_sops ?? []) {
    const t = sopById.get(id);
    if (!t || t.dept === d.dept) continue;
    const key = [d.dept, t.dept].sort().join('|');
    if (!pairs.has(key)) pairs.set(key, new Set());
    pairs.get(key).add([s.data.id, t.data.id].sort().join('|'));
  }
  const sortedPairs = [...pairs.entries()].sort((p, q) => q[1].size - p[1].size || p[0].localeCompare(q[0]));

  let md = banner('the frontmatter of manual/*/sops, departments/*/skills and departments/*/agents');
  md += `# Company map\n\nHow the ${depts.length} departments connect. A line means one department's SOP lists another department's SOP in \`related_sops\`; the number counts the distinct procedure pairs. Each department also has its own map of agents, skills and procedures.\n\n`;
  md += '```mermaid\nflowchart LR\n';
  for (const d of depts) md += `  ${mid('d', d.dept)}["${mlabel(titles.get(d.dept))}"]\n`;
  for (const [key, set] of sortedPairs) {
    const [a, b] = key.split('|');
    md += `  ${mid('d', a)} ---|${set.size}| ${mid('d', b)}\n`;
  }
  md += '```\n\n';

  md += '## Departments\n\n| Department | Procedures | Skills | Role agents | KPIs | Steps with agent help | Map |\n|---|---|---|---|---|---|---|\n';
  const tot = { sops: 0, skills: 0, agents: 0, kpis: 0, steps: 0, covered: 0 };
  for (const d of depts) {
    let steps = 0;
    let covered = 0;
    for (const s of d.sops) {
      const c = coverage(all, s.data.id);
      steps += c.total;
      covered += c.covered;
    }
    tot.sops += d.sops.length; tot.skills += d.skills.length; tot.agents += d.agents.length; tot.kpis += d.kpis.length;
    tot.steps += steps; tot.covered += covered;
    md += `| [${esc(titles.get(d.dept))}](../${d.dept}/README.md) | ${d.sops.length} | ${d.skills.length} | ${d.agents.length} | ${d.kpis.length} | ${covered} of ${steps} | [map](../${d.dept}/map.md) |\n`;
  }
  md += `| **Total** | **${tot.sops}** | **${tot.skills}** | **${tot.agents}** | **${tot.kpis}** | **${tot.covered} of ${tot.steps}** | |\n\n`;
  md += 'Steps without agent help are done by people. Each SOP\'s Procedure table says who does them, and each department map lists them per procedure.\n\n';

  md += '## Department links\n\n| Departments | Linked procedure pairs |\n|---|---|\n';
  for (const [key, set] of sortedPairs) {
    const [a, b] = key.split('|');
    const list = [...set].sort().map((p) => p.split('|').map((id) => {
      const s = sopById.get(id);
      return `[${id}](../${s.dept}/sops/${s.name})`;
    }).join(' ↔ '));
    md += `| ${esc(titles.get(a))} ↔ ${esc(titles.get(b))} (${set.size}) | ${list.join('<br>')} |\n`;
  }
  md += '\nFor tools and agents, the same data is in [`graph.json`](graph.json): every role, procedure, skill, agent and KPI, and every link between them.\n';
  return md;
}

function graphJson(all, titles) {
  const { roles, depts, sopById } = all;
  const nodes = [];
  const edges = [];
  const edge = (from, type, to, extra) => edges.push({ from, type, to, ...(extra ?? {}) });
  for (const r of roles) nodes.push({ id: `role:${r.id}`, type: 'role', department: r.department, title: r.title, path: `manual/00-company-foundations/roles-directory.md#${r.id}` });
  for (const d of depts) {
    for (const s of d.sops) {
      const id = `sop:${s.data.id}`;
      const c = coverage(all, s.data.id);
      nodes.push({ id, type: 'sop', department: d.dept, title: s.data.title, max_autonomy: s.data.max_autonomy, steps: c.total, people_only_steps: compactSteps(c.people), path: rel(s.file) });
      if (s.data.owner) edge(id, 'owner', `role:${s.data.owner}`);
      const r = s.data.raci ?? {};
      if (r.accountable) edge(id, 'accountable', `role:${r.accountable}`);
      for (const x of r.responsible ?? []) edge(id, 'responsible', `role:${x}`);
      for (const x of r.consulted ?? []) edge(id, 'consulted', `role:${x}`);
      for (const x of r.informed ?? []) edge(id, 'informed', `role:${x}`);
      for (const k of s.data.kpis ?? []) edge(id, 'measured_by', `kpi:${k}`);
      for (const x of s.data.related_sops ?? []) if (sopById.has(x)) edge(id, 'related', `sop:${x}`);
    }
    for (const sk of d.skills) {
      const id = `skill:${sk.name}`;
      nodes.push({ id, type: 'skill', department: d.dept, autonomy: sk.data.metadata?.autonomy, path: rel(sk.file) });
      for (const s of skillSops(sk)) {
        const steps = stepsFor(sk, s);
        edge(id, 'carries_out', `sop:${s}`, steps ? { steps } : undefined);
      }
    }
    for (const ag of d.agents) {
      const id = `agent:${ag.name}`;
      nodes.push({ id, type: 'agent', department: d.dept, path: rel(ag.file) });
      for (const n of ag.data.skills ?? []) edge(id, 'uses', `skill:${n}`);
    }
    for (const k of d.kpis) {
      nodes.push({ id: `kpi:${k.id}`, type: 'kpi', department: d.dept, title: k.name, path: `manual/${d.dept}/kpis.md#${k.id.toLowerCase()}` });
      if (k.owner) edge(`kpi:${k.id}`, 'owned_by', `role:${k.owner}`);
    }
  }
  const ids = new Set(nodes.map((n) => n.id));
  for (const e of edges) {
    if (!ids.has(e.from) || !ids.has(e.to)) throw new Error(`graph.json edge points to a missing node: ${e.from} -${e.type}-> ${e.to}`);
  }
  const counts = {};
  for (const n of nodes) counts[n.type] = (counts[n.type] ?? 0) + 1;
  counts.edges = edges.length;
  const head = [
    '  "generated_by": "scripts/build.mjs (npm run build). Do not edit.",',
    `  "version": ${JSON.stringify(readJson(join(ROOT, 'package.json')).version)},`,
    `  "departments": ${JSON.stringify(depts.map((d) => ({ id: d.dept, title: titles.get(d.dept) })))},`,
    '  "edge_types": {',
    '    "owner": "sop -> role that owns the procedure",',
    '    "accountable": "sop -> RACI accountable role",',
    '    "responsible": "sop -> RACI responsible role",',
    '    "consulted": "sop -> RACI consulted role",',
    '    "informed": "sop -> RACI informed role",',
    '    "measured_by": "sop -> kpi",',
    '    "related": "sop -> related sop (related_sops)",',
    '    "carries_out": "skill -> sop, with the step numbers it carries out",',
    '    "uses": "agent -> skill",',
    '    "owned_by": "kpi -> owning role"',
    '  },',
    `  "counts": ${JSON.stringify(counts)},`,
  ].join('\n');
  // One node or edge per line keeps diffs readable.
  return `{\n${head}\n  "nodes": [\n${nodes.map((n) => `    ${JSON.stringify(n)}`).join(',\n')}\n  ],\n  "edges": [\n${edges.map((e) => `    ${JSON.stringify(e)}`).join(',\n')}\n  ]\n}\n`;
}

/** Write every map file using build.mjs's writer, banner and department titles. */
export function buildMaps({ write, banner, deptTitle }) {
  const all = loadAll();
  const titles = new Map(all.depts.map((d) => [d.dept, deptTitle(d.dept)]));
  for (const d of all.depts) write(join(ROOT, 'manual', d.dept, 'map.md'), deptMap(d, titles.get(d.dept), all, banner));
  write(join(ROOT, 'manual', '00-company-foundations', 'company-map.md'), companyMap(all, titles, banner));
  write(join(ROOT, 'manual', '00-company-foundations', 'graph.json'), graphJson(all, titles));
}
