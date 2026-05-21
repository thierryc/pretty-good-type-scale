// Generated from tokens/pgts.tokens.json. Do not edit manually.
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
    EDITORIAL_MEGA_DISPLAY("editorial-mega-display"),
    DISPLAY_LARGE("display-large"),
    DISPLAY("display"),
    HEADLINE_LARGE("headline-large"),
    HEADLINE("headline"),
    TITLE_LARGE("title-large"),
    TITLE("title"),
    BODY("body"),
    FOOTNOTE("footnote"),
    CAPTION("caption"),
    LEGAL("legal")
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
    const val status: String = "alpha"
    const val version: String = "0.1.0-alpha.0"
    const val baseSp: Float = 16f

    val leanRoles: List<PGTSRole> = listOf(PGTSRole.DISPLAY, PGTSRole.HEADLINE_LARGE, PGTSRole.TITLE_LARGE, PGTSRole.TITLE, PGTSRole.BODY, PGTSRole.FOOTNOTE)

    val styles: Map<PGTSRole, PGTSTextStyle> = mapOf(
    PGTSRole.EDITORIAL_MEGA_DISPLAY to PGTSTextStyle(
        role = PGTSRole.EDITORIAL_MEGA_DISPLAY,
        name = "Editorial Mega Display",
        tokenId = "editorial-mega-display",
        className = ".editorial-mega-display",
        traditionalName = "Seven line pica",
        family = PGTSFontFamily.Heading,
        mobileSp = 80f,
        desktopSp = 112f,
        printPt = 57f,
        mobileLineHeightSp = 96f,
        desktopLineHeightSp = 128f
    ),
    PGTSRole.DISPLAY_LARGE to PGTSTextStyle(
        role = PGTSRole.DISPLAY_LARGE,
        name = "Display large",
        tokenId = "display-large",
        className = ".display-large",
        traditionalName = "Five line pica",
        family = PGTSFontFamily.Heading,
        mobileSp = 58.672f,
        desktopSp = 80f,
        printPt = 40.5f,
        mobileLineHeightSp = 64f,
        desktopLineHeightSp = 96f
    ),
    PGTSRole.DISPLAY to PGTSTextStyle(
        role = PGTSRole.DISPLAY,
        name = "Display",
        tokenId = "display",
        className = ".display",
        traditionalName = "Canon",
        family = PGTSFontFamily.Heading,
        mobileSp = 48f,
        desktopSp = 64f,
        printPt = 32.25f,
        mobileLineHeightSp = 56f,
        desktopLineHeightSp = 72f
    ),
    PGTSRole.HEADLINE_LARGE to PGTSTextStyle(
        role = PGTSRole.HEADLINE_LARGE,
        name = "Headline large",
        tokenId = "headline-large",
        className = ".headline-large",
        traditionalName = "Double English",
        family = PGTSFontFamily.Heading,
        mobileSp = 32f,
        desktopSp = 37.328f,
        printPt = 18.75f,
        mobileLineHeightSp = 36f,
        desktopLineHeightSp = 44f
    ),
    PGTSRole.HEADLINE to PGTSTextStyle(
        role = PGTSRole.HEADLINE,
        name = "Headline",
        tokenId = "headline",
        className = ".headline",
        traditionalName = "Double pica",
        family = PGTSFontFamily.Heading,
        mobileSp = 26f,
        desktopSp = 32f,
        printPt = 15.75f,
        mobileLineHeightSp = 32f,
        desktopLineHeightSp = 36f
    ),
    PGTSRole.TITLE_LARGE to PGTSTextStyle(
        role = PGTSRole.TITLE_LARGE,
        name = "Title Large",
        tokenId = "title-large",
        className = ".title-large",
        traditionalName = "Great primer",
        family = PGTSFontFamily.Heading,
        mobileSp = 21.328f,
        desktopSp = 24f,
        printPt = 12f,
        mobileLineHeightSp = 28f,
        desktopLineHeightSp = 28f
    ),
    PGTSRole.TITLE to PGTSTextStyle(
        role = PGTSRole.TITLE,
        name = "Title",
        tokenId = "title",
        className = ".title",
        traditionalName = "English",
        family = PGTSFontFamily.Heading,
        mobileSp = 18.672f,
        desktopSp = 21.328f,
        printPt = 10.5f,
        mobileLineHeightSp = 28f,
        desktopLineHeightSp = 28f
    ),
    PGTSRole.BODY to PGTSTextStyle(
        role = PGTSRole.BODY,
        name = "Body",
        tokenId = "body",
        className = ".body",
        traditionalName = "Pica",
        family = PGTSFontFamily.Body,
        mobileSp = 16f,
        desktopSp = 16f,
        printPt = 8.16f,
        mobileLineHeightSp = 20f,
        desktopLineHeightSp = 20f
    ),
    PGTSRole.FOOTNOTE to PGTSTextStyle(
        role = PGTSRole.FOOTNOTE,
        name = "Footnote",
        tokenId = "footnote",
        className = ".footnote",
        traditionalName = "Long-primer",
        family = PGTSFontFamily.Body,
        mobileSp = 13.328f,
        desktopSp = 13.328f,
        printPt = 6.63f,
        mobileLineHeightSp = 20f,
        desktopLineHeightSp = 20f
    ),
    PGTSRole.CAPTION to PGTSTextStyle(
        role = PGTSRole.CAPTION,
        name = "Caption",
        tokenId = "caption",
        className = ".caption",
        traditionalName = "Brevier",
        family = PGTSFontFamily.Body,
        mobileSp = 10.672f,
        desktopSp = 10.672f,
        printPt = 5.61f,
        mobileLineHeightSp = 16f,
        desktopLineHeightSp = 16f
    ),
    PGTSRole.LEGAL to PGTSTextStyle(
        role = PGTSRole.LEGAL,
        name = "Legal (Print)",
        tokenId = "legal",
        className = ".legal",
        traditionalName = "Diamond",
        family = PGTSFontFamily.Body,
        mobileSp = 6.672f,
        desktopSp = 6.672f,
        printPt = 3.57f,
        mobileLineHeightSp = 12f,
        desktopLineHeightSp = 12f
    )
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
