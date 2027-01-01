---
name: game-smells
description: >-
  Game Design Patterns & Game Smells skill for AI coding agents (Claude Code, Codex,
  Google Antigravity, Cursor). Audits any game repository for 31 fun and retention mechanics and
  their 31 anti-patterns ("Game Smells") with a zero-dependency static CLI scanner,
  and implements missing mechanics with concrete timing constants, audio/visual juice,
  and code recipes for Godot, Unity and TypeScript (the scanner also reads Dart, Rust,
  C++, Lua and Python). Use when making a game more addictive/fun, auditing game design
  smells, fixing flat pacing, slow retries, unfair attacks, weak combos, or adding
  risk-reward, press-your-luck, synergy, near-miss, streak, collection, team or return-loop mechanics without dark patterns.
license: MIT
metadata:
  author: Trappist (yong076)
  inspiration: Gogna (@gognaa) — "Game Mechanics That Make Games Fun" (20 cards); Jacob Rodri (@jacobrodri_) — "Tactics That Get Players Hooked" (20 cards)
  source: https://x.com/gognaa/status/2137959034422776174 ; https://x.com/jacobrodri_/status/2138278370404094235
---

# Game Smells — 31 Game Mechanics & Anti-Pattern Auditor

> *"Code Smells had Refactoring.Guru. Games have Game Smells."*

A practical field manual and static audit toolkit built around 31 game design mechanics and the 31 anti-patterns (**Game Smells**) that quietly ruin them. Inspired by Gogna's ([@gognaa](https://x.com/gognaa/status/2137959034422776174)) 20-card series (`#1`–`#20`) and Jacob Rodri's ([@jacobrodri_](https://x.com/jacobrodri_/status/2138278370404094235)) 20 retention tactics (`#21`–`#31`, plus nine variants on eight earlier entries), and structured like Refactoring.Guru so AI coding agents can **diagnose** what makes a game feel flat and **implement** crisp, playtest-ready fixes in minutes.

## Two Modes

### Mode 1: Audit Mode (`game-smells audit`) — Diagnose Before Editing
Whenever the user asks to "check game smells", "audit fun/retention", "why does this game feel boring", or "review this game repo against the 31 mechanics":

1. **Run the deterministic scanner first** (zero-dependency Node 18+):
   ```bash
   node <skill-dir>/scripts/audit-game.mjs <path-to-game-repo> --format md
   ```
   (Add `--genre puzzle|action|roguelike|platformer|racing|survivors|strategy|casual` to prioritize the most relevant mechanics for that genre, or `--format json` for structured pipelines.)
2. **Read the cited files directly.** Static heuristics are leads, never final verdicts. Open the top matched and missing core loop files (player controller, combat/match engine, progression/level curve, retry/lose flow, economy/loot tables).
3. **Score every genre-relevant mechanic** using the four final states below. The CLI prints `DETECTED` (a regex hit, not proof of `SOLID`) and `OPTIONAL` (no hit, outside genre priority); its `SMELL` and `MISSING` flags are also only static leads. Assign the final verdict only after reading the actual code:
   - `SOLID` — Present with proper constants, cues, and no smell.
   - `SMELL` — Present, but exhibits a documented Common Mistake (cite exact `file:line`).
   - `MISSING` — Absent and high-leverage for this game's genre.
   - `N/A` — Intentionally outside this genre's scope (never force all 31 into one game!).
4. **Deliver a ruthless, ranked Fix Plan** (Top 3–5 highest-leverage fixes only):
   - Name the **Game Smell** + exact `file:line` evidence.
   - Name the **Target Pattern** + exact numeric constants (e.g. `100ms` window, `2.0s` decay, `< 1s` memory reset).
   - Provide a concrete, runnable acceptance check for each fix.

### Mode 2: Build Mode (`game-smells implement`) — Inject Specific Mechanics Cleanly
Whenever the user asks to implement one or more of the 31 mechanics (e.g., "add Press Your Luck", "fix Instant Retry", "wire Synergy tags", "add Telegraphed Danger"):

1. Read the matching category reference before writing code:
   - Risk, Greed & Tension (`#1`, `#2`, `#8`, `#18`) → [references/01-risk-tension.md](references/01-risk-tension.md)
   - Skill, Timing & Mastery (`#3`, `#4`, `#9`, `#10`) → [references/02-skill-mastery.md](references/02-skill-mastery.md)
   - Build Craft & Emergent Systems (`#5`, `#6`, `#7`, `#20`) → [references/03-build-systems.md](references/03-build-systems.md)
   - Pacing, Recovery & Loop Friction (`#11`, `#12`, `#13`, `#14`) → [references/04-pacing-loop.md](references/04-pacing-loop.md)
   - Discovery, Reward & Competition (`#15`, `#16`, `#17`, `#19`) → [references/05-discovery-comp.md](references/05-discovery-comp.md)
   - Return, Collection & Social Pull (`#21`–`#31`) → [references/06-retention-social.md](references/06-retention-social.md)
   - Machine-readable SSOT (all 31 patterns, constants, KO/EN copy, recipes) → [references/catalog.json](references/catalog.json)
2. **Never ship a mechanic without its feedback & anti-smell guard:**
   - Every timing or danger rule needs a **pre-commit visual + audio cue**.
   - Every combo/streak rule needs **escalating juice** (scale, color, pitch) AND an **anti-spam / loss-sting rule**.
   - Every retry flow must reset **in-memory in < 1 second** with zero confirm dialogs.
   - Every progress/near-miss bar must be **100% truthful** (never rigged).
   - Every variable-ratio chest must have a **0% empty rate + pity cap** and must **never be sold as real-money gambling**.
   - Every retention or social mechanic (`#21`–`#31`) must ship its **`ethicsGuard`** from the catalog in the same change: real timers and odds, no paid relief from streak, raid or pet pressure, no penalty for absence, and opt-in notifications without guilt wording.
   - **Opt-in mechanics** (`#22`, `#25`, `#27`, `#28`) are built only when the user asks for them; do not propose them as missing.
3. **Verify on the real game surface** (playtest, automated replay/unit check, or simulator capture) and re-run `audit-game.mjs` to confirm the smell cleared.

## The 31 Mechanics & 31 Game Smells Index

| # | Mechanic | Category | Game Smell (Anti-Pattern) | Key Tunable Constant | Classic Ref |
|---|---|---|---|---|---|
| 1 | Risk and Reward | Risk & Tension | Dead Safe Route | Risky = ~3× reward, visible pre-commit | Burnout |
| 2 | Press Your Luck | Risk & Tension | Auto-Banked Tension | 2× pot growth, 1-tap bank, 100% bust | Tony Hawk |
| 3 | The Combo Meter | Skill & Mastery | Single-Button Infinite | 2.0s decay, +1 semitone/step, stale nerf | Devil May Cry |
| 4 | Perfect Timing | Skill & Mastery | Invisible Window | 80–120ms Perfect (3×) inside Good (1×) | Sekiro |
| 5 | Pick One of Three | Build & Systems | Illusion of Choice | 3 distinct archetypes, paused action | Slay the Spire |
| 6 | Synergy | Build & Systems | Fun-Policed Math | 1–2 tags/item, >=33% reactive, 2–4× mult | Balatro |
| 7 | Hard Counters | Build & Systems | Pre-Decided Matchup | 3-way loop (1.5× / 0.7×), mixed spawns | Pokémon |
| 8 | One Resource, Two Uses | Risk & Tension | AFK Regen Exploit | 1 tank (~1.3× cost), 0 passive regen | Hollow Knight |
| 9 | Telegraphed Danger | Skill & Mastery | Unreadable Ambush | 0.6s wind-up → 0.1s strike → 0.8s recover | Punch-Out!! |
| 10 | The Power Spike | Skill & Mastery | Permanent God Mode | 10s role flip, 3s blink warn, <=15% uptime | Pac-Man |
| 11 | The Comeback | Pacing & Loop | Invisible Rubber-Band | Gap-scaled items, fade <10%, 0 leader nerf | Mario Kart |
| 12 | The Closing Space | Pacing & Loop | Unwinnable Storm | 5 phases, 30s warn, speed <= 0.85× player | Fortnite |
| 13 | So Close | Pacing & Loop | Rigged Near-Miss | 1 truthful lose bar + PB marker + Retry | Cuphead |
| 14 | Instant Retry | Pacing & Loop | Menu Purgatory | < 1s in-memory reset, 0 confirm modals | Super Meat Boy |
| 15 | The Surprise Reward | Discovery & Comp | Empty / Paywalled Loot | 5% jackpot, 30 pity, 2s reveal, 0% empty | Vampire Survivors |
| 16 | Race Your Ghost | Discovery & Comp | Unreachable World Record | 20Hz PB ghost, 30% alpha, live split gap | Trackmania |
| 17 | The Hidden Shortcut | Discovery & Comp | Developer-Only Secret | Subtle visual clue + skill, 10–15% save | Super Mario Bros. |
| 18 | Tension and Release | Risk & Tension | Flatline Exhaustion | Escalating peaks + 20–30s calm rest valleys | Left 4 Dead |
| 19 | Tools That Open the World | Discovery & Comp | One-Door Rust Key | 3 early visible locks + reusable fun verb | Metroid |
| 20 | Systems That Collide | Build & Systems | Scripted Rails | Global element matrix, >=2 links/object | Breath of the Wild |
| 21 | The Win Streak | Return & Social | Streak-or-Nothing Difficulty | 3 tiers†, +1 booster each†, clearable at 0 | Royal Match |
| 22 | Stop Them Early (opt-in) | Return & Social | First-Session Lockout | 5 hearts†, 1 per 30 min†, wins free | Gardenscapes |
| 23 | Come Back Later | Return & Social | Late-Return Penalty | 2 min / 20 min / 8 h jobs†, never expire | Hay Day |
| 24 | The Daily Streak | Return & Social | Cliff-Edge Reset | ~3 min/day†, 2 free rest days, best kept | Wordle (NYT Games) |
| 25 | Revenge (opt-in) | Return & Social | Scorched-Earth Raid | 1 building†, loss <= 5%, 24 h cooldown | Monopoly GO |
| 26 | The Empty Slot | Return & Social | Impossible Last Piece | 3 slot states†, free path to every item | Pokémon GO |
| 27 | Gone Tomorrow (opt-in) | Return & Social | Fake Countdown | Daily fixed-hour rotation†, server clock | Fortnite |
| 28 | The Prize Behind Glass (opt-in) | Return & Social | Hollow Free Row | 2 rows†, 1 progress, >=50% real free steps | Clash Royale |
| 29 | Don't Let Them Down | Return & Social | Blame Board | 2 attempts/week†, goal at ~70% turnout | Clash of Clans |
| 30 | The Name Above You | Return & Social | Top-Ten Wall | Next 1–3 rivals, 2–15% above your best | Doodle Jump |
| 31 | A Pet That Needs You | Return & Social | Neglect Kills | 4 needs†, ~10 s care†, never dies | My Talking Tom |

† Number printed on the source card. Every other number in `#21`–`#31` is our suggested default, not a fact about the named game. **Opt-in** patterns are reported by the scanner but never recommended.

## Genre Priority Presets (Matched to `audit-game.mjs`)

- **Match-3 / Puzzle (`--genre puzzle`):** `#2 Press Your Luck`, `#3 Combo Meter`, `#6 Synergy`, `#7 Hard Counters`, `#13 So Close`, `#14 Instant Retry`, `#15 Surprise Reward`, `#18 Tension & Release`, `#21 Win Streak`, `#24 Daily Streak`, `#26 Empty Slot`.
- **Action (`--genre action`):** `#1 Risk & Reward`, `#3 Combo Meter`, `#4 Perfect Timing`, `#8 One Resource Two Uses`, `#9 Telegraphed Danger`, `#10 Power Spike`, `#14 Instant Retry`, `#18 Tension & Release`.
- **Roguelike (`--genre roguelike`):** `#1 Risk & Reward`, `#2 Press Your Luck`, `#5 Pick One of Three`, `#6 Synergy`, `#8 One Resource Two Uses`, `#9 Telegraphed Danger`, `#14 Instant Retry`, `#15 Surprise Reward`, `#18 Tension & Release`, `#20 Systems That Collide`, `#26 Empty Slot`.
- **Survivors (`--genre survivors`):** `#3 Combo Meter`, `#5 Pick One of Three`, `#6 Synergy`, `#10 Power Spike`, `#12 Closing Space`, `#14 Instant Retry`, `#15 Surprise Reward`, `#18 Tension & Release`, `#26 Empty Slot`.
- **Platformer / Metroidvania (`--genre platformer`):** `#1 Risk & Reward`, `#4 Perfect Timing`, `#9 Telegraphed Danger`, `#13 So Close`, `#14 Instant Retry`, `#16 Race Your Ghost`, `#17 Hidden Shortcut`, `#19 Tools That Open the World`, `#30 Name Above You`.
- **Racing (`--genre racing`):** `#1 Risk & Reward`, `#2 Press Your Luck`, `#11 The Comeback`, `#14 Instant Retry`, `#16 Race Your Ghost`, `#17 Hidden Shortcut`, `#30 Name Above You`.
- **Strategy (`--genre strategy`):** `#1 Risk & Reward`, `#5 Pick One of Three`, `#6 Synergy`, `#7 Hard Counters`, `#8 One Resource Two Uses`, `#11 The Comeback`, `#18 Tension & Release`, `#20 Systems That Collide`, `#23 Come Back Later`, `#29 Don't Let Them Down`.
- **Casual / Live (`--genre casual`, never auto-detected):** `#13 So Close`, `#14 Instant Retry`, `#15 Surprise Reward`, `#21 Win Streak`, `#23 Come Back Later`, `#24 Daily Streak`, `#26 Empty Slot`, `#29 Don't Let Them Down`, `#30 Name Above You`, `#31 A Pet That Needs You`.

## Anti-Patterns for the Agent Itself

- **Do NOT use retention to cover a weak core loop.** Fix `#1`–`#20` problems first; a streak on a dull game only adds pressure.
- **Do NOT force all 31 mechanics into one game.** Pick the 5–8 that fit the game's core loop and execute them sharply.
- **Do NOT trust regex hits alone.** Always inspect the matched code to distinguish a real implementation from a dead constant or a Game Smell.
- **Do NOT invent player telemetry.** If playtest feel or conversion was not measured on real players, explicitly report `"unmeasured"`.
