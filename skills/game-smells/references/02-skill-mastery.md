# Category 2: Skill, Timing & Mastery (`#3`, `#4`, `#9`, `#10`)

Mechanics that reward observation, rhythm, and execution with loud, unmistakable juice.

## #3 The Combo Meter — Smell: *Single-Button Infinite*
- **Core Rule:** Start a decaying `2.0s` timer. Each hit refills it, increments the multiplier, scales UI typography/saturation, and pitches hit SFX up by `+1` semitone (capped ~12 steps).
- **Smell Check:** Track `last_move` / recent move history. Repeating the exact same attack must decay timer refill or stop advancing rank.
- **Single-Move Variant (Fruit Ninja):** 3+† targets in one action score double† for the whole group, with a brief freeze (our default 60–100 ms), the combo size and a sound.

## #4 Perfect Timing — Smell: *Invisible Window*
- **Core Rule:** Nest a tight `80–120ms` Perfect window (`3×` effect + brief hitstop + flash + chime) inside a forgiving `280–360ms` Good window (`1×`).
- **Smell Check:** Always pair the window with a converging visual + audio cue. Uncued tight windows feel like input lag.

## #9 Telegraphed Danger — Smell: *Unreadable Ambush*
- **Core Rule:** Every enemy attack or lethal board hazard runs a 3-beat state machine: `Wind-up (0.5–0.6s)` → `Strike (0.08–0.12s)` → `Recover (0.7–0.9s)`.
- **Smell Check:** Never reuse an identical early wind-up pose/sound for two attacks that require opposite defensive reactions.

## #10 The Power Spike — Smell: *Permanent God Mode*
- **Core Rule:** Build real pressure first (Hunted), then flip roles for `8–12s` (Hunter: enemies flee, music swaps), flashing a warning in the final `3s`. Keep uptime `<= 15%`.
- **Smell Check:** Triggering fever/ultimate mode every few turns erases contrast and cannibalizes tactical items.
- **Untouchable-Flight Variant (Subway Surfers):** About 10 s† above every hazard while rewards pour in, with a warning 2 s† before the end.

† Number from [@jacobrodri_](https://x.com/jacobrodri_/status/2138278370404094235)'s source card; other numbers are our suggested defaults.
