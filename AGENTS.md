# AGENTS.md — Game Smells

This repository hosts both:
1. `skills/game-smells/` — the public AI agent skill (`SKILL.md`, 31-pattern catalog & theory references, and zero-dependency static auditor CLI `scripts/audit-game.mjs`).
2. `site/` — the interactive Refactoring.Guru-style Game Design Patterns & Game Smells reference site and skill distribution hub (Vite + React + TypeScript + Tailwind CSS).

## Single Source of Truth

All 31 mechanics, Game Smells, constants, code recipes, and KO/EN copy live in:
`skills/game-smells/references/catalog.json`

Both `scripts/audit-game.mjs` and `site/src/data/mechanics.ts` read directly from `catalog.json`. Never duplicate mechanic data in separate hardcoded lists. The index tables in `SKILL.md`, `README.md`, `README.ko.md` and `references/0*.md` are checked against it by `scripts/check-sync.mjs`.

Ids are permanent: append new mechanics, never renumber. Every `retention-social` mechanic needs an `ethicsGuard`; pressure or monetization patterns also get `optIn: true` so the scanner never recommends them.

## Verify Loop

Run these commands before reporting done:
```sh
node skills/game-smells/scripts/audit-game.mjs --self-test
node scripts/check-sync.mjs
cd site && pnpm run build
```

## Hosting & Publishing Policy

- Production web deploys target Starship (`ops/starship/deploy.sh`, dry-run by default; `--apply` requires explicit owner approval).
- Never create a new Vercel project or deploy without explicit owner override.
- Never push public GitHub releases or tags without explicit owner confirmation.
- Credit Gogna (`@gognaa`, X post `2137959034422776174`) as the original inspiration for the 20 mechanics framework (`#1`–`#20`).
- Credit Jacob Rodri (`@jacobrodri_`, X post `2138278370404094235`) for the retention tactics (`#21`–`#31` and the `variants` on earlier entries).
