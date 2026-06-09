# Pretty Good Type Scale

Pretty Good Type Scale (PGTS) is a public alpha experiment for building advanced typographic rules that can be used by both classic design systems and AI-driven design-system agents.

The project is intentionally early. The font-size anchors are the current working baseline; line height, letter spacing, tracking, optical-size behavior, and platform mappings are still being tested across typefaces, languages, densities, and output media.

PGTS is not a universal law. It is a compact, inspectable starting point for giving coding agents and design agents a shared typographic hierarchy.

## AI Documentation Files

Start here if you are using PGTS with an AI tool.

| File | Use it for | Consumer |
| --- | --- | --- |
| `SKILL.md` | General PGTS implementation workflow, token updates, generated outputs, validation | Coding agents |
| `skills/web/SKILL.md` | Web projects using `css/pgts.css`, HTML aliases, print CSS, responsive modes | Codex, Claude Code, Cursor, Copilot, Windsurf |
| `skills/apple/SKILL.md` | iOS, iPadOS, macOS, Swift, SwiftUI, Dynamic Type | Apple coding agents |
| `skills/android/SKILL.md` | Android, Jetpack Compose, Material 3 `Typography`, `sp` text sizing | Android coding agents |
| `DESIGN.md` | YAML front matter plus Markdown rationale for Google Stitch / DESIGN.md workflows | Google Stitch |
| `guidelines/Guidelines.md` | Concise design-system rules for Figma Make | Figma Make |
| `guidelines/tokens.md` | PGTS role tables and exact values for Figma Make guidance | Figma Make |
| `tokens/pgts.tokens.json` | Canonical source of truth for every role, value, alias, and platform export | Any token pipeline |
| `tokens/apple-dynamic-type.json` | Apple Dynamic Type names, role mappings, scale tables, and source status | Apple token pipeline |
| `tokens/pgts.dtcg.json` | DTCG-style export for tools that expect `$type` and `$value` records | Token tooling |
| `css/pgts.css` | Generated CSS for default, `.fluid`, and `.fluid-clamped` web modes | Web projects |
| `examples/apple-dynamic-type.html` | Static Apple Dynamic Type visualization tool | Designers and engineers |

Each AI-facing file is purpose-specific. Do not chain `SKILL.md`, `DESIGN.md`, and `Guidelines.md` together as if they were one instruction set; choose the file that matches the tool.

## Use With AI Tools

### Codex

Use `SKILL.md` when the agent needs to understand or maintain the whole PGTS package. Use a platform skill when the task is narrower:

- Web: `skills/web/SKILL.md`
- Apple: `skills/apple/SKILL.md`
- Android: `skills/android/SKILL.md`

For exact values, attach or reference `tokens/pgts.tokens.json`. For web implementation, the web skill can point directly at `css/pgts.css`.

To install PGTS as a local Codex skill, copy the relevant `SKILL.md` folder into your Codex skills directory and keep the token JSON nearby. Use the root skill for package maintenance and the platform skills for implementation inside product repos.

### Claude Code

Add the root or platform-specific PGTS skill as a Claude Code skill. Use the root `SKILL.md` for token work and generated-output maintenance. Use the web, Apple, or Android skill when the implementation target is already known.

When asking Claude to implement PGTS in an app, include `tokens/pgts.tokens.json` for canonical values and the generated platform file for the target stack.

### Cursor

Create a project rule in `.cursor/rules` that points the agent to the relevant PGTS file:

- Web project: summarize `skills/web/SKILL.md` and reference `css/pgts.css`.
- Native project: summarize the Apple or Android skill and reference the generated platform export.
- Token maintenance: summarize the root `SKILL.md` and reference `tokens/pgts.tokens.json`.

Keep the rule short and imperative: preserve role names, do not invent intermediate sizes, and regenerate outputs from canonical JSON.

### VS Code And GitHub Copilot

Use `.github/copilot-instructions.md` in the consuming repository. Include the PGTS role policy, the target platform file, and the canonical token source. For web work, tell Copilot to use semantic classes from `css/pgts.css` and choose default, `.fluid`, or `.fluid-clamped` deliberately.

### Windsurf

Add the relevant PGTS guidance as a project-level Windsurf rule or memory. Keep the instruction focused on the active platform and include the canonical token path. For typography changes, require evidence from real copy, selected font metrics, platform scaling, or print proof.

### Google Stitch / DESIGN.md

Use `DESIGN.md` with Google Stitch or other DESIGN.md consumers. The front matter contains a compact machine-readable typography summary; the Markdown body explains rationale, scope, and usage rules.

The full source of truth remains `tokens/pgts.tokens.json`. DESIGN.md carries a self-contained summary because the DESIGN.md format is built around YAML front matter plus Markdown prose, not a portable JSON import field.

### Figma Make

Add `guidelines/Guidelines.md` to the Figma Make project guidelines. It is the top-level Figma Make routing file and is intentionally concise. Use `guidelines/tokens.md` when exact role values, lean/full distinctions, responsive modes, or platform notes are needed in the same Make project.

## Quick Start For Web

Copy or import the generated CSS:

```html
<link rel="stylesheet" href="css/pgts.css">
```

Use semantic classes:

```html
<article class="pgts fluid-clamped">
  <h1>Pretty Good Type Scale</h1>
  <h2>Semantic names, responsive values</h2>
  <p>Write stable role names while each mode controls how measurements respond.</p>
</article>
```

Or use explicit class names:

```html
<h1 class="display">Pretty Good Type Scale</h1>
<p class="body">A useful default, tuned to the chosen typeface.</p>
```

## CSS Modes

PGTS exports three CSS modes:

- Default: uses minimum values, then switches to max values at the desktop breakpoint.
- `.fluid`: uses `max(min, fluid)` so type can grow with the viewport.
- `.fluid-clamped`: uses `clamp(min, fluid, ceiling)` for a floor, preferred fluid value, and ceiling.

The CSS exposes font hooks and does not bundle fonts:

```css
:root {
  --pgts-heading-font-family: "Your Display Font", Georgia, serif;
  --pgts-body-font-family: "Your Text Font", system-ui, sans-serif;
  --pgts-heading-wght-axis: 300;
  --pgts-heading-wdth-axis: 88;
  --pgts-heading-opsz-axis: 64;
}
```

## Lean Roles

The lean semantic ladder is:

| HTML | Role | Class |
| --- | --- | --- |
| `h1` | Display | `.display` |
| `h2` | Headline large | `.headline-large` |
| `h3` | Title large | `.title-large` |
| `h4` | Title | `.title` |
| `p` / `h5` | Body | `.body` |
| `h6` | Footnote | `.footnote` |

The full anchor set also includes `editorial-mega-display`, `display-large`, `headline`, `caption`, and `legal`.

## Token Source

`tokens/pgts.tokens.json` is the source of truth. Generated files should be rebuilt from it:

```sh
npm run build
npm run validate
```

Do not hand-edit `css/pgts.css`, `tokens/pgts.dtcg.json`, `platforms/apple/PGTS.swift`, or `platforms/android/PGTSTypography.kt`. Update `tokens/pgts.tokens.json`, then rebuild.

## Native Exports

Native starter files are generated from the same JSON:

- `platforms/apple/PGTS.swift` for iOS, iPadOS, macOS, Swift, SwiftUI, and Dynamic Type integration.
- `platforms/android/PGTSTypography.kt` for Android Compose and Material 3 `Typography`.

These files do not bundle fonts. They expose PGTS roles and values so teams can map them to their own typefaces and platform text-scaling behavior.

The Apple export also reads `tokens/apple-dynamic-type.json`. PGTS `.large` remains the desired baseline, while Apple Dynamic Type sizes scale from the mapped Apple text style. Use SwiftUI `Font.custom(_:size:relativeTo:)` or UIKit `UIFontMetrics(forTextStyle:).scaledFont(for:)` for production text scaling.

To inspect the generated Apple scale in a browser, open `examples/apple-dynamic-type.html`.

## Why The Name

Pretty Good Type Scale is named in the spirit of Pretty Good Privacy: modest, practical, and useful enough to put serious ideas into everyday hands. PGTS is not a promise of perfect typography. It is a good starting point that should be tuned to the selected typeface and medium.

For more context, visit [anotherplanet.io](https://anotherplanet.io/).

## Public Alpha

This is a public alpha. Token values, generated exports, and documentation formats may change while the project is tested in real design-system workflows.

Before proposing a token change, include evidence from a selected font, platform rendering, accessibility setting, layout density, language, or print proof.

If you need a variation or a file integrated with your AI-driven design system, contact the project owner.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development workflow and pull request expectations. Report security concerns using [SECURITY.md](SECURITY.md).

## License

PGTS uses a split license:

- Code, generated CSS, Swift, Kotlin, scripts, and examples: MIT.
- Token data and numeric scale values: CC0-1.0.
- Documentation, README, DESIGN.md, SKILL.md files, and Figma guidelines: CC BY 4.0.

See [NOTICE.md](NOTICE.md) for the short explanation and [LICENSE](LICENSE) for details.

## References

- PGTS spreadsheet: https://docs.google.com/spreadsheets/d/1I3YShbRK9RM9SnDeuYerlbH7KF7c9x0UUH5VH5V6_JQ/edit?gid=0#gid=0
- Google DESIGN.md: https://github.com/google-labs-code/design.md
- Figma Make guidelines: https://help.figma.com/hc/en-us/articles/33665861260823-Add-guidelines-to-Figma-Make
- Claude Code skills: https://docs.claude.com/en/docs/claude-code/skills
- Cursor rules: https://docs.cursor.com/context/rules
- GitHub Copilot custom instructions: https://docs.github.com/en/copilot/how-tos/custom-instructions/adding-repository-custom-instructions-for-github-copilot
- MDN: `clamp()` - https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp
- MDN: media queries - https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using
- MDN: print CSS - https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Printing
- W3C Design Tokens Format - https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/
- WCAG Resize Text - https://w3c.github.io/wcag/understanding/resize-text.html
- Apple UIKit Dynamic Type - https://developer.apple.com/documentation/UIKit/scaling-fonts-automatically
- Apple SwiftUI custom fonts - https://developer.apple.com/documentation/SwiftUI/Applying-Custom-Fonts-to-Text
- Apple DynamicTypeSize - https://developer.apple.com/documentation/swiftui/dynamictypesize
- Apple HIG Typography - https://developer.apple.com/design/human-interface-guidelines/typography
- Apple WWDC 2026 session 221 - https://developer.apple.com/videos/play/wwdc2026/221/
- PrintWiki Point Size - https://printwiki.org/Point_Size
- MacKellar, The American Printer - https://www.gutenberg.org/files/56817/56817-h/56817-h.htm
