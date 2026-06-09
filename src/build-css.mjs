import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tokenPath = path.join(rootDir, 'tokens', 'pgts.tokens.json');
const appleDynamicTypePath = path.join(rootDir, 'tokens', 'apple-dynamic-type.json');
const cssPath = path.join(rootDir, 'css', 'pgts.css');
const dtcgPath = path.join(rootDir, 'tokens', 'pgts.dtcg.json');
const swiftPath = path.join(rootDir, 'platforms', 'apple', 'PGTS.swift');
const kotlinPath = path.join(rootDir, 'platforms', 'android', 'PGTSTypography.kt');
const appleDynamicTypeDataPath = path.join(rootDir, 'examples', 'apple-dynamic-type-data.js');

const tokens = JSON.parse(await readFile(tokenPath, 'utf8'));
const appleDynamicType = JSON.parse(await readFile(appleDynamicTypePath, 'utf8'));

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
const swiftDouble = (value, precision = 3) => {
  const formatted = trim(value, precision);
  return formatted.includes('.') ? formatted : `${formatted}.0`;
};
const jsonScriptLiteral = (value) => value
  .replaceAll('\\', '\\\\')
  .replaceAll('</script', '<\\/script');

const dynamicTypeSizes = appleDynamicType.dynamicTypeSizes;
const textStyleById = new Map(appleDynamicType.textStyles.map((style) => [style.id, style]));
const roleAppleMapping = (role) => appleDynamicType.roleMappings[role.id];
const dynamicTypeMetric = (styleId, sizeId) => appleDynamicType.iosTextStyleMetrics[styleId]?.[sizeId];
const dynamicTypeRatio = (styleId, sizeId, metric = 'pointSize') => {
  const base = dynamicTypeMetric(styleId, 'large')?.[metric];
  const target = dynamicTypeMetric(styleId, sizeId)?.[metric];
  if (!Number.isFinite(base) || !Number.isFinite(target)) {
    throw new Error(`Missing Apple Dynamic Type ${metric} for ${styleId}/${sizeId}`);
  }
  return target / base;
};
const roleBasePointSize = (role, platformId) => {
  const { fontSize } = role.values;
  if (platformId === 'iOS') return fontSize.mobilePx;
  if (platformId === 'tvOS') {
    const mapping = roleAppleMapping(role);
    const tvOSMetric = appleDynamicType.tvOSLargeTextStyleMetrics[mapping.tvOSStyle];
    return Math.max(fontSize.desktopPx, tvOSMetric.pointSize);
  }
  return fontSize.desktopPx;
};
const roleBaseLineHeight = (role, platformId) => {
  const { lineHeight } = role.values;
  if (platformId === 'iOS') return lineHeight.minPx;
  if (platformId === 'tvOS') {
    const mapping = roleAppleMapping(role);
    const tvOSMetric = appleDynamicType.tvOSLargeTextStyleMetrics[mapping.tvOSStyle];
    return Math.max(lineHeight.maxPx, tvOSMetric.lineHeight);
  }
  return lineHeight.maxPx;
};
const scaledAppleRole = (role, platformId, sizeId) => {
  const platform = appleDynamicType.platforms[platformId];
  const mapping = roleAppleMapping(role);
  const pointBase = roleBasePointSize(role, platformId);
  const lineBase = roleBaseLineHeight(role, platformId);
  const pointMultiplier = platform.supportsUserDynamicType
    ? dynamicTypeRatio(mapping.dynamicTextStyle, sizeId, 'pointSize')
    : 1;
  const lineMultiplier = platform.supportsUserDynamicType
    ? dynamicTypeRatio(mapping.dynamicTextStyle, sizeId, 'lineHeight')
    : 1;

  return {
    pointSize: Number(trim(pointBase * pointMultiplier, 3)),
    lineHeight: Number(trim(lineBase * lineMultiplier, 3)),
    pointMultiplier: Number(trim(pointMultiplier, 4)),
    lineHeightMultiplier: Number(trim(lineMultiplier, 4)),
  };
};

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

const applePlatformIds = Object.keys(appleDynamicType.platforms);
const appleDynamicRoleTokens = Object.fromEntries(tokens.roles.map((role) => {
  const mapping = roleAppleMapping(role);
  const platformTokens = Object.fromEntries(applePlatformIds.map((platformId) => [
    platformId,
    Object.fromEntries(dynamicTypeSizes.map((size) => {
      const scaled = scaledAppleRole(role, platformId, size.id);
      return [size.id, {
        fontSize: { $type: 'dimension', $value: pt(scaled.pointSize) },
        lineHeight: { $type: 'dimension', $value: pt(scaled.lineHeight) },
        multiplier: { $type: 'number', $value: scaled.pointMultiplier },
      }];
    })),
  ]));

  return [role.id, {
    dynamicTextStyle: {
      $type: 'string',
      $value: mapping.dynamicTextStyle,
      $description: 'Apple text style used as the Dynamic Type scaling curve.',
    },
    swiftUIRelativeTo: {
      $type: 'string',
      $value: textStyleById.get(mapping.dynamicTextStyle).swiftUITextStyle,
    },
    uiKitTextStyle: {
      $type: 'string',
      $value: textStyleById.get(mapping.dynamicTextStyle).uiKitTextStyle,
    },
    tvOSStyle: {
      $type: 'string',
      $value: mapping.tvOSStyle,
    },
    platforms: platformTokens,
  }];
}));

const dtcg = {
  $description: `${tokens.name} design token export. Generated from tokens/pgts.tokens.json.`,
  pgts: {
    basePx: { $type: 'number', $value: tokens.basePx },
    status: { $type: 'string', $value: tokens.status },
    leanRoles: { $type: 'string', $value: tokens.leanRoles.join(', ') },
    roles: roleTokens,
    appleDynamicType: {
      $description: 'Generated Apple Dynamic Type adapter values. PGTS .large remains the desired baseline.',
      sourceStatus: { $type: 'string', $value: 'iOS/iPadOS exact; macOS static; tvOS projected' },
      dynamicTypeSizes: Object.fromEntries(dynamicTypeSizes.map((size) => [size.id, {
        $type: 'string',
        $value: size.appleLabel,
        $description: size.isAccessibilitySize ? 'Apple accessibility Dynamic Type size.' : 'Apple standard Dynamic Type size.',
      }])),
      roles: appleDynamicRoleTokens,
    },
  },
};

const swiftRoleCases = tokens.roles.map((role) => (
  `    case ${camelCase(role.id)} = "${role.id}"`
)).join('\n');

const swiftDynamicTypeSizeCases = dynamicTypeSizes.map((size) => (
  `    case ${size.id} = "${size.id}"`
)).join('\n');

const swiftDynamicTypeAppleLabel = dynamicTypeSizes.map((size) => (
  `        case .${size.id}: return "${stringLiteral(size.appleLabel)}"`
)).join('\n');

const swiftDynamicTypeAccessibility = dynamicTypeSizes.map((size) => (
  `        case .${size.id}: return ${size.isAccessibilitySize ? 'true' : 'false'}`
)).join('\n');

const swiftDynamicTypeUICategory = dynamicTypeSizes.map((size) => (
  `        case .${size.id}: return .${size.uiContentSizeCategory}`
)).join('\n');

const swiftDynamicTypeFromUICategory = dynamicTypeSizes.map((size) => (
  `        case .${size.uiContentSizeCategory}: self = .${size.id}`
)).join('\n');

const swiftDynamicTypeSwiftUI = dynamicTypeSizes.map((size) => (
  `        case .${size.id}: return .${size.swiftUICase}`
)).join('\n');

const swiftDynamicTypeFromSwiftUI = dynamicTypeSizes.map((size) => (
  `        case .${size.swiftUICase}: self = .${size.id}`
)).join('\n');

const swiftApplePlatformCases = applePlatformIds.map((platformId) => (
  `    case ${platformId} = "${platformId}"`
)).join('\n');

const swiftApplePlatformSupports = applePlatformIds.map((platformId) => (
  `        case .${platformId}: return ${appleDynamicType.platforms[platformId].supportsUserDynamicType ? 'true' : 'false'}`
)).join('\n');

const swiftApplePlatformStatus = applePlatformIds.map((platformId) => (
  `        case .${platformId}: return "${stringLiteral(appleDynamicType.platforms[platformId].sourceStatus)}"`
)).join('\n');

const swiftApplePlatformNote = applePlatformIds.map((platformId) => (
  `        case .${platformId}: return "${stringLiteral(appleDynamicType.platforms[platformId].sourceNote)}"`
)).join('\n');

const swiftTextStyleCases = appleDynamicType.textStyles.map((style) => (
  `    case ${style.id} = "${style.id}"`
)).join('\n');

const swiftTextStyleAppleLabel = appleDynamicType.textStyles.map((style) => (
  `        case .${style.id}: return "${stringLiteral(style.appleLabel)}"`
)).join('\n');

const swiftTextStyleSwiftUIName = appleDynamicType.textStyles.map((style) => (
  `        case .${style.id}: return "${style.swiftUITextStyle}"`
)).join('\n');

const swiftTextStyleUIKitName = appleDynamicType.textStyles.map((style) => (
  `        case .${style.id}: return "${style.uiKitTextStyle}"`
)).join('\n');

const swiftTextStyleSwiftUI = appleDynamicType.textStyles.map((style) => (
  `        case .${style.id}: return .${style.swiftUITextStyle}`
)).join('\n');

const swiftTextStyleUIKit = appleDynamicType.textStyles.map((style) => (
  `        case .${style.id}: return .${style.uiKitTextStyle}`
)).join('\n');

const swiftTvOSTextStyleCases = Object.keys(appleDynamicType.tvOSLargeTextStyleMetrics).map((styleId) => (
  `    case ${styleId} = "${styleId}"`
)).join('\n');

const tvOSStyleLabel = (styleId) => {
  switch (styleId) {
  case 'title1': return 'Title 1';
  case 'title2': return 'Title 2';
  case 'title3': return 'Title 3';
  case 'headline': return 'Headline';
  case 'subtitle1': return 'Subtitle 1';
  case 'callout': return 'Callout';
  case 'body': return 'Body';
  case 'caption1': return 'Caption 1';
  case 'caption2': return 'Caption 2';
  default: return styleId;
  }
};

const swiftTvOSAppleLabel = Object.keys(appleDynamicType.tvOSLargeTextStyleMetrics).map((styleId) => (
  `        case .${styleId}: return "${tvOSStyleLabel(styleId)}"`
)).join('\n');

const swiftTvOSPointSize = Object.entries(appleDynamicType.tvOSLargeTextStyleMetrics).map(([styleId, metric]) => (
  `        case .${styleId}: return ${swiftDouble(metric.pointSize)}`
)).join('\n');

const swiftTvOSLineHeight = Object.entries(appleDynamicType.tvOSLargeTextStyleMetrics).map(([styleId, metric]) => (
  `        case .${styleId}: return ${swiftDouble(metric.lineHeight)}`
)).join('\n');

const swiftRoleAppleTextStyle = tokens.roles.map((role) => (
  `        case .${camelCase(role.id)}: return .${roleAppleMapping(role).dynamicTextStyle}`
)).join('\n');

const swiftRoleTvOSStyle = tokens.roles.map((role) => (
  `        case .${camelCase(role.id)}: return .${roleAppleMapping(role).tvOSStyle}`
)).join('\n');

const swiftAppleTextMetrics = appleDynamicType.textStyles.map((style) => {
  const sizeCases = dynamicTypeSizes.map((size) => {
    const metric = dynamicTypeMetric(style.id, size.id);
    return `            case .${size.id}: return PGTSAppleTextMetrics(pointSize: ${swiftDouble(metric.pointSize)}, lineHeight: ${swiftDouble(metric.lineHeight)})`;
  }).join('\n');

  return `        case .${style.id}:
            switch dynamicTypeSize {
${sizeCases}
            }`;
}).join('\n');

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

#if canImport(UIKit)
import UIKit
#endif

public enum PGTSContext: String, CaseIterable, Sendable {
    case mobile
    case desktop
    case print
}

public enum PGTSFontFamily: String, CaseIterable, Sendable {
    case heading
    case body
}

public enum PGTSApplePlatform: String, CaseIterable, Sendable {
${swiftApplePlatformCases}

    public var supportsUserDynamicType: Bool {
        switch self {
${swiftApplePlatformSupports}
        }
    }

    public var sourceStatus: String {
        switch self {
${swiftApplePlatformStatus}
        }
    }

    public var sourceNote: String {
        switch self {
${swiftApplePlatformNote}
        }
    }
}

public enum PGTSDynamicTypeSize: String, CaseIterable, Identifiable, Sendable {
${swiftDynamicTypeSizeCases}

    public var id: String { rawValue }

    public var appleLabel: String {
        switch self {
${swiftDynamicTypeAppleLabel}
        }
    }

    public var isAccessibilitySize: Bool {
        switch self {
${swiftDynamicTypeAccessibility}
        }
    }

    @available(iOS 15.0, macOS 12.0, tvOS 15.0, watchOS 8.0, *)
    public var swiftUIDynamicTypeSize: DynamicTypeSize {
        switch self {
${swiftDynamicTypeSwiftUI}
        }
    }

    @available(iOS 15.0, macOS 12.0, tvOS 15.0, watchOS 8.0, *)
    public init?(_ dynamicTypeSize: DynamicTypeSize) {
        switch dynamicTypeSize {
${swiftDynamicTypeFromSwiftUI}
        @unknown default: return nil
        }
    }

    #if canImport(UIKit)
    public var uiContentSizeCategory: UIContentSizeCategory {
        switch self {
${swiftDynamicTypeUICategory}
        }
    }

    public init?(_ contentSizeCategory: UIContentSizeCategory) {
        switch contentSizeCategory {
${swiftDynamicTypeFromUICategory}
        default: return nil
        }
    }
    #endif
}

public enum PGTSAppleTextStyle: String, CaseIterable, Sendable {
${swiftTextStyleCases}

    public var appleLabel: String {
        switch self {
${swiftTextStyleAppleLabel}
        }
    }

    public var swiftUITextStyleName: String {
        switch self {
${swiftTextStyleSwiftUIName}
        }
    }

    public var swiftUITextStyle: Font.TextStyle {
        switch self {
${swiftTextStyleSwiftUI}
        }
    }

    #if canImport(UIKit)
    public var uiKitTextStyleName: String {
        switch self {
${swiftTextStyleUIKitName}
        }
    }

    public var uiKitTextStyle: UIFont.TextStyle {
        switch self {
${swiftTextStyleUIKit}
        }
    }
    #endif
}

public enum PGTSTvOSTextStyle: String, CaseIterable, Sendable {
${swiftTvOSTextStyleCases}

    public var appleLabel: String {
        switch self {
${swiftTvOSAppleLabel}
        }
    }

    public var largePointSize: CGFloat {
        switch self {
${swiftTvOSPointSize}
        }
    }

    public var largeLineHeight: CGFloat {
        switch self {
${swiftTvOSLineHeight}
        }
    }
}

public struct PGTSAppleTextMetrics: Equatable, Sendable {
    public let pointSize: CGFloat
    public let lineHeight: CGFloat
}

public enum PGTSRole: String, CaseIterable, Identifiable, Sendable {
${swiftRoleCases}

    public var id: String { rawValue }

    public var appleTextStyle: PGTSAppleTextStyle {
        switch self {
${swiftRoleAppleTextStyle}
        }
    }

    public var dynamicTypeTextStyle: Font.TextStyle {
        appleTextStyle.swiftUITextStyle
    }

    public var tvOSStyle: PGTSTvOSTextStyle {
        switch self {
${swiftRoleTvOSStyle}
        }
    }

    #if canImport(UIKit)
    public var uiKitTextStyle: UIFont.TextStyle {
        appleTextStyle.uiKitTextStyle
    }
    #endif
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

    public var appleTextStyle: PGTSAppleTextStyle { role.appleTextStyle }
    public var tvOSStyle: PGTSTvOSTextStyle { role.tvOSStyle }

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

    public func pointSize(for platform: PGTSApplePlatform) -> CGFloat {
        switch platform {
        case .iOS: return mobilePointSize
        case .iPadOS, .macOS: return desktopPointSize
        case .tvOS: return max(desktopPointSize, tvOSStyle.largePointSize)
        }
    }

    public func lineHeight(for platform: PGTSApplePlatform) -> CGFloat {
        switch platform {
        case .iOS: return mobileLineHeight
        case .iPadOS, .macOS: return desktopLineHeight
        case .tvOS: return max(desktopLineHeight, tvOSStyle.largeLineHeight)
        }
    }

    public func dynamicTypePointMultiplier(for dynamicTypeSize: PGTSDynamicTypeSize) -> CGFloat {
        let base = PGTS.appleTextMetrics(for: appleTextStyle, dynamicTypeSize: .large)
        let target = PGTS.appleTextMetrics(for: appleTextStyle, dynamicTypeSize: dynamicTypeSize)
        return target.pointSize / base.pointSize
    }

    public func dynamicTypeLineHeightMultiplier(for dynamicTypeSize: PGTSDynamicTypeSize) -> CGFloat {
        let base = PGTS.appleTextMetrics(for: appleTextStyle, dynamicTypeSize: .large)
        let target = PGTS.appleTextMetrics(for: appleTextStyle, dynamicTypeSize: dynamicTypeSize)
        return target.lineHeight / base.lineHeight
    }

    public func scaledPointSize(for platform: PGTSApplePlatform, dynamicTypeSize: PGTSDynamicTypeSize) -> CGFloat {
        guard platform.supportsUserDynamicType else { return pointSize(for: platform) }
        return pointSize(for: platform) * dynamicTypePointMultiplier(for: dynamicTypeSize)
    }

    public func scaledLineHeight(for platform: PGTSApplePlatform, dynamicTypeSize: PGTSDynamicTypeSize) -> CGFloat {
        guard platform.supportsUserDynamicType else { return lineHeight(for: platform) }
        return lineHeight(for: platform) * dynamicTypeLineHeightMultiplier(for: dynamicTypeSize)
    }

    public func font(for context: PGTSContext, design: Font.Design = .default) -> Font {
        Font.system(size: pointSize(for: context), design: design)
    }

    public func previewFont(for platform: PGTSApplePlatform, dynamicTypeSize: PGTSDynamicTypeSize, design: Font.Design = .default) -> Font {
        Font.system(size: scaledPointSize(for: platform, dynamicTypeSize: dynamicTypeSize), design: design)
    }

    public func customFont(name: String, platform: PGTSApplePlatform = .iOS) -> Font {
        Font.custom(name, size: pointSize(for: platform), relativeTo: appleTextStyle.swiftUITextStyle)
    }

    #if canImport(UIKit)
    public func uiKitFont(name: String, platform: PGTSApplePlatform = .iOS, compatibleWith traitCollection: UITraitCollection? = nil) -> UIFont? {
        guard let baseFont = UIFont(name: name, size: pointSize(for: platform)) else {
            return nil
        }

        let metrics = UIFontMetrics(forTextStyle: appleTextStyle.uiKitTextStyle)
        if let traitCollection {
            return metrics.scaledFont(for: baseFont, compatibleWith: traitCollection)
        }

        return metrics.scaledFont(for: baseFont)
    }
    #endif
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

    public static func appleTextMetrics(for textStyle: PGTSAppleTextStyle, dynamicTypeSize: PGTSDynamicTypeSize) -> PGTSAppleTextMetrics {
        switch textStyle {
${swiftAppleTextMetrics}
        }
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

const appleDynamicTypeBrowserData = {
  generatedFrom: [
    'tokens/pgts.tokens.json',
    'tokens/apple-dynamic-type.json',
  ],
  name: tokens.name,
  shortName: tokens.shortName,
  version: tokens.version,
  baseDynamicTypeSize: 'large',
  leanRoles: tokens.leanRoles,
  dynamicTypeSizes,
  textStyles: appleDynamicType.textStyles,
  platforms: appleDynamicType.platforms,
  sources: appleDynamicType.sources,
  roleMappings: appleDynamicType.roleMappings,
  referenceMetrics: {
    iOS: appleDynamicType.iosTextStyleMetrics,
    macOS: appleDynamicType.macOSTextStyleMetrics,
    tvOSLarge: appleDynamicType.tvOSLargeTextStyleMetrics,
  },
  roles: tokens.roles.map((role) => {
    const mapping = roleAppleMapping(role);
    return {
      id: role.id,
      name: role.role,
      family: role.family,
      className: role.className,
      traditionalName: role.traditionalName,
      description: role.description,
      appleTextStyle: mapping.dynamicTextStyle,
      appleTextStyleLabel: textStyleById.get(mapping.dynamicTextStyle).appleLabel,
      swiftUITextStyle: textStyleById.get(mapping.dynamicTextStyle).swiftUITextStyle,
      uiKitTextStyle: textStyleById.get(mapping.dynamicTextStyle).uiKitTextStyle,
      tvOSStyle: mapping.tvOSStyle,
      tvOSStyleLabel: tvOSStyleLabel(mapping.tvOSStyle),
      base: {
        mobilePointSize: role.values.fontSize.mobilePx,
        desktopPointSize: role.values.fontSize.desktopPx,
        printPointSize: role.values.fontSize.printPt,
        mobileLineHeight: role.values.lineHeight.minPx,
        desktopLineHeight: role.values.lineHeight.maxPx,
        tvOSPointSize: roleBasePointSize(role, 'tvOS'),
        tvOSLineHeight: roleBaseLineHeight(role, 'tvOS'),
      },
      platforms: Object.fromEntries(applePlatformIds.map((platformId) => [
        platformId,
        {
          baseMode: appleDynamicType.platforms[platformId].baseMode,
          basePointSize: Number(trim(roleBasePointSize(role, platformId), 3)),
          baseLineHeight: Number(trim(roleBaseLineHeight(role, platformId), 3)),
          sizes: Object.fromEntries(dynamicTypeSizes.map((size) => [
            size.id,
            scaledAppleRole(role, platformId, size.id),
          ])),
        },
      ])),
    };
  }),
};

const appleDynamicTypeDataJs = `// Generated from tokens/pgts.tokens.json and tokens/apple-dynamic-type.json. Do not edit manually.
window.PGTSAppleDynamicTypeData = ${jsonScriptLiteral(JSON.stringify(appleDynamicTypeBrowserData, null, 2))};
`;

await mkdir(path.dirname(cssPath), { recursive: true });
await mkdir(path.dirname(dtcgPath), { recursive: true });
await mkdir(path.dirname(swiftPath), { recursive: true });
await mkdir(path.dirname(kotlinPath), { recursive: true });
await mkdir(path.dirname(appleDynamicTypeDataPath), { recursive: true });
await writeFile(cssPath, css, 'utf8');
await writeFile(dtcgPath, `${JSON.stringify(dtcg, null, 2)}\n`, 'utf8');
await writeFile(swiftPath, swift, 'utf8');
await writeFile(kotlinPath, kotlin, 'utf8');
await writeFile(appleDynamicTypeDataPath, appleDynamicTypeDataJs, 'utf8');

for (const outputPath of [cssPath, dtcgPath, swiftPath, kotlinPath, appleDynamicTypeDataPath]) {
  console.log(`Generated ${path.relative(rootDir, outputPath)}`);
}
