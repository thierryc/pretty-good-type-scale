// Generated from tokens/pgts.tokens.json. Do not edit manually.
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
    case iOS = "iOS"
    case iPadOS = "iPadOS"
    case macOS = "macOS"
    case tvOS = "tvOS"

    public var supportsUserDynamicType: Bool {
        switch self {
        case .iOS: return true
        case .iPadOS: return true
        case .macOS: return false
        case .tvOS: return true
        }
    }

    public var sourceStatus: String {
        switch self {
        case .iOS: return "exact"
        case .iPadOS: return "exact"
        case .macOS: return "static"
        case .tvOS: return "projected"
        }
    }

    public var sourceNote: String {
        switch self {
        case .iOS: return "Uses Apple HIG iOS/iPadOS Dynamic Type size tables."
        case .iPadOS: return "Uses the same Apple HIG Dynamic Type size tables as iOS."
        case .macOS: return "SwiftUI dynamicTypeSize cannot be changed by users on macOS and does not affect text size."
        case .tvOS: return "tvOS 27 Large Text follows Dynamic Type, but this table is projected from iOS ratios until exact tvOS 27 SDK probe data is added."
        }
    }
}

public enum PGTSDynamicTypeSize: String, CaseIterable, Identifiable, Sendable {
    case xSmall = "xSmall"
    case small = "small"
    case medium = "medium"
    case large = "large"
    case xLarge = "xLarge"
    case xxLarge = "xxLarge"
    case xxxLarge = "xxxLarge"
    case accessibility1 = "accessibility1"
    case accessibility2 = "accessibility2"
    case accessibility3 = "accessibility3"
    case accessibility4 = "accessibility4"
    case accessibility5 = "accessibility5"

    public var id: String { rawValue }

    public var appleLabel: String {
        switch self {
        case .xSmall: return "xSmall"
        case .small: return "Small"
        case .medium: return "Medium"
        case .large: return "Large (default)"
        case .xLarge: return "xLarge"
        case .xxLarge: return "xxLarge"
        case .xxxLarge: return "xxxLarge"
        case .accessibility1: return "AX1"
        case .accessibility2: return "AX2"
        case .accessibility3: return "AX3"
        case .accessibility4: return "AX4"
        case .accessibility5: return "AX5"
        }
    }

    public var isAccessibilitySize: Bool {
        switch self {
        case .xSmall: return false
        case .small: return false
        case .medium: return false
        case .large: return false
        case .xLarge: return false
        case .xxLarge: return false
        case .xxxLarge: return false
        case .accessibility1: return true
        case .accessibility2: return true
        case .accessibility3: return true
        case .accessibility4: return true
        case .accessibility5: return true
        }
    }

    @available(iOS 15.0, macOS 12.0, tvOS 15.0, watchOS 8.0, *)
    public var swiftUIDynamicTypeSize: DynamicTypeSize {
        switch self {
        case .xSmall: return .xSmall
        case .small: return .small
        case .medium: return .medium
        case .large: return .large
        case .xLarge: return .xLarge
        case .xxLarge: return .xxLarge
        case .xxxLarge: return .xxxLarge
        case .accessibility1: return .accessibility1
        case .accessibility2: return .accessibility2
        case .accessibility3: return .accessibility3
        case .accessibility4: return .accessibility4
        case .accessibility5: return .accessibility5
        }
    }

    @available(iOS 15.0, macOS 12.0, tvOS 15.0, watchOS 8.0, *)
    public init?(_ dynamicTypeSize: DynamicTypeSize) {
        switch dynamicTypeSize {
        case .xSmall: self = .xSmall
        case .small: self = .small
        case .medium: self = .medium
        case .large: self = .large
        case .xLarge: self = .xLarge
        case .xxLarge: self = .xxLarge
        case .xxxLarge: self = .xxxLarge
        case .accessibility1: self = .accessibility1
        case .accessibility2: self = .accessibility2
        case .accessibility3: self = .accessibility3
        case .accessibility4: self = .accessibility4
        case .accessibility5: self = .accessibility5
        @unknown default: return nil
        }
    }

    #if canImport(UIKit)
    public var uiContentSizeCategory: UIContentSizeCategory {
        switch self {
        case .xSmall: return .extraSmall
        case .small: return .small
        case .medium: return .medium
        case .large: return .large
        case .xLarge: return .extraLarge
        case .xxLarge: return .extraExtraLarge
        case .xxxLarge: return .extraExtraExtraLarge
        case .accessibility1: return .accessibilityMedium
        case .accessibility2: return .accessibilityLarge
        case .accessibility3: return .accessibilityExtraLarge
        case .accessibility4: return .accessibilityExtraExtraLarge
        case .accessibility5: return .accessibilityExtraExtraExtraLarge
        }
    }

    public init?(_ contentSizeCategory: UIContentSizeCategory) {
        switch contentSizeCategory {
        case .extraSmall: self = .xSmall
        case .small: self = .small
        case .medium: self = .medium
        case .large: self = .large
        case .extraLarge: self = .xLarge
        case .extraExtraLarge: self = .xxLarge
        case .extraExtraExtraLarge: self = .xxxLarge
        case .accessibilityMedium: self = .accessibility1
        case .accessibilityLarge: self = .accessibility2
        case .accessibilityExtraLarge: self = .accessibility3
        case .accessibilityExtraExtraLarge: self = .accessibility4
        case .accessibilityExtraExtraExtraLarge: self = .accessibility5
        default: return nil
        }
    }
    #endif
}

public enum PGTSAppleTextStyle: String, CaseIterable, Sendable {
    case largeTitle = "largeTitle"
    case title = "title"
    case title2 = "title2"
    case title3 = "title3"
    case headline = "headline"
    case body = "body"
    case footnote = "footnote"
    case caption1 = "caption1"
    case caption2 = "caption2"

    public var appleLabel: String {
        switch self {
        case .largeTitle: return "Large Title"
        case .title: return "Title 1"
        case .title2: return "Title 2"
        case .title3: return "Title 3"
        case .headline: return "Headline"
        case .body: return "Body"
        case .footnote: return "Footnote"
        case .caption1: return "Caption 1"
        case .caption2: return "Caption 2"
        }
    }

    public var swiftUITextStyleName: String {
        switch self {
        case .largeTitle: return "largeTitle"
        case .title: return "title"
        case .title2: return "title2"
        case .title3: return "title3"
        case .headline: return "headline"
        case .body: return "body"
        case .footnote: return "footnote"
        case .caption1: return "caption"
        case .caption2: return "caption2"
        }
    }

    public var swiftUITextStyle: Font.TextStyle {
        switch self {
        case .largeTitle: return .largeTitle
        case .title: return .title
        case .title2: return .title2
        case .title3: return .title3
        case .headline: return .headline
        case .body: return .body
        case .footnote: return .footnote
        case .caption1: return .caption
        case .caption2: return .caption2
        }
    }

    #if canImport(UIKit)
    public var uiKitTextStyleName: String {
        switch self {
        case .largeTitle: return "largeTitle"
        case .title: return "title1"
        case .title2: return "title2"
        case .title3: return "title3"
        case .headline: return "headline"
        case .body: return "body"
        case .footnote: return "footnote"
        case .caption1: return "caption1"
        case .caption2: return "caption2"
        }
    }

    public var uiKitTextStyle: UIFont.TextStyle {
        switch self {
        case .largeTitle: return .largeTitle
        case .title: return .title1
        case .title2: return .title2
        case .title3: return .title3
        case .headline: return .headline
        case .body: return .body
        case .footnote: return .footnote
        case .caption1: return .caption1
        case .caption2: return .caption2
        }
    }
    #endif
}

public enum PGTSTvOSTextStyle: String, CaseIterable, Sendable {
    case title1 = "title1"
    case title2 = "title2"
    case title3 = "title3"
    case headline = "headline"
    case subtitle1 = "subtitle1"
    case callout = "callout"
    case body = "body"
    case caption1 = "caption1"
    case caption2 = "caption2"

    public var appleLabel: String {
        switch self {
        case .title1: return "Title 1"
        case .title2: return "Title 2"
        case .title3: return "Title 3"
        case .headline: return "Headline"
        case .subtitle1: return "Subtitle 1"
        case .callout: return "Callout"
        case .body: return "Body"
        case .caption1: return "Caption 1"
        case .caption2: return "Caption 2"
        }
    }

    public var largePointSize: CGFloat {
        switch self {
        case .title1: return 76.0
        case .title2: return 57.0
        case .title3: return 48.0
        case .headline: return 38.0
        case .subtitle1: return 38.0
        case .callout: return 31.0
        case .body: return 29.0
        case .caption1: return 25.0
        case .caption2: return 23.0
        }
    }

    public var largeLineHeight: CGFloat {
        switch self {
        case .title1: return 96.0
        case .title2: return 66.0
        case .title3: return 56.0
        case .headline: return 46.0
        case .subtitle1: return 46.0
        case .callout: return 38.0
        case .body: return 36.0
        case .caption1: return 32.0
        case .caption2: return 30.0
        }
    }
}

public struct PGTSAppleTextMetrics: Equatable, Sendable {
    public let pointSize: CGFloat
    public let lineHeight: CGFloat
}

public enum PGTSRole: String, CaseIterable, Identifiable, Sendable {
    case editorialMegaDisplay = "editorial-mega-display"
    case displayLarge = "display-large"
    case display = "display"
    case headlineLarge = "headline-large"
    case headline = "headline"
    case titleLarge = "title-large"
    case title = "title"
    case body = "body"
    case footnote = "footnote"
    case caption = "caption"
    case legal = "legal"

    public var id: String { rawValue }

    public var appleTextStyle: PGTSAppleTextStyle {
        switch self {
        case .editorialMegaDisplay: return .largeTitle
        case .displayLarge: return .largeTitle
        case .display: return .largeTitle
        case .headlineLarge: return .title
        case .headline: return .title2
        case .titleLarge: return .title3
        case .title: return .headline
        case .body: return .body
        case .footnote: return .footnote
        case .caption: return .caption1
        case .legal: return .caption2
        }
    }

    public var dynamicTypeTextStyle: Font.TextStyle {
        appleTextStyle.swiftUITextStyle
    }

    public var tvOSStyle: PGTSTvOSTextStyle {
        switch self {
        case .editorialMegaDisplay: return .title1
        case .displayLarge: return .title1
        case .display: return .title1
        case .headlineLarge: return .title2
        case .headline: return .title3
        case .titleLarge: return .headline
        case .title: return .subtitle1
        case .body: return .body
        case .footnote: return .callout
        case .caption: return .caption1
        case .legal: return .caption2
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
    public static let status = "alpha"
    public static let version = "0.1.0-alpha.1"
    public static let basePointSize: CGFloat = 16
    public static let leanRoles: [PGTSRole] = [.display, .headlineLarge, .titleLarge, .title, .body, .footnote]

    public static let styles: [PGTSRole: PGTSTextStyle] = [
    .editorialMegaDisplay: PGTSTextStyle(
        role: .editorialMegaDisplay,
        name: "Editorial Mega Display",
        tokenId: "editorial-mega-display",
        className: ".editorial-mega-display",
        traditionalName: "Seven line pica",
        family: .heading,
        mobilePointSize: 80,
        desktopPointSize: 112,
        printPointSize: 57,
        mobileLineHeight: 96,
        desktopLineHeight: 128
    ),
    .displayLarge: PGTSTextStyle(
        role: .displayLarge,
        name: "Display large",
        tokenId: "display-large",
        className: ".display-large",
        traditionalName: "Five line pica",
        family: .heading,
        mobilePointSize: 58.672,
        desktopPointSize: 80,
        printPointSize: 40.5,
        mobileLineHeight: 64,
        desktopLineHeight: 96
    ),
    .display: PGTSTextStyle(
        role: .display,
        name: "Display",
        tokenId: "display",
        className: ".display",
        traditionalName: "Canon",
        family: .heading,
        mobilePointSize: 48,
        desktopPointSize: 64,
        printPointSize: 32.25,
        mobileLineHeight: 56,
        desktopLineHeight: 72
    ),
    .headlineLarge: PGTSTextStyle(
        role: .headlineLarge,
        name: "Headline large",
        tokenId: "headline-large",
        className: ".headline-large",
        traditionalName: "Double English",
        family: .heading,
        mobilePointSize: 32,
        desktopPointSize: 37.328,
        printPointSize: 18.75,
        mobileLineHeight: 36,
        desktopLineHeight: 44
    ),
    .headline: PGTSTextStyle(
        role: .headline,
        name: "Headline",
        tokenId: "headline",
        className: ".headline",
        traditionalName: "Double pica",
        family: .heading,
        mobilePointSize: 26,
        desktopPointSize: 32,
        printPointSize: 15.75,
        mobileLineHeight: 32,
        desktopLineHeight: 36
    ),
    .titleLarge: PGTSTextStyle(
        role: .titleLarge,
        name: "Title Large",
        tokenId: "title-large",
        className: ".title-large",
        traditionalName: "Great primer",
        family: .heading,
        mobilePointSize: 21.328,
        desktopPointSize: 24,
        printPointSize: 12,
        mobileLineHeight: 28,
        desktopLineHeight: 28
    ),
    .title: PGTSTextStyle(
        role: .title,
        name: "Title",
        tokenId: "title",
        className: ".title",
        traditionalName: "English",
        family: .heading,
        mobilePointSize: 18.672,
        desktopPointSize: 21.328,
        printPointSize: 10.5,
        mobileLineHeight: 28,
        desktopLineHeight: 28
    ),
    .body: PGTSTextStyle(
        role: .body,
        name: "Body",
        tokenId: "body",
        className: ".body",
        traditionalName: "Pica",
        family: .body,
        mobilePointSize: 16,
        desktopPointSize: 16,
        printPointSize: 8.16,
        mobileLineHeight: 20,
        desktopLineHeight: 20
    ),
    .footnote: PGTSTextStyle(
        role: .footnote,
        name: "Footnote",
        tokenId: "footnote",
        className: ".footnote",
        traditionalName: "Long-primer",
        family: .body,
        mobilePointSize: 13.328,
        desktopPointSize: 13.328,
        printPointSize: 6.63,
        mobileLineHeight: 20,
        desktopLineHeight: 20
    ),
    .caption: PGTSTextStyle(
        role: .caption,
        name: "Caption",
        tokenId: "caption",
        className: ".caption",
        traditionalName: "Brevier",
        family: .body,
        mobilePointSize: 10.672,
        desktopPointSize: 10.672,
        printPointSize: 5.61,
        mobileLineHeight: 16,
        desktopLineHeight: 16
    ),
    .legal: PGTSTextStyle(
        role: .legal,
        name: "Legal (Print)",
        tokenId: "legal",
        className: ".legal",
        traditionalName: "Diamond",
        family: .body,
        mobilePointSize: 6.672,
        desktopPointSize: 6.672,
        printPointSize: 3.57,
        mobileLineHeight: 12,
        desktopLineHeight: 12
    )
    ]

    public static func style(_ role: PGTSRole) -> PGTSTextStyle {
        guard let style = styles[role] else {
            preconditionFailure("Missing PGTS style for \(role.rawValue)")
        }
        return style
    }

    public static func appleTextMetrics(for textStyle: PGTSAppleTextStyle, dynamicTypeSize: PGTSDynamicTypeSize) -> PGTSAppleTextMetrics {
        switch textStyle {
        case .largeTitle:
            switch dynamicTypeSize {
            case .xSmall: return PGTSAppleTextMetrics(pointSize: 31.0, lineHeight: 38.0)
            case .small: return PGTSAppleTextMetrics(pointSize: 32.0, lineHeight: 39.0)
            case .medium: return PGTSAppleTextMetrics(pointSize: 33.0, lineHeight: 40.0)
            case .large: return PGTSAppleTextMetrics(pointSize: 34.0, lineHeight: 41.0)
            case .xLarge: return PGTSAppleTextMetrics(pointSize: 36.0, lineHeight: 43.0)
            case .xxLarge: return PGTSAppleTextMetrics(pointSize: 38.0, lineHeight: 46.0)
            case .xxxLarge: return PGTSAppleTextMetrics(pointSize: 40.0, lineHeight: 48.0)
            case .accessibility1: return PGTSAppleTextMetrics(pointSize: 44.0, lineHeight: 52.0)
            case .accessibility2: return PGTSAppleTextMetrics(pointSize: 48.0, lineHeight: 57.0)
            case .accessibility3: return PGTSAppleTextMetrics(pointSize: 52.0, lineHeight: 61.0)
            case .accessibility4: return PGTSAppleTextMetrics(pointSize: 56.0, lineHeight: 66.0)
            case .accessibility5: return PGTSAppleTextMetrics(pointSize: 60.0, lineHeight: 70.0)
            }
        case .title:
            switch dynamicTypeSize {
            case .xSmall: return PGTSAppleTextMetrics(pointSize: 25.0, lineHeight: 31.0)
            case .small: return PGTSAppleTextMetrics(pointSize: 26.0, lineHeight: 32.0)
            case .medium: return PGTSAppleTextMetrics(pointSize: 27.0, lineHeight: 33.0)
            case .large: return PGTSAppleTextMetrics(pointSize: 28.0, lineHeight: 34.0)
            case .xLarge: return PGTSAppleTextMetrics(pointSize: 30.0, lineHeight: 37.0)
            case .xxLarge: return PGTSAppleTextMetrics(pointSize: 32.0, lineHeight: 39.0)
            case .xxxLarge: return PGTSAppleTextMetrics(pointSize: 34.0, lineHeight: 41.0)
            case .accessibility1: return PGTSAppleTextMetrics(pointSize: 38.0, lineHeight: 46.0)
            case .accessibility2: return PGTSAppleTextMetrics(pointSize: 43.0, lineHeight: 51.0)
            case .accessibility3: return PGTSAppleTextMetrics(pointSize: 48.0, lineHeight: 57.0)
            case .accessibility4: return PGTSAppleTextMetrics(pointSize: 53.0, lineHeight: 62.0)
            case .accessibility5: return PGTSAppleTextMetrics(pointSize: 58.0, lineHeight: 68.0)
            }
        case .title2:
            switch dynamicTypeSize {
            case .xSmall: return PGTSAppleTextMetrics(pointSize: 19.0, lineHeight: 24.0)
            case .small: return PGTSAppleTextMetrics(pointSize: 20.0, lineHeight: 25.0)
            case .medium: return PGTSAppleTextMetrics(pointSize: 21.0, lineHeight: 26.0)
            case .large: return PGTSAppleTextMetrics(pointSize: 22.0, lineHeight: 28.0)
            case .xLarge: return PGTSAppleTextMetrics(pointSize: 24.0, lineHeight: 30.0)
            case .xxLarge: return PGTSAppleTextMetrics(pointSize: 26.0, lineHeight: 32.0)
            case .xxxLarge: return PGTSAppleTextMetrics(pointSize: 28.0, lineHeight: 34.0)
            case .accessibility1: return PGTSAppleTextMetrics(pointSize: 34.0, lineHeight: 41.0)
            case .accessibility2: return PGTSAppleTextMetrics(pointSize: 39.0, lineHeight: 47.0)
            case .accessibility3: return PGTSAppleTextMetrics(pointSize: 44.0, lineHeight: 52.0)
            case .accessibility4: return PGTSAppleTextMetrics(pointSize: 50.0, lineHeight: 59.0)
            case .accessibility5: return PGTSAppleTextMetrics(pointSize: 56.0, lineHeight: 66.0)
            }
        case .title3:
            switch dynamicTypeSize {
            case .xSmall: return PGTSAppleTextMetrics(pointSize: 17.0, lineHeight: 22.0)
            case .small: return PGTSAppleTextMetrics(pointSize: 18.0, lineHeight: 23.0)
            case .medium: return PGTSAppleTextMetrics(pointSize: 19.0, lineHeight: 24.0)
            case .large: return PGTSAppleTextMetrics(pointSize: 20.0, lineHeight: 25.0)
            case .xLarge: return PGTSAppleTextMetrics(pointSize: 22.0, lineHeight: 28.0)
            case .xxLarge: return PGTSAppleTextMetrics(pointSize: 24.0, lineHeight: 30.0)
            case .xxxLarge: return PGTSAppleTextMetrics(pointSize: 26.0, lineHeight: 32.0)
            case .accessibility1: return PGTSAppleTextMetrics(pointSize: 31.0, lineHeight: 38.0)
            case .accessibility2: return PGTSAppleTextMetrics(pointSize: 37.0, lineHeight: 44.0)
            case .accessibility3: return PGTSAppleTextMetrics(pointSize: 43.0, lineHeight: 51.0)
            case .accessibility4: return PGTSAppleTextMetrics(pointSize: 49.0, lineHeight: 58.0)
            case .accessibility5: return PGTSAppleTextMetrics(pointSize: 55.0, lineHeight: 65.0)
            }
        case .headline:
            switch dynamicTypeSize {
            case .xSmall: return PGTSAppleTextMetrics(pointSize: 14.0, lineHeight: 19.0)
            case .small: return PGTSAppleTextMetrics(pointSize: 15.0, lineHeight: 20.0)
            case .medium: return PGTSAppleTextMetrics(pointSize: 16.0, lineHeight: 21.0)
            case .large: return PGTSAppleTextMetrics(pointSize: 17.0, lineHeight: 22.0)
            case .xLarge: return PGTSAppleTextMetrics(pointSize: 19.0, lineHeight: 24.0)
            case .xxLarge: return PGTSAppleTextMetrics(pointSize: 21.0, lineHeight: 26.0)
            case .xxxLarge: return PGTSAppleTextMetrics(pointSize: 23.0, lineHeight: 29.0)
            case .accessibility1: return PGTSAppleTextMetrics(pointSize: 28.0, lineHeight: 34.0)
            case .accessibility2: return PGTSAppleTextMetrics(pointSize: 33.0, lineHeight: 40.0)
            case .accessibility3: return PGTSAppleTextMetrics(pointSize: 40.0, lineHeight: 48.0)
            case .accessibility4: return PGTSAppleTextMetrics(pointSize: 47.0, lineHeight: 56.0)
            case .accessibility5: return PGTSAppleTextMetrics(pointSize: 53.0, lineHeight: 62.0)
            }
        case .body:
            switch dynamicTypeSize {
            case .xSmall: return PGTSAppleTextMetrics(pointSize: 14.0, lineHeight: 19.0)
            case .small: return PGTSAppleTextMetrics(pointSize: 15.0, lineHeight: 20.0)
            case .medium: return PGTSAppleTextMetrics(pointSize: 16.0, lineHeight: 21.0)
            case .large: return PGTSAppleTextMetrics(pointSize: 17.0, lineHeight: 22.0)
            case .xLarge: return PGTSAppleTextMetrics(pointSize: 19.0, lineHeight: 24.0)
            case .xxLarge: return PGTSAppleTextMetrics(pointSize: 21.0, lineHeight: 26.0)
            case .xxxLarge: return PGTSAppleTextMetrics(pointSize: 23.0, lineHeight: 29.0)
            case .accessibility1: return PGTSAppleTextMetrics(pointSize: 28.0, lineHeight: 34.0)
            case .accessibility2: return PGTSAppleTextMetrics(pointSize: 33.0, lineHeight: 40.0)
            case .accessibility3: return PGTSAppleTextMetrics(pointSize: 40.0, lineHeight: 48.0)
            case .accessibility4: return PGTSAppleTextMetrics(pointSize: 47.0, lineHeight: 56.0)
            case .accessibility5: return PGTSAppleTextMetrics(pointSize: 53.0, lineHeight: 62.0)
            }
        case .footnote:
            switch dynamicTypeSize {
            case .xSmall: return PGTSAppleTextMetrics(pointSize: 12.0, lineHeight: 16.0)
            case .small: return PGTSAppleTextMetrics(pointSize: 12.0, lineHeight: 16.0)
            case .medium: return PGTSAppleTextMetrics(pointSize: 12.0, lineHeight: 16.0)
            case .large: return PGTSAppleTextMetrics(pointSize: 13.0, lineHeight: 18.0)
            case .xLarge: return PGTSAppleTextMetrics(pointSize: 15.0, lineHeight: 20.0)
            case .xxLarge: return PGTSAppleTextMetrics(pointSize: 17.0, lineHeight: 22.0)
            case .xxxLarge: return PGTSAppleTextMetrics(pointSize: 19.0, lineHeight: 24.0)
            case .accessibility1: return PGTSAppleTextMetrics(pointSize: 23.0, lineHeight: 29.0)
            case .accessibility2: return PGTSAppleTextMetrics(pointSize: 27.0, lineHeight: 33.0)
            case .accessibility3: return PGTSAppleTextMetrics(pointSize: 33.0, lineHeight: 40.0)
            case .accessibility4: return PGTSAppleTextMetrics(pointSize: 38.0, lineHeight: 46.0)
            case .accessibility5: return PGTSAppleTextMetrics(pointSize: 44.0, lineHeight: 52.0)
            }
        case .caption1:
            switch dynamicTypeSize {
            case .xSmall: return PGTSAppleTextMetrics(pointSize: 11.0, lineHeight: 13.0)
            case .small: return PGTSAppleTextMetrics(pointSize: 11.0, lineHeight: 13.0)
            case .medium: return PGTSAppleTextMetrics(pointSize: 11.0, lineHeight: 13.0)
            case .large: return PGTSAppleTextMetrics(pointSize: 12.0, lineHeight: 16.0)
            case .xLarge: return PGTSAppleTextMetrics(pointSize: 14.0, lineHeight: 19.0)
            case .xxLarge: return PGTSAppleTextMetrics(pointSize: 16.0, lineHeight: 21.0)
            case .xxxLarge: return PGTSAppleTextMetrics(pointSize: 18.0, lineHeight: 23.0)
            case .accessibility1: return PGTSAppleTextMetrics(pointSize: 22.0, lineHeight: 28.0)
            case .accessibility2: return PGTSAppleTextMetrics(pointSize: 26.0, lineHeight: 32.0)
            case .accessibility3: return PGTSAppleTextMetrics(pointSize: 32.0, lineHeight: 39.0)
            case .accessibility4: return PGTSAppleTextMetrics(pointSize: 37.0, lineHeight: 44.0)
            case .accessibility5: return PGTSAppleTextMetrics(pointSize: 43.0, lineHeight: 51.0)
            }
        case .caption2:
            switch dynamicTypeSize {
            case .xSmall: return PGTSAppleTextMetrics(pointSize: 11.0, lineHeight: 13.0)
            case .small: return PGTSAppleTextMetrics(pointSize: 11.0, lineHeight: 13.0)
            case .medium: return PGTSAppleTextMetrics(pointSize: 11.0, lineHeight: 13.0)
            case .large: return PGTSAppleTextMetrics(pointSize: 11.0, lineHeight: 13.0)
            case .xLarge: return PGTSAppleTextMetrics(pointSize: 13.0, lineHeight: 18.0)
            case .xxLarge: return PGTSAppleTextMetrics(pointSize: 15.0, lineHeight: 20.0)
            case .xxxLarge: return PGTSAppleTextMetrics(pointSize: 17.0, lineHeight: 22.0)
            case .accessibility1: return PGTSAppleTextMetrics(pointSize: 20.0, lineHeight: 25.0)
            case .accessibility2: return PGTSAppleTextMetrics(pointSize: 24.0, lineHeight: 30.0)
            case .accessibility3: return PGTSAppleTextMetrics(pointSize: 29.0, lineHeight: 35.0)
            case .accessibility4: return PGTSAppleTextMetrics(pointSize: 34.0, lineHeight: 41.0)
            case .accessibility5: return PGTSAppleTextMetrics(pointSize: 40.0, lineHeight: 48.0)
            }
        }
    }
}
