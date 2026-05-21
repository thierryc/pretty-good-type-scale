# Pretty Good Type Scale

Use these guidelines in Figma Make when generating interface screens, prototypes, and code from prompts. PGTS is an alpha typography system: it gives the composition a real hierarchy while leaving final font tuning open.

Canonical source: `tokens/pgts.tokens.json`.

## Intent

Make typography feel editorial, practical, and inspectable. Use semantic scale roles to create hierarchy. Do not use arbitrary one-off sizes to make a screen feel more dramatic.

PGTS is designed for classic design systems and AI-ready design systems. It should help generated work stay coherent across web, print, iOS, macOS, and Android without forcing every platform into web-only units.

## Lean Ladder

Use this set first for most screens:

| Role | Use | Mobile | Desktop | Print | Traditional anchor |
| --- | --- | ---: | ---: | ---: | --- |
| `display` | Main screen or page title | 48px | 64px | 32.25pt | Canon |
| `headline-large` | Major section heading | 32px | 37.328px | 18.75pt | Double English |
| `title-large` | Subsection or card title | 21.328px | 24px | 12pt | Great primer |
| `title` | Compact title or group label | 18.672px | 21.328px | 10.5pt | English |
| `body` | Paragraph and normal reading text | 16px | 16px | 8.16pt | Pica |
| `footnote` | Secondary text and small notes | 13.328px | 13.328px | 6.63pt | Long-primer |

## Full Anchor Set

Use these only when the design needs more range:

| Role | Use | Mobile | Desktop | Print |
| --- | --- | ---: | ---: | ---: |
| `editorial-mega-display` | Exceptional editorial title | 80px | 112px | 57pt |
| `display-large` | Large display title | 58.672px | 80px | 40.5pt |
| `display` | Main title | 48px | 64px | 32.25pt |
| `headline-large` | Major section heading | 32px | 37.328px | 18.75pt |
| `headline` | Secondary headline | 26px | 32px | 15.75pt |
| `title-large` | Subsection or card title | 21.328px | 24px | 12pt |
| `title` | Compact title | 18.672px | 21.328px | 10.5pt |
| `body` | Paragraph text | 16px | 16px | 8.16pt |
| `footnote` | Secondary text | 13.328px | 13.328px | 6.63pt |
| `caption` | Dense metadata and captions | 10.672px | 10.672px | 5.61pt |
| `legal` | Legal and print microcopy | 6.672px | 6.672px | 3.57pt |

## Generation Rules

- Keep role names visible in layer names or implementation notes when useful.
- Prefer the lean ladder unless the prompt needs editorial scale, captions, legal text, or dense metadata.
- Keep the same role name across device variants; change values by context, not by renaming roles.
- Match the chosen font before finalizing line height and tracking.
- Preserve readable measure. Large display roles should not become paragraph text.
- Use native text scaling conventions for iOS, macOS, and Android.

## Do Not

- Do not invent new names such as `hero-xl`, `subtitle-md`, or `body-small` when a PGTS role fits.
- Do not flatten the system into generic small, medium, and large.
- Do not mix print point values with screen pixel values.
- Do not assume line height, tracking, and optical-axis settings are final.
- Do not ignore accessibility text scaling just because the visual draft looks correct.

## Handoff Note

When producing a design, include the role, context, and tuning status in a compact note, for example: `display / desktop / Playfair-style serif / line-height still alpha`.
