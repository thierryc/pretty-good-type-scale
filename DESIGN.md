---
version: alpha
name: Pretty Good Type Scale
description: A lean alpha typography ladder for classic design systems and AI-ready design systems.
status: alpha
source: tokens/pgts.tokens.json
typography:
  editorial-mega-display:
    fontFamily: var(--pgts-heading-font-family)
    fontSize: 7rem
    fontWeight: 300
    lineHeight: 1.1429
    letterSpacing: 0em
    fontVariation: "\"wght\" 300, \"wdth\" 88, \"opsz\" 64"
  display-large:
    fontFamily: var(--pgts-heading-font-family)
    fontSize: 5rem
    fontWeight: 300
    lineHeight: 1.2
    letterSpacing: 0em
    fontVariation: "\"wght\" 300, \"wdth\" 88, \"opsz\" 64"
  display:
    fontFamily: var(--pgts-heading-font-family)
    fontSize: 4rem
    fontWeight: 300
    lineHeight: 1.125
    letterSpacing: 0em
    fontVariation: "\"wght\" 300, \"wdth\" 88, \"opsz\" 64"
  headline-large:
    fontFamily: var(--pgts-heading-font-family)
    fontSize: 2.333rem
    fontWeight: 300
    lineHeight: 1.1787
    letterSpacing: 0em
    fontVariation: "\"wght\" 300, \"wdth\" 88, \"opsz\" 64"
  headline:
    fontFamily: var(--pgts-heading-font-family)
    fontSize: 2rem
    fontWeight: 300
    lineHeight: 1.125
    letterSpacing: 0em
    fontVariation: "\"wght\" 300, \"wdth\" 88, \"opsz\" 64"
  title-large:
    fontFamily: var(--pgts-heading-font-family)
    fontSize: 1.5rem
    fontWeight: 300
    lineHeight: 1.1667
    letterSpacing: 0em
    fontVariation: "\"wght\" 300, \"wdth\" 88, \"opsz\" 64"
  title:
    fontFamily: var(--pgts-heading-font-family)
    fontSize: 1.333rem
    fontWeight: 300
    lineHeight: 1.3128
    letterSpacing: 0em
    fontVariation: "\"wght\" 300, \"wdth\" 88, \"opsz\" 64"
  body:
    fontFamily: var(--pgts-body-font-family)
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0em
  footnote:
    fontFamily: var(--pgts-body-font-family)
    fontSize: 0.833rem
    fontWeight: 400
    lineHeight: 1.5006
    letterSpacing: 0em
  caption:
    fontFamily: var(--pgts-body-font-family)
    fontSize: 0.667rem
    fontWeight: 400
    lineHeight: 1.4993
    letterSpacing: 0em
  legal:
    fontFamily: var(--pgts-body-font-family)
    fontSize: 0.417rem
    fontWeight: 400
    lineHeight: 1.7986
    letterSpacing: 0em
components:
  h1:
    typography: "{typography.display}"
  h2:
    typography: "{typography.headline-large}"
  h3:
    typography: "{typography.title-large}"
  h4:
    typography: "{typography.title}"
  h5:
    typography: "{typography.body}"
  h6:
    typography: "{typography.footnote}"
  p:
    typography: "{typography.body}"
---

# Pretty Good Type Scale DESIGN.md

## Overview

This file is a Google DESIGN.md-style design directive for Pretty Good Type Scale. The YAML front matter is the compact machine-readable contract. The Markdown body explains the human intent behind the tokens.

The DESIGN.md format embeds design tokens in YAML front matter. It does not define a portable JSON-import field, so this file carries a self-contained screen typography summary. The complete PGTS source of truth remains [tokens/pgts.tokens.json](tokens/pgts.tokens.json), with generated exports in [tokens/pgts.dtcg.json](tokens/pgts.dtcg.json), [css/pgts.css](css/pgts.css), [platforms/apple/PGTS.swift](platforms/apple/PGTS.swift), and [platforms/android/PGTSTypography.kt](platforms/android/PGTSTypography.kt).

PGTS is intentionally "pretty good": useful enough to start a system, small enough to understand, and explicit enough for AI-assisted design work to keep a stable hierarchy. It is an alpha scale, not a final art direction.

The scale is font-size-first. Line height, letter spacing, tracking, optical size, and platform text-scaling behavior are still under active tuning. Treat the values as a strong baseline that must be tested against the selected typeface, language, density, and output medium.

## Typography

Use the lean ladder for most product work:

| Token | Semantic use | Class or alias | Mobile | Desktop | Print | Traditional anchor |
| --- | --- | --- | ---: | ---: | ---: | --- |
| `display` | h1, page title | `.display`, `h1` | 48px | 64px | 32.25pt | Canon |
| `headline-large` | h2, major section | `.headline-large`, `h2` | 32px | 37.328px | 18.75pt | Double English |
| `title-large` | h3, subsection | `.title-large`, `h3` | 21.328px | 24px | 12pt | Great primer |
| `title` | h4, compact title | `.title`, `h4` | 18.672px | 21.328px | 10.5pt | English |
| `body` | readable copy | `.body`, `p`, `h5` | 16px | 16px | 8.16pt | Pica |
| `footnote` | secondary copy | `.footnote`, `h6` | 13.328px | 13.328px | 6.63pt | Long-primer |

The full anchor set is available when the design needs more editorial range or denser metadata:

| Token | Use | Mobile | Desktop | Print | Traditional anchor |
| --- | --- | ---: | ---: | ---: | --- |
| `editorial-mega-display` | exceptional editorial title | 80px | 112px | 57pt | Seven line pica |
| `display-large` | large display title | 58.672px | 80px | 40.5pt | Five line pica |
| `display` | lean h1 | 48px | 64px | 32.25pt | Canon |
| `headline-large` | lean h2 | 32px | 37.328px | 18.75pt | Double English |
| `headline` | secondary headline | 26px | 32px | 15.75pt | Double pica |
| `title-large` | lean h3 | 21.328px | 24px | 12pt | Great primer |
| `title` | lean h4 | 18.672px | 21.328px | 10.5pt | English |
| `body` | lean body | 16px | 16px | 8.16pt | Pica |
| `footnote` | lean h6 | 13.328px | 13.328px | 6.63pt | Long-primer |
| `caption` | dense metadata | 10.672px | 10.672px | 5.61pt | Brevier |
| `legal` | legal and print microcopy | 6.672px | 6.672px | 3.57pt | Diamond |

## Layout

Keep semantic names stable and change values per medium. A design may be screen-first, print-first, or native-first, but the role name should not change when the output changes.

- Screen: use mobile values as the conservative floor and desktop values as the larger breakpoint target.
- Fluid screen: use `fluid` or `fluid-clamped` when a page can respond continuously to viewport width.
- Print: use print point values and inspect the final PDF or physical proof.
- Native: map PGTS roles to platform text systems rather than forcing CSS concepts into Swift or Compose.

For web projects, import `css/pgts.css` and choose default, `.fluid`, or `.fluid-clamped`. For native projects, import the generated Swift or Kotlin file and map the role to the platform's scaling system.

## Components

Use PGTS as a design-system directive:

1. Use the front matter tokens as the importable summary.
2. Choose the smallest useful ladder first: `display`, `headline-large`, `title-large`, `title`, `body`, `footnote`.
3. Add `editorial-mega-display`, `display-large`, `headline`, `caption`, or `legal` only when the product actually needs them.
4. Tune only after reviewing real copy, selected font metrics, platform text scaling, and reading density.
5. Keep the role name stable when adapting values for a specific medium.

Non-typography component tokens are intentionally out of scope. Color, spacing, radius, elevation, and motion should come from the host design system.

## Do's and Don'ts

Do keep the token IDs stable. Do document any font-specific tuning decision. Do preserve the alpha warning in downstream handoffs.

Do not invent intermediate sizes, rename roles, or hand-edit generated files. Do not treat web `rem`, Android `sp`, Apple points, and print points as the same medium. Do not assume line height and tracking are final without testing the target typeface.

## References

- Google DESIGN.md project: https://github.com/google-labs-code/design.md
- Apple Dynamic Type custom-font scaling: https://developer.apple.com/documentation/uikit/scaling-fonts-automatically
- Android Material 3 typography: https://developer.android.com/develop/ui/compose/designsystems/material3
