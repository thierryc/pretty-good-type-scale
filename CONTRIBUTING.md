# Contributing

PGTS is an alpha project. Contributions should keep the repository useful for typographic experiments, design-system implementation, and AI-agent handoff.

## Before You Change Values

- Treat `tokens/pgts.tokens.json` as the source of truth.
- Do not edit generated files by hand.
- Keep semantic role names stable.
- Explain why a typographic value should change: selected font, platform behavior, accessibility, print proofing, or real layout evidence.

## Development

```sh
npm run build
npm run validate
npm test
```

Run `npm run build` after token edits. It regenerates CSS, DTCG tokens, Swift, and Android exports.

## Pull Requests

Include:

- What changed and why.
- Which generated files were rebuilt.
- Any remaining alpha tuning risk.
- Screenshots or platform notes when typography rendering changed.
