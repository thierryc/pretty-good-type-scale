import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = (...parts) => path.join(rootDir, ...parts);

const paths = {
  tokens: file('tokens', 'pgts.tokens.json'),
  appleDynamicType: file('tokens', 'apple-dynamic-type.json'),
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
  appleDynamicTypeData: file('examples', 'apple-dynamic-type-data.js'),
};

const readJson = async (filePath) => JSON.parse(await readFile(filePath, 'utf8'));
const readText = async (filePath) => readFile(filePath, 'utf8');
const fail = (message) => {
  console.error(message);
  process.exitCode = 1;
};

const tokens = await readJson(paths.tokens);
const appleDynamicType = await readJson(paths.appleDynamicType);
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
const appleDynamicTypeData = await readText(paths.appleDynamicTypeData);

if (tokens.status !== 'alpha') fail('Expected tokens.status to be "alpha".');
if (!Number.isFinite(tokens.basePx) || tokens.basePx <= 0) fail('Expected positive numeric basePx.');
if (!Array.isArray(tokens.roles) || tokens.roles.length === 0) fail('Expected a non-empty roles array.');

const roleIds = new Set();
const requiredLean = ['display', 'headline-large', 'title-large', 'title', 'body', 'footnote'];
if (JSON.stringify(tokens.leanRoles) !== JSON.stringify(requiredLean)) {
  fail(`Lean roles must remain exactly: ${requiredLean.join(', ')}`);
}

const dynamicTypeSizes = appleDynamicType.dynamicTypeSizes ?? [];
const applePlatformIds = Object.keys(appleDynamicType.platforms ?? {});
const textStyleIds = new Set((appleDynamicType.textStyles ?? []).map((style) => style.id));
const dynamicSizeIds = new Set(dynamicTypeSizes.map((size) => size.id));
const requiredDynamicTypeSizes = [
  'xSmall',
  'small',
  'medium',
  'large',
  'xLarge',
  'xxLarge',
  'xxxLarge',
  'accessibility1',
  'accessibility2',
  'accessibility3',
  'accessibility4',
  'accessibility5',
];

if (JSON.stringify(dynamicTypeSizes.map((size) => size.id)) !== JSON.stringify(requiredDynamicTypeSizes)) {
  fail(`Apple Dynamic Type sizes must remain exactly: ${requiredDynamicTypeSizes.join(', ')}`);
}

if (JSON.stringify(dynamicTypeSizes.map((size) => Boolean(size.isAccessibilitySize))) !== JSON.stringify([
  false,
  false,
  false,
  false,
  false,
  false,
  false,
  true,
  true,
  true,
  true,
  true,
])) {
  fail('Apple Dynamic Type accessibility flags are incorrect.');
}

for (const platformId of ['iOS', 'iPadOS', 'macOS', 'tvOS']) {
  if (!applePlatformIds.includes(platformId)) fail(`Apple Dynamic Type data is missing platform ${platformId}.`);
}

const appleMetric = (styleId, sizeId, metric) => appleDynamicType.iosTextStyleMetrics?.[styleId]?.[sizeId]?.[metric];
const appleRatio = (styleId, sizeId, metric) => {
  const base = appleMetric(styleId, 'large', metric);
  const target = appleMetric(styleId, sizeId, metric);
  if (!Number.isFinite(base) || !Number.isFinite(target)) {
    fail(`Missing Apple metric ${metric} for ${styleId}/${sizeId}.`);
    return 1;
  }
  return target / base;
};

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

  const appleMapping = appleDynamicType.roleMappings?.[role.id];
  if (!appleMapping) fail(`Apple Dynamic Type data is missing role mapping for ${role.id}`);
  if (appleMapping && !textStyleIds.has(appleMapping.dynamicTextStyle)) {
    fail(`Role ${role.id} maps to unknown Apple text style ${appleMapping.dynamicTextStyle}.`);
  }
  if (appleMapping && !appleDynamicType.tvOSLargeTextStyleMetrics?.[appleMapping.tvOSStyle]) {
    fail(`Role ${role.id} maps to unknown tvOS text style ${appleMapping.tvOSStyle}.`);
  }

  if (!dtcg.pgts?.appleDynamicType?.roles?.[role.id]) {
    fail(`DTCG Apple Dynamic Type export is missing role ${role.id}.`);
  }
}

for (const roleId of requiredLean) {
  if (!roleIds.has(roleId)) fail(`Lean role does not exist in roles: ${roleId}.`);
}

for (const [styleId, bySize] of Object.entries(appleDynamicType.iosTextStyleMetrics ?? {})) {
  if (!textStyleIds.has(styleId)) fail(`Apple iOS metrics include unknown text style ${styleId}.`);
  let previousPointSize = -Infinity;
  let previousLineHeight = -Infinity;
  for (const sizeId of requiredDynamicTypeSizes) {
    if (!dynamicSizeIds.has(sizeId)) fail(`Unknown Dynamic Type size in validation: ${sizeId}.`);
    const metric = bySize[sizeId];
    if (!metric) fail(`Apple iOS metrics for ${styleId} are missing ${sizeId}.`);
    if (!Number.isFinite(metric?.pointSize) || !Number.isFinite(metric?.lineHeight)) {
      fail(`Apple iOS metrics for ${styleId}/${sizeId} must include numeric pointSize and lineHeight.`);
      continue;
    }
    if (metric.pointSize < previousPointSize) fail(`Apple iOS point sizes must be monotonic for ${styleId}.`);
    if (metric.lineHeight < previousLineHeight) fail(`Apple iOS line heights must be monotonic for ${styleId}.`);
    previousPointSize = metric.pointSize;
    previousLineHeight = metric.lineHeight;
  }
}

const approxEqual = (actual, expected, tolerance = 0.0001) => Math.abs(actual - expected) <= tolerance;
if (!approxEqual(appleRatio('body', 'accessibility5', 'pointSize'), 53 / 17)) {
  fail('Expected iOS body accessibility5 ratio to equal 53 / 17.');
}

for (const role of tokens.roles) {
  const mapping = appleDynamicType.roleMappings[role.id];
  const largePointMultiplier = appleRatio(mapping.dynamicTextStyle, 'large', 'pointSize');
  const largeLineMultiplier = appleRatio(mapping.dynamicTextStyle, 'large', 'lineHeight');
  if (!approxEqual(largePointMultiplier, 1)) fail(`Expected .large point multiplier to be 1 for ${role.id}.`);
  if (!approxEqual(largeLineMultiplier, 1)) fail(`Expected .large line-height multiplier to be 1 for ${role.id}.`);

  const bodyLarge = dtcg.pgts.appleDynamicType.roles[role.id]?.platforms?.iOS?.large?.fontSize?.$value;
  if (role.id === 'body' && bodyLarge !== '16pt') {
    fail('Expected iOS .large PGTS body to remain 16pt.');
  }

  const tvOSStyle = appleDynamicType.tvOSLargeTextStyleMetrics[mapping.tvOSStyle];
  const tvOSLarge = dtcg.pgts.appleDynamicType.roles[role.id]?.platforms?.tvOS?.large;
  const tvOSFontSize = Number.parseFloat(tvOSLarge?.fontSize?.$value);
  const tvOSLineHeight = Number.parseFloat(tvOSLarge?.lineHeight?.$value);
  if (tvOSFontSize < tvOSStyle.pointSize) {
    fail(`tvOS .large font size for ${role.id} is below Apple ${mapping.tvOSStyle} default.`);
  }
  if (tvOSLineHeight < tvOSStyle.lineHeight) {
    fail(`tvOS .large line height for ${role.id} is below Apple ${mapping.tvOSStyle} default.`);
  }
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
if (!appleSkill.includes('tokens/apple-dynamic-type.json')) fail('Apple skill must reference Apple Dynamic Type token data.');
if (!androidSkill.includes('platforms/android/PGTSTypography.kt')) fail('Android skill must reference generated Kotlin directly.');

for (const expectedSwiftSurface of [
  'public enum PGTSRole',
  'public enum PGTSContext',
  'public enum PGTSDynamicTypeSize',
  'public enum PGTSApplePlatform',
  'public enum PGTSAppleTextStyle',
  'public func scaledPointSize',
  'UIFontMetrics(forTextStyle:',
]) {
  if (!swift.includes(expectedSwiftSurface)) {
    fail(`Swift export is missing ${expectedSwiftSurface}.`);
  }
}

for (const role of tokens.roles) {
  if (!swift.includes(`case ${role.id.split('-').map((part, index) => (
    index === 0 ? part : `${part.charAt(0).toUpperCase()}${part.slice(1)}`
  )).join('')} = "${role.id}"`)) {
    fail(`Swift export is missing role case ${role.id}.`);
  }
}

for (const size of dynamicTypeSizes) {
  if (!swift.includes(`case ${size.id} = "${size.id}"`)) {
    fail(`Swift export is missing Dynamic Type size ${size.id}.`);
  }
}

if (!kotlin.includes('enum class PGTSRole') || !kotlin.includes('val PGTSTypography = Typography')) {
  fail('Android export is missing PGTSRole or Material Typography mapping.');
}

if (!appleDynamicTypeData.includes('window.PGTSAppleDynamicTypeData')) {
  fail('Generated Apple Dynamic Type browser data is missing global payload.');
}

for (const role of tokens.roles) {
  if (!appleDynamicTypeData.includes(`"id": "${role.id}"`)) {
    fail(`Generated Apple Dynamic Type browser data is missing role ${role.id}.`);
  }
}

if (!process.exitCode) {
  console.log(`Validated ${tokens.roles.length} PGTS roles.`);
}
