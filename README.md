# Game Smells

**Code Smells had Refactoring.Guru. Games have Game Smells.**

An open-source **AI Agent Skill**, **zero-dependency Game Smell Auditor CLI**, and **interactive Refactoring.Guru-style Field Manual** covering 31 game design and retention mechanics and the 31 anti-patterns (*Game Smells*) that quietly ruin them.

Works with **Claude Code**, **OpenAI Codex**, **Google Antigravity**, **Cursor**, and any agent that reads `SKILL.md`.

[한국어 README](README.ko.md) · [SKILL.md](skills/game-smells/SKILL.md) · [31-Pattern Catalog JSON](skills/game-smells/references/catalog.json) · [Static Auditor CLI](skills/game-smells/scripts/audit-game.mjs)

---

## Install the Skill

### One-command CLI (any supported AI coding agent)

```bash
npx skills add yong076/game-smells
```

### Local script (installs to Claude Code, Codex, Antigravity & Cursor at once)

```bash
git clone https://github.com/yong076/game-smells
cd game-smells && ./install.sh --all
```

### Manual per agent

- **Claude Code:** `cp -r skills/game-smells ~/.claude/skills/`
- **OpenAI Codex:** `cp -r skills/game-smells ~/.agents/skills/`
- **Google Antigravity:** `cp -r skills/game-smells ~/.gemini/skills/`
- **Cursor:** `cp -r skills/game-smells ~/.cursor/skills/`

---

## Audit Any Game Repo from the Terminal

Zero dependencies (Node 18+). Auto-detects **Godot (GDScript)**, **Unity (C#)**, **Web (TS/JS)**, **Flutter/Dart**, and **Rust**, scans for positive mechanics signals and Game Smell heuristics, and prints a prioritized fix list with copy-paste AI prompts.

```bash
node skills/game-smells/scripts/audit-game.mjs /path/to/your-game --format md
node skills/game-smells/scripts/audit-game.mjs /path/to/your-game --genre puzzle --format json
node skills/game-smells/scripts/audit-game.mjs /path/to/your-game --genre casual   # live / idle / pet games
node skills/game-smells/scripts/audit-game.mjs --self-test
```

## Ask Your AI Agent

Once installed, invoke it in natural language or by skill name:

```text
/game-smells audit this repo and fix the top 3 game smells
$game-smells add Press Your Luck and Instant Retry (< 1s memory reset)
Check our Godot puzzle game for missing Near-Miss feedback and flat pacing
```

---

## The 31 Mechanics & 31 Game Smells

| # | Pattern | Category | Game Smell | Key Constant |
|---:|---|---|---|---|
| 1 | Risk and Reward | Risk & Tension | Dead Safe Route | Risky = ~3× reward, visible pre-commit |
| 2 | Press Your Luck | Risk & Tension | Auto-Banked Tension | 2× pot growth, 1-tap bank, 100% bust |
| 3 | The Combo Meter | Skill & Mastery | Single-Button Infinite | 2.0s timer, +1 semitone/hit, stale nerf |
| 4 | Perfect Timing | Skill & Mastery | Invisible Window | 80–120ms Perfect (3×) inside Good (1×) |
| 5 | Pick One of Three | Build & Systems | Illusion of Choice | 3 distinct archetypes, paused action |
| 6 | Synergy | Build & Systems | Fun-Policed Math | 1–2 tags/item, >=33% reactive, 2–4× mult |
| 7 | Hard Counters | Build & Systems | Pre-Decided Matchup | 3-way loop (1.5× / 0.7×), mixed spawns |
| 8 | One Resource, Two Uses | Risk & Tension | AFK Regen Exploit | 1 scarce tank, 0 passive regen |
| 9 | Telegraphed Danger | Skill & Mastery | Unreadable Ambush | 0.6s wind-up → 0.1s strike → 0.8s recover |
| 10 | The Power Spike | Skill & Mastery | Permanent God Mode | 10s role flip, 3s warning, <=15% uptime |
| 11 | The Comeback | Pacing & Loop | Invisible Rubber-Band | Gap-scaled items, fade <10%, 0 leader nerf |
| 12 | The Closing Space | Pacing & Loop | Unwinnable Storm | 5 phases, 30s notice, speed <= 0.85× sprint |
| 13 | So Close | Pacing & Loop | Rigged Near-Miss | 1 truthful lose bar + PB marker + Retry |
| 14 | Instant Retry | Pacing & Loop | Menu Purgatory | < 1s in-memory reset, 0 confirm modals |
| 15 | The Surprise Reward | Discovery & Comp | Empty / Paywalled Loot | 5% jackpot, 30 pity, 2s reveal, 0% empty |
| 16 | Race Your Ghost | Discovery & Comp | Unreachable World Record | 20Hz PB ghost, 30% alpha, live split gap |
| 17 | The Hidden Shortcut | Discovery & Comp | Developer-Only Secret | Subtle diegetic clue + skill, 10–15% save |
| 18 | Tension and Release | Risk & Tension | Flatline Exhaustion | Escalating peaks + 20–30s calm rest valleys |
| 19 | Tools That Open the World | Discovery & Comp | One-Door Rust Key | 3 early visible locks + reusable fun verb |
| 20 | Systems That Collide | Build & Systems | Scripted Rails | Global chemistry matrix, >=2 links/object |
| 21 | The Win Streak | Return & Social | Streak-or-Nothing Difficulty | 3 tiers†, +1 booster each†, clearable at 0 |
| 22 | Stop Them Early (opt-in) | Return & Social | First-Session Lockout | 5 hearts†, 1 per 30 min†, wins free |
| 23 | Come Back Later | Return & Social | Late-Return Penalty | 2 min / 20 min / 8 h jobs†, never expire |
| 24 | The Daily Streak | Return & Social | Cliff-Edge Reset | ~3 min/day†, 2 free rest days, best kept |
| 25 | Revenge (opt-in) | Return & Social | Scorched-Earth Raid | 1 building†, loss <= 5%, 24 h cooldown |
| 26 | The Empty Slot | Return & Social | Impossible Last Piece | 3 slot states†, free path to every item |
| 27 | Gone Tomorrow (opt-in) | Return & Social | Fake Countdown | Daily fixed-hour rotation†, server clock |
| 28 | The Prize Behind Glass (opt-in) | Return & Social | Hollow Free Row | 2 rows†, 1 progress, >=50% real free steps |
| 29 | Don't Let Them Down | Return & Social | Blame Board | 2 attempts/week†, goal at ~70% turnout |
| 30 | The Name Above You | Return & Social | Top-Ten Wall | Next 1–3 rivals, 2–15% above your best |
| 31 | A Pet That Needs You | Return & Social | Neglect Kills | 4 needs†, ~10 s care†, never dies |

† Number printed on the source card. Every other number in `#21`–`#31` is our suggested default, not a fact about the named game. **Opt-in** patterns are reported by the scanner but never recommended.

### Retention without dark patterns

Patterns `#21`–`#31` create reasons to return, and each one ships with an explicit **guard**: real timers and odds, no paid relief from pressure the game created, no penalty for being away, and no guilt notifications. The scanner prints the guard beside every fix prompt.

---

## Interactive Field Manual & Skill Distribution Hub (`site/`)

Every pattern includes an **interactive playable micro-lab** with a live **`Good Pattern vs. Game Smell`** toggle, crisp academic figures, Godot / Unity / TypeScript code recipes, and one-click AI prompt & skill install copy.

```bash
cd site
pnpm install
pnpm dev      # local development
pnpm build    # production static bundle (site/dist)
```

---

## Credit & License

- Original 20 mechanics inspiration: **Gogna ([@gognaa](https://x.com/gognaa/status/2137959034422776174))** — *"Game Mechanics That Make Games Fun"* (`#1`–`#20`).
- Retention and social tactics inspiration: **Jacob Rodri ([@jacobrodri_](https://x.com/jacobrodri_/status/2138278370404094235))** — *"Tactics That Get Players Hooked"* (`#21`–`#31` and nine variants on eight earlier entries). Wording, recipes and guards are our own.
- Expanded interactive labs, Game Smells taxonomy, bilingual field manual, engine recipes, and static auditor CLI created by **Trappist (`yong076`)**.
- Released under the [MIT License](LICENSE).
