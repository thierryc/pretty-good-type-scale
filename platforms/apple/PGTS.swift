// Generated from tokens/pgts.tokens.json. Do not edit manually.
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

    public var dynamicTypeTextStyle: Font.TextStyle {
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
        case .caption: return .caption
        case .legal: return .caption2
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
    public static let status = "alpha"
    public static let version = "0.1.0-alpha.0"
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
}
