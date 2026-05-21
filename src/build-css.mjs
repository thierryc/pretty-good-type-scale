import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tokenPath = path.join(rootDir, 'tokens', 'pgts.tokens.json');
const cssPath = path.join(rootDir, 'css', 'pgts.css');
const dtcgPath = path.join(rootDir, 'tokens', 'pgts.dtcg.json');
const swiftPath = path.join(rootDir, 'platforms', 'apple', 'PGTS.swift');
const kotlinPath = path.join(rootDir, 'platforms', 'android', 'PGTSTypography.kt');

const tokens = JSON.parse(await readFile(tokenPath, 'utf8'));

const trim = (value, precision = 4) => Number(Number(value).toFixed(precision)).toString();
const rem = (value) => `${trim(value, 3)}rem`;
const px = (value) => `${trim(value, 3)}px`;
const pt = (value) => `${trim(value, 3)}pt`;
const sp = (value) => `${trim(value, 3)}sp`;
const vw = (value) => `${trim(value, 4)}vw`;
const cssName = (role, suffix) => `--pgts-${role.id}-${suffix}`;
const ratio = (lineHeightPx, fontSizePx) => trim(lineHeightPx / fontSizePx, 4);

const capitalize = (value) => `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
const camelCase = (value) => value.split('-').map((part, index) => (
  index === 0 ? part : capitalize(part)
)).join('');
const pascalCase = (value) => capitalize(camelCase(value));
const screamingSnakeCase = (value) => value.replaceAll('-', '_').toUpperCase();
const stringLiteral = (value) => value.replaceAll('\\', '\\\\').replaceAll('"', '\\"');

const roleClassSelector = (role) => role.className || `.${role.id}`;
const aliasSelectors = (role) => role.htmlAliases.map((tag) => `.pgts ${tag}`);
const baseSelectors = (role) => [
  roleClassSelector(role),
  `.pgts ${roleClassSelector(role)}`,
  ...aliasSelectors(role),
];
const modeSelectors = (role, mode) => [
  `.${mode} ${roleClassSelector(role)}`,
  `.pgts.${mode} ${roleClassSelector(role)}`,
  ...role.htmlAliases.flatMap((tag) => [`.pgts.${mode} ${tag}`, `.pgts .${mode} ${tag}`]),
];

const familyDeclaration = (role) => {
  if (role.family === 'heading') {
    return [
      '  font-family: var(--pgts-heading-font-family);',
      '  font-variation-settings: "wght" var(--pgts-heading-wght-axis), "wdth" var(--pgts-heading-wdth-axis), "opsz" var(--pgts-heading-opsz-axis);',
    ].join('\n');
  }

  return '  font-family: var(--pgts-body-font-family);';
};

const selectorsToCss = (selectors) => selectors.join(',\n');

const variableBlock = tokens.roles.map((role) => {
  const { fontSize, fluid, lineHeight } = role.values;
  return [
    `  ${cssName(role, 'font-size-min')}: ${rem(fontSize.minRem)};`,
    `  ${cssName(role, 'font-size-max')}: ${rem(fontSize.maxRem)};`,
    `  ${cssName(role, 'font-size-fluid')}: ${vw(fluid.vw)};`,
    `  ${cssName(role, 'font-size-fluid-max')}: ${rem(fluid.maxRem)};`,
    `  ${cssName(role, 'font-size-print')}: ${pt(fontSize.printPt)};`,
    `  ${cssName(role, 'font-size-print-px')}: ${px(fontSize.printPx)};`,
    `  ${cssName(role, 'line-height-min')}: ${px(lineHeight.minPx)};`,
    `  ${cssName(role, 'line-height-max')}: ${px(lineHeight.maxPx)};`,
    `  ${cssName(role, 'line-height-fluid')}: ${lineHeight.fluid};`,
    `  ${cssName(role, 'letter-spacing')}: normal;`,
  ].join('\n');
}).join('\n\n');

const baseRoleBlocks = tokens.roles.map((role) => `
${selectorsToCss(baseSelectors(role))} {
${familyDeclaration(role)}
  font-size: var(${cssName(role, 'font-size-min')});
  letter-spacing: var(${cssName(role, 'letter-spacing')});
  line-height: var(${cssName(role, 'line-height-min')});
}`).join('\n');

const desktopRoleBlocks = tokens.roles.map((role) => `
${selectorsToCss(baseSelectors(role))} {
  font-size: var(${cssName(role, 'font-size-max')});
  line-height: var(${cssName(role, 'line-height-max')});
}`).join('\n');

const fluidRoleBlocks = tokens.roles.map((role) => `
${selectorsToCss(modeSelectors(role, 'fluid'))} {
  font-size: max(var(${cssName(role, 'font-size-min')}), var(${cssName(role, 'font-size-fluid')}));
  line-height: var(${cssName(role, 'line-height-fluid')});
}`).join('\n');

const fluidClampedRoleBlocks = tokens.roles.map((role) => `
${selectorsToCss(modeSelectors(role, 'fluid-clamped'))} {
  font-size: clamp(var(${cssName(role, 'font-size-min')}), var(${cssName(role, 'font-size-fluid')}), var(${cssName(role, 'font-size-fluid-max')}));
  line-height: var(${cssName(role, 'line-height-fluid')});
}`).join('\n');

const printRoleBlocks = tokens.roles.map((role) => `
${selectorsToCss(baseSelectors(role))} {
  font-size: var(${cssName(role, 'font-size-print')});
}`).join('\n');

const css = `/* Generated from tokens/pgts.tokens.json. Do not edit manually. */

:root {
  --pgts-base-px: ${tokens.basePx};
  --pgts-heading-font-family: var(${tokens.fontHooks.heading.cssVariable}, ${tokens.fontHooks.heading.fallback});
  --pgts-body-font-family: var(${tokens.fontHooks.body.cssVariable}, ${tokens.fontHooks.body.fallback});
  --pgts-heading-wght-axis: ${tokens.fontHooks.heading.axisDefaults.wght};
  --pgts-heading-wdth-axis: ${tokens.fontHooks.heading.axisDefaults.wdth};
  --pgts-heading-opsz-axis: ${tokens.fontHooks.heading.axisDefaults.opsz};

${variableBlock}
}

.pgts {
  font-family: var(--pgts-body-font-family);
}

${baseRoleBlocks}

@media screen and (min-width: ${tokens.breakpoints.desktopMinWidth}) {
${desktopRoleBlocks.replaceAll('\n', '\n  ')}
}

${fluidRoleBlocks}

${fluidClampedRoleBlocks}

@media print {
${printRoleBlocks.replaceAll('\n', '\n  ')}
}
`;

const roleTokens = Object.fromEntries(tokens.roles.map((role) => {
  const { fontSize, fluid, lineHeight } = role.values;
  return [role.id, {
    role: {
      $type: 'string',
      $value: role.role,
      $description: role.description,
    },
    traditionalName: {
      $type: 'string',
      $value: role.traditionalName,
    },
    fontSize: {
      mobile: { $type: 'dimension', $value: px(fontSize.mobilePx) },
      desktop: { $type: 'dimension', $value: px(fontSize.desktopPx) },
      min: { $type: 'dimension', $value: rem(fontSize.minRem) },
      max: { $type: 'dimension', $value: rem(fontSize.maxRem) },
      fluid: { $type: 'dimension', $value: vw(fluid.vw) },
      fluidMax: { $type: 'dimension', $value: rem(fluid.maxRem) },
      print: { $type: 'dimension', $value: pt(fontSize.printPt) },
      printPx: { $type: 'dimension', $value: px(fontSize.printPx) },
    },
    lineHeight: {
      mobile: { $type: 'dimension', $value: px(lineHeight.minPx) },
      desktop: { $type: 'dimension', $value: px(lineHeight.maxPx) },
      mobileRatio: { $type: 'number', $value: Number(ratio(lineHeight.minPx, fontSize.mobilePx)) },
      desktopRatio: { $type: 'number', $value: Number(ratio(lineHeight.maxPx, fontSize.desktopPx)) },
      fluid: { $type: 'dimension', $value: lineHeight.fluid },
    },
    className: {
      $type: 'string',
      $value: role.className,
    },
  }];
}));

const dtcg = {
  $description: `${tokens.name} design token export. Generated from tokens/pgts.tokens.json.`,
  pgts: {
    basePx: { $type: 'number', $value: tokens.basePx },
    status: { $type: 'string', $value: tokens.status },
    leanRoles: { $type: 'string', $value: tokens.leanRoles.join(', ') },
    roles: roleTokens,
  },
};

const swiftRoleCases = tokens.roles.map((role) => (
  `    case ${camelCase(role.id)} = "${role.id}"`
)).join('\n');

const swiftDynamicTypeCases = new Map([
  ['editorial-mega-display', 'largeTitle'],
  ['display-large', 'largeTitle'],
  ['display', 'largeTitle'],
  ['headline-large', 'title'],
  ['headline', 'title2'],
  ['title-large', 'title3'],
  ['title', 'headline'],
  ['body', 'body'],
  ['footnote', 'footnote'],
  ['caption', 'caption'],
  ['legal', 'caption2'],
]);

const swiftRoleDynamicType = tokens.roles.map((role) => (
  `        case .${camelCase(role.id)}: return .${swiftDynamicTypeCases.get(role.id) ?? 'body'}`
)).join('\n');

const swiftStyleEntries = tokens.roles.map((role) => {
  const { fontSize, lineHeight } = role.values;
  return `    .${camelCase(role.id)}: PGTSTextStyle(
        role: .${camelCase(role.id)},
        name: "${stringLiteral(role.role)}",
        tokenId: "${role.id}",
        className: "${role.className}",
        traditionalName: "${stringLiteral(role.traditionalName)}",
        family: .${role.family},
        mobilePointSize: ${trim(fontSize.mobilePx, 3)},
        desktopPointSize: ${trim(fontSize.desktopPx, 3)},
        printPointSize: ${trim(fontSize.printPt, 3)},
        mobileLineHeight: ${trim(lineHeight.minPx, 3)},
        desktopLineHeight: ${trim(lineHeight.maxPx, 3)}
    )`;
}).join(',\n');

const swift = `// Generated from tokens/pgts.tokens.json. Do not edit manually.
// Add a module/package declaration in the host project if needed.

import SwiftUI

public enum PGTSContext: String, CaseIterable, Sendable {
    case mobile
    case desktop
    case print
}

public enum PGTSFontFamily: String, CaseIterable, Sendable {
    case heading
    case body
}

public enum PGTSRole: String, CaseIterable, Identifiable, Sendable {
${swiftRoleCases}

    public var id: String { rawValue }

    public var dynamicTypeTextStyle: Font.TextStyle {
        switch self {
${swiftRoleDynamicType}
        }
    }
}

public struct PGTSTextStyle: Equatable, Sendable {
    public let role: PGTSRole
    public let name: String
    public let tokenId: String
    public let className: String
    public let traditionalName: String
    public let family: PGTSFontFamily
    public let mobilePointSize: CGFloat
    public let desktopPointSize: CGFloat
    public let printPointSize: CGFloat
    public let mobileLineHeight: CGFloat
    public let desktopLineHeight: CGFloat

    public func pointSize(for context: PGTSContext) -> CGFloat {
        switch context {
        case .mobile: return mobilePointSize
        case .desktop: return desktopPointSize
        case .print: return printPointSize
        }
    }

    public func lineHeight(for context: PGTSContext) -> CGFloat {
        switch context {
        case .mobile: return mobileLineHeight
        case .desktop: return desktopLineHeight
        case .print: return printPointSize * 1.2
        }
    }

    public func font(for context: PGTSContext, design: Font.Design = .default) -> Font {
        Font.system(size: pointSize(for: context), design: design)
    }
}

public enum PGTS {
    public static let status = "${tokens.status}"
    public static let version = "${tokens.version}"
    public static let basePointSize: CGFloat = ${tokens.basePx}
    public static let leanRoles: [PGTSRole] = [${tokens.leanRoles.map((id) => `.${camelCase(id)}`).join(', ')}]

    public static let styles: [PGTSRole: PGTSTextStyle] = [
${swiftStyleEntries}
    ]

    public static func style(_ role: PGTSRole) -> PGTSTextStyle {
        guard let style = styles[role] else {
            preconditionFailure("Missing PGTS style for \\(role.rawValue)")
        }
        return style
    }
}
`;

const kotlinRoleCases = tokens.roles.map((role) => (
  `    ${screamingSnakeCase(role.id)}("${role.id}")`
)).join(',\n');

const kotlinStyleEntries = tokens.roles.map((role) => {
  const { fontSize, lineHeight } = role.values;
  return `    PGTSRole.${screamingSnakeCase(role.id)} to PGTSTextStyle(
        role = PGTSRole.${screamingSnakeCase(role.id)},
        name = "${stringLiteral(role.role)}",
        tokenId = "${role.id}",
        className = "${role.className}",
        traditionalName = "${stringLiteral(role.traditionalName)}",
        family = PGTSFontFamily.${pascalCase(role.family)},
        mobileSp = ${trim(fontSize.mobilePx, 3)}f,
        desktopSp = ${trim(fontSize.desktopPx, 3)}f,
        printPt = ${trim(fontSize.printPt, 3)}f,
        mobileLineHeightSp = ${trim(lineHeight.minPx, 3)}f,
        desktopLineHeightSp = ${trim(lineHeight.maxPx, 3)}f
    )`;
}).join(',\n');

const kotlin = `// Generated from tokens/pgts.tokens.json. Do not edit manually.
// Add a package declaration in the host project if needed.

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.unit.sp

enum class PGTSContext {
    Mobile,
    Desktop,
    Print
}

enum class PGTSFontFamily {
    Heading,
    Body
}

enum class PGTSRole(val tokenId: String) {
${kotlinRoleCases}
}

data class PGTSTextStyle(
    val role: PGTSRole,
    val name: String,
    val tokenId: String,
    val className: String,
    val traditionalName: String,
    val family: PGTSFontFamily,
    val mobileSp: Float,
    val desktopSp: Float,
    val printPt: Float,
    val mobileLineHeightSp: Float,
    val desktopLineHeightSp: Float
) {
    fun fontSize(context: PGTSContext): Float = when (context) {
        PGTSContext.Mobile -> mobileSp
        PGTSContext.Desktop -> desktopSp
        PGTSContext.Print -> printPt
    }

    fun lineHeight(context: PGTSContext): Float = when (context) {
        PGTSContext.Mobile -> mobileLineHeightSp
        PGTSContext.Desktop -> desktopLineHeightSp
        PGTSContext.Print -> printPt * 1.2f
    }

    fun toTextStyle(context: PGTSContext = PGTSContext.Mobile): TextStyle = TextStyle(
        fontSize = fontSize(context).sp,
        lineHeight = lineHeight(context).sp
    )
}

object PGTS {
    const val status: String = "${tokens.status}"
    const val version: String = "${tokens.version}"
    const val baseSp: Float = ${tokens.basePx}f

    val leanRoles: List<PGTSRole> = listOf(${tokens.leanRoles.map((id) => `PGTSRole.${screamingSnakeCase(id)}`).join(', ')})

    val styles: Map<PGTSRole, PGTSTextStyle> = mapOf(
${kotlinStyleEntries}
    )

    fun style(role: PGTSRole): PGTSTextStyle = styles.getValue(role)
}

val PGTSTypography = Typography(
    displayLarge = PGTS.style(PGTSRole.DISPLAY).toTextStyle(),
    headlineLarge = PGTS.style(PGTSRole.HEADLINE_LARGE).toTextStyle(),
    titleLarge = PGTS.style(PGTSRole.TITLE_LARGE).toTextStyle(),
    titleMedium = PGTS.style(PGTSRole.TITLE).toTextStyle(),
    bodyLarge = PGTS.style(PGTSRole.BODY).toTextStyle(),
    labelSmall = PGTS.style(PGTSRole.FOOTNOTE).toTextStyle()
)
`;

await mkdir(path.dirname(cssPath), { recursive: true });
await mkdir(path.dirname(dtcgPath), { recursive: true });
await mkdir(path.dirname(swiftPath), { recursive: true });
await mkdir(path.dirname(kotlinPath), { recursive: true });
await writeFile(cssPath, css, 'utf8');
await writeFile(dtcgPath, `${JSON.stringify(dtcg, null, 2)}\n`, 'utf8');
await writeFile(swiftPath, swift, 'utf8');
await writeFile(kotlinPath, kotlin, 'utf8');

for (const outputPath of [cssPath, dtcgPath, swiftPath, kotlinPath]) {
  console.log(`Generated ${path.relative(rootDir, outputPath)}`);
}
