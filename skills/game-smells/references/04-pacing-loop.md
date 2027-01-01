# Category 4: Pacing, Recovery & Loop Friction (`#11`, `#12`, `#13`, `#14`)

Mechanics that preserve hope, escalate endings, and eliminate dead time between tries.

## #11 The Comeback — Smell: *Invisible Rubber-Band*
- **Core Rule:** Scale underdog drops transparently by measured gap to the leader (distance, score, or lives), fading out cleanly within `10%`. Hand out high-skill chances, not auto-wins.
- **Smell Check:** Secretly slowing down 1st place destroys competitive trust the moment players notice.

## #12 The Closing Space — Smell: *Unwinnable Storm*
- **Core Rule:** Start wide for exploration, shrink in `5` announced steps (`30s` advance map preview), and ramp outside damage per phase until the final minute forces confrontation.
- **Smell Check:** Shrink velocity must stay `<= 0.85×` normal player sprint speed so players fight each other rather than dying helplessly to the boundary.

## #13 So Close — Smell: *Rigged Near-Miss*
- **Core Rule:** Display one truthful progress bar on the lose screen showing exact failure point, personal-best marker, and the Retry/Continue button right beneath it.
- **Smell Check:** Spoofing or exaggerating progress ("99%!" on a half-done boss) permanently breaks player trust.
- **Rescue Variant (Candy Crush Saga):** Name what was missing, keep the board visible, and offer +5† moves from the same position at a clear price. **Guard:** never tune the board to create near misses, offer it once per attempt, and keep free Retry equally prominent.

## #14 Instant Retry — Smell: *Menu Purgatory*
- **Core Rule:** Return the player to live input in `< 1,000ms` (target `300–600ms`) via one press and an in-memory state reset.
- **Smell Check:** Calling full scene reloads (`reload_current_scene`, `SceneManager.LoadScene`, `window.location.reload`), confirmation popups, or unskippable multi-second death animations drains retry volume.
- **Attempt-Counter Variant (Geometry Dash):** Restart automatically in < 1 s† with music still playing and the attempt number on screen. An ad after every fail is the same smell in another form. **Guard:** keep pause and quit one tap away.

† Number from [@jacobrodri_](https://x.com/jacobrodri_/status/2138278370404094235)'s source card; other numbers are our suggested defaults.
