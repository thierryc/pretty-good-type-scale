# PGTS Token Guide

Use [../tokens/pgts.tokens.json](../tokens/pgts.tokens.json) as the source of truth. This page is a Figma Make-friendly reading view of the same scale.

## Lean Ladder

| Token | Figma style intent | HTML alias | Mobile | Desktop | Print | Traditional anchor |
| --- | --- | --- | ---: | ---: | ---: | --- |
| `display` | Page title | h1 | 48px | 64px | 32.25pt | Canon |
| `headline-large` | Major section | h2 | 32px | 37.328px | 18.75pt | Double English |
| `title-large` | Subsection | h3 | 21.328px | 24px | 12pt | Great primer |
| `title` | Compact title | h4 | 18.672px | 21.328px | 10.5pt | English |
| `body` | Readable text | p or h5 | 16px | 16px | 8.16pt | Pica |
| `footnote` | Secondary text | h6 | 13.328px | 13.328px | 6.63pt | Long-primer |

## Full Anchors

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

## Mode Notes

- Default mode: start with mobile/minimum values and step to desktop values at the desktop breakpoint.
- Fluid mode: allow viewport width to grow the size with `max()`.
- Fluid-clamped mode: use a floor, preferred fluid value, and ceiling with `clamp()`.
- Print mode: use point values and proof the final output.
- Native mode: use [../platforms/apple/PGTS.swift](../platforms/apple/PGTS.swift) or [../platforms/android/PGTSTypography.kt](../platforms/android/PGTSTypography.kt) and let the host app own fonts.

## Vibe-Coding Notes

Use PGTS to give an AI-generated page a real hierarchy before final art direction. Ask the agent to keep role names stable, use real copy while tuning, and explain every deviation from the token file.
