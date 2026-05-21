import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = (...parts) => path.join(rootDir, ...parts);

const paths = {
  tokens: file('tokens', 'pgts.tokens.json'),
  css: file('css', 'pgts.css'),
  dtcg: file('tokens', 'pgts.dtcg.json'),
  design: file('DESIGN.md'),
  skill: file('SKILL.md'),
  webSkill: file('skills', 'web', 'SKILL.md'),
  appleSkill: file('skills', 'apple', 'SKILL.md'),
  androidSkill: file('skills', 'android', 'SKILL.md'),
  figmaGuidelines: file('guidelines', 'Guidelines.md'),
  figmaTokens: file('guidelines', 'tokens.md'),
  swift: file('platforms', 'apple', 'PGTS.swift'),
  kotlin: file('platforms', 'android', 'PGTSTypography.kt'),
};

const readJson = async (filePath) => JSON.parse(await readFile(filePath, 'utf8'));
const readText = async (filePath) => readFile(filePath, 'utf8');
const fail = (message) => {
  console.error(message);
  process.exitCode = 1;
};

const tokens = await readJson(paths.tokens);
const css = await readText(paths.css);
const dtcg = await readJson(paths.dtcg);
const design = await readText(paths.design);
const skill = await readText(paths.skill);
const webSkill = await readText(paths.webSkill);
const appleSkill = await readText(paths.appleSkill);
const androidSkill = await readText(paths.androidSkill);
const figmaGuidelines = await readText(paths.figmaGuidelines);
const figmaTokens = await readText(paths.figmaTokens);
const swift = await readText(paths.swift);
const kotlin = await readText(paths.kotlin);

if (tokens.status !== 'alpha') fail('Expected tokens.status to be "alpha".');
if (!Number.isFinite(tokens.basePx) || tokens.basePx <= 0) fail('Expected positive numeric basePx.');
if (!Array.isArray(tokens.roles) || tokens.roles.length === 0) fail('Expected a non-empty roles array.');

const roleIds = new Set();
const requiredLean = ['display', 'headline-large', 'title-large', 'title', 'body', 'footnote'];
if (JSON.stringify(tokens.leanRoles) !== JSON.stringify(requiredLean)) {
  fail(`Lean roles must remain exactly: ${requiredLean.join(', ')}`);
}

for (const role of tokens.roles) {
  if (!role.id) fail('Every role must have an id.');
  if (roleIds.has(role.id)) fail(`Duplicate role id: ${role.id}`);
  roleIds.add(role.id);

  for (const field of ['role', 'family', 'className', 'traditionalName', 'values']) {
    if (!role[field]) fail(`Role ${role.id} is missing ${field}.`);
  }

  const fontSize = role.values?.fontSize;
  const fluid = role.values?.fluid;
  const lineHeight = role.values?.lineHeight;
  for (const [label, value] of Object.entries({
    minRem: fontSize?.minRem,
    maxRem: fontSize?.maxRem,
    mobilePx: fontSize?.mobilePx,
    desktopPx: fontSize?.desktopPx,
    printPx: fontSize?.printPx,
    printPt: fontSize?.printPt,
    fluidVw: fluid?.vw,
    fluidMaxRem: fluid?.maxRem,
    lineHeightMinPx: lineHeight?.minPx,
    lineHeightMaxPx: lineHeight?.maxPx,
  })) {
    if (!Number.isFinite(value)) fail(`Role ${role.id} has invalid numeric value: ${label}`);
  }
  if (typeof lineHeight?.fluid !== 'string') fail(`Role ${role.id} is missing fluid line-height.`);

  for (const expectedCss of [
    `--pgts-${role.id}-font-size-min`,
    `--pgts-${role.id}-font-size-fluid`,
    role.className,
    `.fluid ${role.className}`,
    `.fluid-clamped ${role.className}`,
  ]) {
    if (!css.includes(expectedCss)) fail(`Generated CSS is missing ${expectedCss}`);
  }

  if (!dtcg.pgts?.roles?.[role.id]) fail(`DTCG export is missing role ${role.id}`);
}

for (const roleId of requiredLean) {
  if (!roleIds.has(roleId)) fail(`Lean role does not exist in roles: ${roleId}.`);
}

for (const mode of ['.fluid ', '.fluid-clamped ', '@media print']) {
  if (!css.includes(mode)) fail(`Generated CSS is missing mode ${mode}`);
}

const docs = {
  'DESIGN.md': design,
  'SKILL.md': skill,
  'skills/web/SKILL.md': webSkill,
  'skills/apple/SKILL.md': appleSkill,
  'skills/android/SKILL.md': androidSkill,
  'guidelines/Guidelines.md': figmaGuidelines,
  'guidelines/tokens.md': figmaTokens,
};

for (const [label, content] of Object.entries(docs)) {
  if (!content.includes('tokens/pgts.tokens.json')) {
    fail(`${label} must link to tokens/pgts.tokens.json.`);
  }
}

const roleReferenceSurfaces = {
  'DESIGN.md': design,
  'SKILL.md': skill,
  'skills/web/SKILL.md': webSkill,
  'skills/apple/SKILL.md': appleSkill,
  'skills/android/SKILL.md': androidSkill,
  'guidelines/Guidelines.md': figmaGuidelines,
  'guidelines/tokens.md': figmaTokens,
  'platforms/apple/PGTS.swift': swift,
  'platforms/android/PGTSTypography.kt': kotlin,
};

for (const [label, content] of Object.entries(roleReferenceSurfaces)) {
  for (const roleId of roleIds) {
    if (!content.includes(roleId)) fail(`${label} is missing canonical role ${roleId}.`);
  }
}

if (!design.startsWith('---\n')) fail('DESIGN.md must start with YAML front matter.');
if (!design.includes('\ntypography:\n')) fail('DESIGN.md front matter must include typography tokens.');
for (const heading of ['## Overview', '## Typography', '## Layout', '## Components', "## Do's and Don'ts"]) {
  if (!design.includes(heading)) fail(`DESIGN.md is missing ${heading}.`);
}

if (!skill.startsWith('---\n') || !skill.includes('name: pretty-good-type-scale')) {
  fail('SKILL.md must include skill front matter.');
}

for (const [label, content, expectedName] of [
  ['skills/web/SKILL.md', webSkill, 'name: pgts-web'],
  ['skills/apple/SKILL.md', appleSkill, 'name: pgts-apple'],
  ['skills/android/SKILL.md', androidSkill, 'name: pgts-android'],
]) {
  if (!content.startsWith('---\n') || !content.includes(expectedName)) {
    fail(`${label} must include skill front matter.`);
  }
}

if (!webSkill.includes('css/pgts.css')) fail('Web skill must reference generated CSS directly.');
if (!appleSkill.includes('platforms/apple/PGTS.swift')) fail('Apple skill must reference generated Swift directly.');
if (!androidSkill.includes('platforms/android/PGTSTypography.kt')) fail('Android skill must reference generated Kotlin directly.');

if (!swift.includes('public enum PGTSRole') || !swift.includes('public enum PGTSContext')) {
  fail('Swift export is missing PGTSRole or PGTSContext.');
}

if (!kotlin.includes('enum class PGTSRole') || !kotlin.includes('val PGTSTypography = Typography')) {
  fail('Android export is missing PGTSRole or Material Typography mapping.');
}

if (!process.exitCode) {
  console.log(`Validated ${tokens.roles.length} PGTS roles.`);
}
