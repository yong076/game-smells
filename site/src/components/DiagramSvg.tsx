interface DiagramProps {
  id: number;
  className?: string;
}

/**
 * Crisp academic-ink vector schematics inspired by printed field journals.
 * Charcoal ink (#1C1917), stone secondary (#78716C), single crimson accent (#B91C1C).
 */
export function DiagramSvg({ id, className = 'w-full h-32' }: DiagramProps) {
  const ink = '#1C1917';
  const muted = '#78716C';
  const crimson = '#B91C1C';
  const softCrimson = 'rgba(185, 28, 28, 0.11)';
  const softStone = '#EFECE5';

  return (
    <svg viewBox="0 0 320 130" className={className} fill="none" aria-hidden="true">
      {id === 1 && (
        <>
          {/* Risk and Reward */}
          <path d="M40 88 Q 156 4 272 80" stroke={muted} strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="156" cy="24" r="5" stroke={crimson} strokeWidth="1.5" fill="#FAF8F4" />
          <text x="156" y="48" textAnchor="middle" fill={muted} fontSize="10" fontFamily="monospace">Safe: 1 coin</text>
          <line x1="40" y1="92" x2="270" y2="92" stroke={crimson} strokeWidth="2" />
          <polygon points="274,92 266,87 266,97" fill={crimson} />
          {[95, 145, 195].map((x) => (
            <g key={x}>
              <polygon points={`${x},92 ${x + 6},80 ${x + 12},92`} fill={ink} />
              <polygon points={`${x + 10},92 ${x + 16},80 ${x + 22},92`} fill={ink} />
              <circle cx={x + 32} cy="72" r="4.5" stroke={crimson} strokeWidth="1.5" fill={softCrimson} />
            </g>
          ))}
          <text x="156" y="114" textAnchor="middle" fill={crimson} fontSize="10" fontWeight="600" fontFamily="monospace">Risky: fast, 3 coins</text>
          <line x1="286" y1="62" x2="286" y2="96" stroke={ink} strokeWidth="1.8" />
          <polygon points="286,62 304,69 286,76" stroke={ink} strokeWidth="1.5" fill={softStone} />
        </>
      )}

      {id === 2 && (
        <>
          {/* Press Your Luck */}
          <line x1="28" y1="106" x2="292" y2="106" stroke={ink} strokeWidth="1.5" />
          {[
            { x: 42, h: 16, v: '10', risk: false },
            { x: 86, h: 28, v: '20', risk: false },
            { x: 130, h: 44, v: '40', risk: false },
            { x: 174, h: 64, v: '80', risk: false },
            { x: 218, h: 84, v: '160', risk: true }
          ].map((b) => (
            <g key={b.v}>
              <rect x={b.x} y={106 - b.h} width="34" height={b.h} fill={b.risk ? softCrimson : softStone} stroke={b.risk ? crimson : ink} strokeWidth="1.5" />
              <text x={b.x + 17} y={100 - b.h} textAnchor="middle" fill={b.risk ? crimson : ink} fontSize="10" fontWeight="600" fontFamily="monospace">{b.v}</text>
            </g>
          ))}
          <path d="M256 32 Q 282 40 282 94" stroke={crimson} strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="282,99 278,91 286,91" fill={crimson} />
          <text x="278" y="26" textAnchor="middle" fill={crimson} fontSize="9.5" fontFamily="monospace">Slip: 0</text>
        </>
      )}

      {id === 3 && (
        <>
          {/* The Combo Meter */}
          <line x1="32" y1="102" x2="292" y2="102" stroke={ink} strokeWidth="1.5" />
          <polygon points="296,102 289,98 289,106" fill={ink} />
          <polyline points="38,102 52,32 94,70 100,32 142,66 148,32 190,62 196,32 252,102" stroke={crimson} strokeWidth="2" fill="none" />
          {[
            { x: 52, t: 'x1' },
            { x: 100, t: 'x2' },
            { x: 148, t: 'x3' },
            { x: 196, t: 'x4' }
          ].map((p) => (
            <text key={p.t} x={p.x} y="22" textAnchor="middle" fill={ink} fontSize="10" fontWeight="600" fontFamily="monospace">{p.t}</text>
          ))}
          <text x="255" y="84" textAnchor="middle" fill={muted} fontSize="9.5" fontFamily="monospace">decay &rarr; 0</text>
        </>
      )}

      {id === 4 && (
        <>
          {/* Perfect Timing */}
          <line x1="160" y1="16" x2="160" y2="42" stroke={crimson} strokeWidth="2" />
          <polygon points="160,46 155,38 165,38" fill={crimson} />
          <rect x="26" y="48" width="54" height="30" fill={softStone} stroke={ink} strokeWidth="1.3" />
          <rect x="80" y="48" width="56" height="30" fill="#FFFFFF" stroke={ink} strokeWidth="1.3" />
          <rect x="136" y="48" width="48" height="30" fill={crimson} stroke={ink} strokeWidth="1.5" />
          <rect x="184" y="48" width="56" height="30" fill="#FFFFFF" stroke={ink} strokeWidth="1.3" />
          <rect x="240" y="48" width="54" height="30" fill={softStone} stroke={ink} strokeWidth="1.3" />
          <text x="53" y="67" textAnchor="middle" fill={muted} fontSize="9.5">Early</text>
          <text x="108" y="67" textAnchor="middle" fill={ink} fontSize="9.5">Good 1x</text>
          <text x="160" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600">3x</text>
          <text x="212" y="67" textAnchor="middle" fill={ink} fontSize="9.5">Good 1x</text>
          <text x="267" y="67" textAnchor="middle" fill={muted} fontSize="9.5">Late</text>
          <text x="160" y="102" textAnchor="middle" fill={crimson} fontSize="10" fontFamily="monospace">100 ms window</text>
        </>
      )}

      {id === 5 && (
        <>
          {/* Pick One of Three */}
          <rect x="34" y="28" width="72" height="72" rx="6" fill="#FFFFFF" stroke={ink} strokeWidth="1.3" />
          <rect x="124" y="18" width="72" height="82" rx="6" fill={softCrimson} stroke={crimson} strokeWidth="2" />
          <rect x="214" y="28" width="72" height="72" rx="6" fill="#FFFFFF" stroke={ink} strokeWidth="1.3" />
          <text x="70" y="58" textAnchor="middle" fill={ink} fontSize="10" fontWeight="600">Faster</text>
          <text x="70" y="74" textAnchor="middle" fill={muted} fontSize="9">+20% spd</text>
          <text x="160" y="52" textAnchor="middle" fill={crimson} fontSize="10.5" fontWeight="600">Stronger</text>
          <text x="160" y="69" textAnchor="middle" fill={ink} fontSize="9">+1 dmg</text>
          <text x="250" y="58" textAnchor="middle" fill={ink} fontSize="10" fontWeight="600">Luckier</text>
          <text x="250" y="74" textAnchor="middle" fill={muted} fontSize="9">+1 coin</text>
          <text x="160" y="118" textAnchor="middle" fill={muted} fontSize="9.5" fontFamily="monospace">Keep 1 · Discard 2</text>
        </>
      )}

      {id === 6 && (
        <>
          {/* Synergy */}
          <line x1="36" y1="104" x2="288" y2="104" stroke={ink} strokeWidth="1.5" />
          <rect x="54" y="84" width="46" height="20" fill={softStone} stroke={ink} strokeWidth="1.3" />
          <rect x="132" y="74" width="46" height="30" fill={softStone} stroke={ink} strokeWidth="1.3" />
          <rect x="210" y="24" width="54" height="80" fill={softCrimson} stroke={crimson} strokeWidth="1.8" />
          <line x1="210" y1="76" x2="264" y2="76" stroke={crimson} strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="77" y="78" textAnchor="middle" fill={ink} fontSize="10" fontFamily="monospace">10</text>
          <text x="155" y="68" textAnchor="middle" fill={ink} fontSize="10" fontFamily="monospace">15</text>
          <text x="237" y="18" textAnchor="middle" fill={crimson} fontSize="11" fontWeight="600" fontFamily="monospace">80</text>
          <text x="77" y="118" textAnchor="middle" fill={muted} fontSize="9.5">Oil</text>
          <text x="155" y="118" textAnchor="middle" fill={muted} fontSize="9.5">Fire</text>
          <text x="237" y="118" textAnchor="middle" fill={crimson} fontSize="9.5" fontWeight="600">Oil + Fire</text>
        </>
      )}

      {id === 7 && (
        <>
          {/* Hard Counters */}
          <circle cx="160" cy="30" r="20" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <circle cx="92" cy="96" r="20" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <circle cx="228" cy="96" r="20" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <text x="160" y="34" textAnchor="middle" fill={ink} fontSize="10" fontWeight="600">Fast</text>
          <text x="92" y="100" textAnchor="middle" fill={ink} fontSize="10" fontWeight="600">Heavy</text>
          <text x="228" y="100" textAnchor="middle" fill={ink} fontSize="10" fontWeight="600">Ranged</text>
          <line x1="176" y1="45" x2="212" y2="79" stroke={crimson} strokeWidth="1.8" />
          <line x1="205" y1="96" x2="115" y2="96" stroke={crimson} strokeWidth="1.8" />
          <line x1="108" y1="79" x2="144" y2="45" stroke={crimson} strokeWidth="1.8" />
          <text x="160" y="112" textAnchor="middle" fill={crimson} fontSize="9" fontFamily="monospace">1.5x loop</text>
        </>
      )}

      {id === 8 && (
        <>
          {/* One Resource, Two Uses */}
          <rect x="130" y="28" width="60" height="72" rx="6" fill="#FFFFFF" stroke={ink} strokeWidth="1.8" />
          <rect x="133" y="58" width="54" height="39" rx="3" fill={crimson} />
          <text x="160" y="82" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">Energy</text>
          <line x1="118" y1="64" x2="72" y2="64" stroke={ink} strokeWidth="1.8" />
          <polygon points="67,64 75,59 75,69" fill={ink} />
          <line x1="202" y1="64" x2="248" y2="64" stroke={ink} strokeWidth="1.8" />
          <polygon points="253,64 245,59 245,69" fill={ink} />
          <text x="44" y="61" textAnchor="middle" fill={ink} fontSize="10" fontWeight="600">Heal</text>
          <text x="44" y="74" textAnchor="middle" fill={muted} fontSize="9">Survive</text>
          <text x="276" y="61" textAnchor="middle" fill={ink} fontSize="10" fontWeight="600">Attack</text>
          <text x="276" y="74" textAnchor="middle" fill={muted} fontSize="9">Burst</text>
          <text x="160" y="18" textAnchor="middle" fill={muted} fontSize="9.5" fontFamily="monospace">Never enough for both</text>
        </>
      )}

      {id === 9 && (
        <>
          {/* Telegraphed Danger */}
          {[
            { x: 26, title: 'Wind up', sub: '0.6 s', active: false },
            { x: 122, title: 'Strike', sub: '0.1 s', active: true },
            { x: 218, title: 'Recover', sub: '0.8 s', active: false }
          ].map((box) => (
            <g key={box.title}>
              <rect x={box.x} y="24" width="76" height="62" rx="4" fill={box.active ? softCrimson : '#FFFFFF'} stroke={box.active ? crimson : ink} strokeWidth={box.active ? '1.8' : '1.3'} />
              <text x={box.x + 38} y="102" textAnchor="middle" fill={box.active ? crimson : ink} fontSize="10" fontWeight="600">{box.title}</text>
              <text x={box.x + 38} y="116" textAnchor="middle" fill={muted} fontSize="9" fontFamily="monospace">{box.sub}</text>
            </g>
          ))}
          <text x="64" y="62" textAnchor="middle" fill={crimson} fontSize="20" fontWeight="600">!</text>
          <line x1="138" y1="55" x2="182" y2="55" stroke={crimson} strokeWidth="2.5" />
          <path d="M174 42 Q 188 55 174 68" stroke={crimson} strokeWidth="1.8" />
          <line x1="238" y1="44" x2="274" y2="70" stroke={muted} strokeWidth="2" />
        </>
      )}

      {id === 10 && (
        <>
          {/* The Power Spike */}
          <line x1="34" y1="104" x2="290" y2="104" stroke={ink} strokeWidth="1.5" />
          <line x1="34" y1="104" x2="34" y2="20" stroke={ink} strokeWidth="1.5" />
          <rect x="126" y="28" width="68" height="76" fill={softCrimson} />
          <polyline points="34,94 126,86 126,28 194,28 194,82 284,74" stroke={crimson} strokeWidth="2" fill="none" />
          <text x="160" y="20" textAnchor="middle" fill={crimson} fontSize="10" fontWeight="600" fontFamily="monospace">10s Hunter</text>
          <text x="80" y="74" textAnchor="middle" fill={muted} fontSize="9.5">Hunted</text>
          <text x="242" y="68" textAnchor="middle" fill={muted} fontSize="9.5">Hunted</text>
        </>
      )}

      {id === 11 && (
        <>
          {/* The Comeback */}
          <line x1="30" y1="74" x2="290" y2="74" stroke={ink} strokeWidth="1.5" />
          {[
            { x: 54, rank: 'Last', item: 'Rocket', hot: true },
            { x: 126, rank: '3rd', item: 'Boost', hot: false },
            { x: 196, rank: '2nd', item: 'Shield', hot: false },
            { x: 264, rank: '1st', item: 'Banana', hot: false }
          ].map((r) => (
            <g key={r.rank}>
              <circle cx={r.x} cy="56" r="8" fill={r.hot ? crimson : ink} />
              <text x={r.x} y="92" textAnchor="middle" fill={r.hot ? crimson : ink} fontSize="9.5" fontWeight="600">{r.rank}</text>
              <text x={r.x} y="106" textAnchor="middle" fill={r.hot ? crimson : muted} fontSize="9" fontFamily="monospace">{r.item}</text>
            </g>
          ))}
          <path d="M62 42 Q 130 16 196 34" stroke={crimson} strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="160" y="20" textAnchor="middle" fill={muted} fontSize="9.5" fontFamily="monospace">Further behind = stronger chance</text>
        </>
      )}

      {id === 12 && (
        <>
          {/* The Closing Space */}
          <circle cx="118" cy="65" r="46" fill="#FFFFFF" stroke={muted} strokeWidth="1.3" />
          <circle cx="122" cy="67" r="30" fill={softStone} stroke={ink} strokeWidth="1.4" />
          <circle cx="126" cy="70" r="14" fill={softCrimson} stroke={crimson} strokeWidth="2" />
          <circle cx="124" cy="68" r="2.8" fill={ink} />
          <circle cx="131" cy="73" r="2.8" fill={ink} />
          <circle cx="102" cy="52" r="2.5" fill={ink} />
          <line x1="164" y1="36" x2="196" y2="36" stroke={muted} strokeDasharray="3 2" />
          <line x1="152" y1="65" x2="196" y2="65" stroke={muted} strokeDasharray="3 2" />
          <line x1="140" y1="90" x2="196" y2="90" stroke={crimson} strokeDasharray="3 2" />
          <text x="202" y="39" fill={muted} fontSize="9.5">Min 1: explore</text>
          <text x="202" y="68" fill={ink} fontSize="9.5">Min 5: collide</text>
          <text x="202" y="93" fill={crimson} fontSize="9.5" fontWeight="600">Min 10: finish</text>
        </>
      )}

      {id === 13 && (
        <>
          {/* So Close */}
          <rect x="34" y="50" width="252" height="24" rx="4" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <rect x="36" y="52" width="232" height="20" rx="2" fill={crimson} />
          <text x="152" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="monospace">94%</text>
          <line x1="268" y1="34" x2="268" y2="50" stroke={ink} strokeWidth="1.5" />
          <text x="268" y="28" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="600">Died here</text>
          <line x1="286" y1="74" x2="286" y2="90" stroke={ink} strokeWidth="1.5" />
          <text x="262" y="102" textAnchor="middle" fill={muted} fontSize="9.5">Goal 100%</text>
        </>
      )}

      {id === 14 && (
        <>
          {/* Instant Retry */}
          <circle cx="96" cy="64" r="24" fill="#FFFFFF" stroke={ink} strokeWidth="1.8" />
          <circle cx="224" cy="64" r="24" fill={softCrimson} stroke={crimson} strokeWidth="1.8" />
          <text x="96" y="68" textAnchor="middle" fill={ink} fontSize="11" fontWeight="600">Play</text>
          <text x="224" y="68" textAnchor="middle" fill={crimson} fontSize="11" fontWeight="600">Fail</text>
          <path d="M118 46 Q 160 22 202 46" stroke={ink} strokeWidth="1.5" />
          <path d="M202 82 Q 160 106 118 82" stroke={crimson} strokeWidth="2" />
          <text x="160" y="26" textAnchor="middle" fill={muted} fontSize="9.5">Learn</text>
          <text x="160" y="112" textAnchor="middle" fill={crimson} fontSize="10" fontWeight="600" fontFamily="monospace">&lt; 1 second</text>
        </>
      )}

      {id === 15 && (
        <>
          {/* The Surprise Reward */}
          {[46, 102, 158, 214, 270].map((cx, i) => {
            const jackpot = i === 3;
            return (
              <g key={cx}>
                <rect x={cx - 16} y="56" width="32" height="26" rx="3" fill={jackpot ? softCrimson : '#FFFFFF'} stroke={jackpot ? crimson : ink} strokeWidth={jackpot ? '1.8' : '1.3'} />
                <line x1={cx - 16} y1="68" x2={cx + 16} y2="68" stroke={jackpot ? crimson : ink} strokeWidth="1.3" />
                {jackpot ? (
                  <polygon points={`${cx},26 ${cx + 5},37 ${cx + 16},38 ${cx + 7},45 ${cx + 10},55 ${cx},49 ${cx - 10},55 ${cx - 7},45 ${cx - 16},38 ${cx - 5},37`} fill={crimson} />
                ) : (
                  <circle cx={cx} cy="44" r="5" stroke={crimson} strokeWidth="1.3" />
                )}
                <text x={cx} y="98" textAnchor="middle" fill={jackpot ? crimson : muted} fontSize="9.5" fontWeight={jackpot ? '600' : '400'}>
                  {jackpot ? 'Jackpot' : 'Small'}
                </text>
              </g>
            );
          })}
        </>
      )}

      {id === 16 && (
        <>
          {/* Race Your Ghost */}
          <path d="M26 88 C 76 88, 92 34, 146 38 C 198 42, 214 88, 294 84" stroke={ink} strokeWidth="5" strokeLinecap="round" opacity="0.16" />
          <path d="M26 88 C 76 88, 92 34, 146 38 C 198 42, 214 88, 294 84" stroke={muted} strokeWidth="1.4" />
          <circle cx="176" cy="50" r="8" fill={muted} opacity="0.45" />
          <circle cx="222" cy="76" r="8" fill={crimson} />
          <text x="176" y="34" textAnchor="middle" fill={muted} fontSize="9.5">Your best</text>
          <text x="234" y="60" textAnchor="middle" fill={crimson} fontSize="9.5" fontWeight="600">You now</text>
          <text x="160" y="112" textAnchor="middle" fill={ink} fontSize="10" fontFamily="monospace">-0.4 s ahead of yourself</text>
        </>
      )}

      {id === 17 && (
        <>
          {/* The Hidden Shortcut */}
          <polyline points="36,88 94,88 94,32 182,32 182,88 228,88 228,54 276,54" stroke={ink} strokeWidth="2.2" fill="none" />
          <path d="M98 88 Q 168 62 224 54" stroke={crimson} strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="36" cy="88" r="5" fill={ink} />
          <circle cx="276" cy="54" r="6" fill={crimson} />
          <text x="138" y="22" textAnchor="middle" fill={muted} fontSize="9.5">Main road</text>
          <text x="158" y="108" textAnchor="middle" fill={crimson} fontSize="9.5" fontWeight="600">Subtle clue (-15% time)</text>
        </>
      )}

      {id === 18 && (
        <>
          {/* Tension and Release */}
          <line x1="34" y1="104" x2="290" y2="104" stroke={ink} strokeWidth="1.5" />
          <line x1="34" y1="104" x2="34" y2="20" stroke={ink} strokeWidth="1.5" />
          <path d="M36 96 C 64 90, 76 54, 96 56 C 114 58, 120 92, 136 92 C 158 92, 168 40, 192 42 C 212 44, 218 88, 234 88 C 254 88, 266 24, 286 24" stroke={crimson} strokeWidth="2.2" fill="none" />
          <text x="96" y="46" textAnchor="middle" fill={ink} fontSize="9.5">Fight</text>
          <text x="136" y="116" textAnchor="middle" fill={muted} fontSize="9">Breathe</text>
          <text x="192" y="32" textAnchor="middle" fill={ink} fontSize="9.5">Hard</text>
          <text x="234" y="116" textAnchor="middle" fill={muted} fontSize="9">Breathe</text>
          <text x="278" y="18" textAnchor="middle" fill={crimson} fontSize="9.5" fontWeight="600">Boss</text>
        </>
      )}

      {id === 19 && (
        <>
          {/* Tools That Open the World */}
          <polyline points="28,96 120,96 120,44 196,44 196,96 292,96" stroke={ink} strokeWidth="1.8" fill="none" />
          <text x="158" y="34" textAnchor="middle" fill={ink} fontSize="13" fontWeight="600">?</text>
          <circle cx="62" cy="84" r="6" fill={ink} />
          <text x="72" y="64" textAnchor="middle" fill={muted} fontSize="9">Hr 1: locked</text>
          <circle cx="256" cy="84" r="6" fill={crimson} />
          <path d="M254 74 Q 240 32 198 44" stroke={crimson} strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="252" y="28" textAnchor="middle" fill={crimson} fontSize="9.5" fontWeight="600">Hr 3: Hook</text>
        </>
      )}

      {id === 20 && (
        <>
          {/* Systems That Collide */}
          <circle cx="160" cy="28" r="17" fill={softCrimson} stroke={crimson} strokeWidth="1.8" />
          <circle cx="80" cy="68" r="17" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <circle cx="240" cy="68" r="17" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <circle cx="160" cy="102" r="17" fill={softStone} stroke={ink} strokeWidth="1.5" />
          <text x="160" y="32" textAnchor="middle" fill={crimson} fontSize="9.5" fontWeight="600">Fire</text>
          <text x="80" y="72" textAnchor="middle" fill={ink} fontSize="9.5">Grass</text>
          <text x="240" y="72" textAnchor="middle" fill={ink} fontSize="9.5">Wind</text>
          <text x="160" y="106" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="600">You</text>
          <line x1="144" y1="36" x2="96" y2="59" stroke={crimson} strokeWidth="1.6" />
          <line x1="224" y1="59" x2="176" y2="36" stroke={ink} strokeWidth="1.5" />
          <line x1="96" y1="77" x2="144" y2="96" stroke={ink} strokeWidth="1.5" />
          <line x1="176" y1="96" x2="224" y2="77" stroke={crimson} strokeWidth="1.6" />
        </>
      )}

      {id === 21 && (
        <>
          {/* The Win Streak */}
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={50 + i * 46} y={88 - i * 18} width="34" height={12 + i * 18} fill={i === 3 ? softCrimson : softStone} stroke={i === 3 ? crimson : ink} strokeWidth="1.5" />
          ))}
          <line x1="36" y1="100" x2="290" y2="100" stroke={ink} strokeWidth="1.5" />
          <path d="M228 40 Q 258 42 262 90" stroke={crimson} strokeWidth="1.6" strokeDasharray="4 3" />
          <polygon points="262,97 257,88 267,88" fill={crimson} />
          <text x="128" y="118" textAnchor="middle" fill={muted} fontSize="10">+0 → +3 boosters</text>
          <text x="262" y="118" textAnchor="middle" fill={crimson} fontSize="10" fontWeight="600">1 loss</text>
        </>
      )}

      {id === 22 && (
        <>
          {/* Stop Them Early */}
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${46 + i * 30} 66 l-10 -11 a6 6 0 0 1 10 -7 a6 6 0 0 1 10 7 z`} fill={i === 0 ? crimson : 'none'} stroke={i === 0 ? crimson : muted} strokeWidth="1.5" />
          ))}
          <line x1="190" y1="58" x2="212" y2="58" stroke={ink} strokeWidth="1.5" />
          <polygon points="220,58 211,53 211,63" fill={ink} />
          <rect x="228" y="42" width="66" height="32" rx="4" stroke={ink} strokeWidth="1.5" fill="#FFFFFF" />
          <text x="261" y="62" textAnchor="middle" fill={ink} fontSize="12" fontFamily="monospace">+1 20:30</text>
          <text x="106" y="96" textAnchor="middle" fill={crimson} fontSize="10" fontWeight="600">Losses only</text>
          <text x="261" y="96" textAnchor="middle" fill={muted} fontSize="10">Exact time</text>
        </>
      )}

      {id === 23 && (
        <>
          {/* Come Back Later */}
          <line x1="70" y1="20" x2="70" y2="106" stroke={ink} strokeWidth="1.5" />
          {[{ y: 26, w: 26, l: '2 min' }, { y: 54, w: 78, l: '20 min' }, { y: 82, w: 170, l: '8 h' }].map((r, i) => (
            <g key={r.l}>
              <rect x="70" y={r.y} width={r.w} height="18" fill={i === 2 ? softCrimson : softStone} stroke={i === 2 ? crimson : ink} strokeWidth="1.5" />
              <text x="62" y={r.y + 13} textAnchor="end" fill={i === 2 ? crimson : ink} fontSize="10">{r.l}</text>
            </g>
          ))}
          <text x="248" y="95" fill={crimson} fontSize="10" fontWeight="600">Waiting</text>
          <text x="248" y="107" fill={muted} fontSize="9">for you</text>
        </>
      )}

      {id === 24 && (
        <>
          {/* The Daily Streak */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g key={i}>
              <rect x={34 + i * 37} y="42" width="28" height="28" rx="4" fill={i === 4 ? softCrimson : softStone} stroke={i === 4 ? crimson : ink} strokeWidth="1.5" strokeDasharray={i === 4 ? '4 3' : undefined} />
              {i !== 4 && <polyline points={`${41 + i * 37},56 ${46 + i * 37},62 ${56 + i * 37},50`} stroke={ink} strokeWidth="1.8" />}
            </g>
          ))}
          <text x="196" y="60" textAnchor="middle" fill={crimson} fontSize="9" fontWeight="600">rest</text>
          <text x="48" y="90" textAnchor="middle" fill={muted} fontSize="10">Day 43</text>
          <text x="270" y="90" textAnchor="middle" fill={ink} fontSize="10" fontWeight="600">Day 48</text>
        </>
      )}

      {id === 25 && (
        <>
          {/* Revenge */}
          <circle cx="52" cy="62" r="14" fill={softStone} stroke={ink} strokeWidth="1.5" />
          <text x="52" y="66" textAnchor="middle" fill={ink} fontSize="10">Ana</text>
          <line x1="72" y1="62" x2="128" y2="62" stroke={crimson} strokeWidth="1.8" />
          <polygon points="136,62 127,57 127,67" fill={crimson} />
          <rect x="142" y="38" width="38" height="48" fill={softCrimson} stroke={crimson} strokeWidth="1.5" />
          <polyline points="162,38 155,54 168,64 158,86" stroke={crimson} strokeWidth="1.5" />
          <rect x="212" y="48" width="80" height="28" rx="14" fill={crimson} />
          <text x="252" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">Reply</text>
          <path d="M252 42 Q 152 2 58 42" stroke={crimson} strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="161" y="104" textAnchor="middle" fill={muted} fontSize="10">-5% at most</text>
        </>
      )}

      {id === 26 && (
        <>
          {/* The Empty Slot */}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={28 + i * 54} y="34" width="46" height="46" rx="4" fill={i === 2 ? softCrimson : '#FFFFFF'} stroke={i === 2 ? crimson : i === 4 ? muted : ink} strokeWidth="1.5" />
              {i < 4 && <circle cx={51 + i * 54} cy="57" r="12" fill={i === 2 ? crimson : ink} />}
              {i < 4 && i !== 2 && <circle cx={55 + i * 54} cy="54" r="2.5" fill="#FFFFFF" />}
            </g>
          ))}
          <text x="267" y="61" textAnchor="middle" fill={muted} fontSize="12" fontFamily="monospace">005</text>
          <text x="159" y="98" textAnchor="middle" fill={crimson} fontSize="10" fontWeight="600">Seen once</text>
          <text x="51" y="98" textAnchor="middle" fill={muted} fontSize="10">3 / 5</text>
        </>
      )}

      {id === 27 && (
        <>
          {/* Gone Tomorrow */}
          <rect x="44" y="28" width="66" height="54" rx="4" fill={softStone} stroke={ink} strokeWidth="1.5" />
          <rect x="128" y="28" width="66" height="54" rx="4" fill={softCrimson} stroke={crimson} strokeWidth="1.5" />
          <rect x="226" y="28" width="66" height="54" rx="4" fill="#FFFFFF" stroke={muted} strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="77" cy="55" r="12" stroke={ink} strokeWidth="1.5" />
          <circle cx="161" cy="55" r="14" stroke={crimson} strokeWidth="1.5" />
          <polyline points="161,46 161,55 168,59" stroke={crimson} strokeWidth="1.5" />
          <line x1="200" y1="55" x2="213" y2="55" stroke={crimson} strokeWidth="1.6" />
          <polygon points="221,55 212,50 212,60" fill={crimson} />
          <text x="77" y="100" textAnchor="middle" fill={muted} fontSize="10">Always</text>
          <text x="161" y="100" textAnchor="middle" fill={crimson} fontSize="10" fontWeight="600">05:12 left</text>
          <text x="259" y="100" textAnchor="middle" fill={muted} fontSize="10">May return</text>
        </>
      )}

      {id === 28 && (
        <>
          {/* The Prize Behind Glass */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x={66 + i * 38} y="26" width="30" height="28" rx="3" fill={i < 4 ? softStone : '#FFFFFF'} stroke={i < 4 ? ink : muted} strokeWidth="1.5" />
              <rect x={66 + i * 38} y="64" width="30" height="28" rx="3" fill={i < 4 ? softCrimson : '#FFFFFF'} stroke={i < 4 ? crimson : muted} strokeWidth="1.5" />
              {i < 4 && <polyline points={`${74 + i * 38},40 ${79 + i * 38},46 ${89 + i * 38},34`} stroke={ink} strokeWidth="1.6" />}
              {i < 4 && <rect x={76 + i * 38} y="77" width="10" height="8" fill={crimson} />}
              {i < 4 && <path d={`M${78 + i * 38} 77 v-3 a3 3 0 0 1 6 0 v3`} stroke={crimson} strokeWidth="1.4" />}
            </g>
          ))}
          <line x1="214" y1="16" x2="214" y2="100" stroke={ink} strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="56" y="44" textAnchor="end" fill={ink} fontSize="10">Free</text>
          <text x="56" y="82" textAnchor="end" fill={crimson} fontSize="10">Paid</text>
          <text x="214" y="114" textAnchor="middle" fill={muted} fontSize="10">One progress bar</text>
        </>
      )}

      {id === 29 && (
        <>
          {/* Don't Let Them Down */}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <circle cx={56 + i * 52} cy="28" r="9" fill={i === 4 ? 'none' : ink} stroke={i === 4 ? muted : ink} strokeWidth="1.5" strokeDasharray={i === 4 ? '3 2' : undefined} />
              {[0, 1].map((k) => (
                <rect key={k} x={43 + i * 52 + k * 15} y="44" width="11" height="11" fill={i === 4 ? 'none' : softStone} stroke={i === 4 ? muted : ink} strokeWidth="1.3" />
              ))}
            </g>
          ))}
          <text x="264" y="70" textAnchor="middle" fill={muted} fontSize="9">Away: fine</text>
          <rect x="44" y="82" width="232" height="14" rx="7" stroke={ink} strokeWidth="1.5" />
          <rect x="46" y="84" width="176" height="10" rx="5" fill={crimson} />
          <line x1="206" y1="78" x2="206" y2="100" stroke={ink} strokeWidth="1.6" />
          <text x="206" y="113" textAnchor="middle" fill={ink} fontSize="10">Goal reached at 70%</text>
        </>
      )}

      {id === 30 && (
        <>
          {/* The Name Above You */}
          {[{ y: 26, n: 'Ana 4,210', c: muted }, { y: 54, n: 'Leo 3,900', c: crimson }, { y: 96, n: 'You 3,350', c: muted }].map((r) => (
            <g key={r.n}>
              <line x1="36" y1={r.y} x2="284" y2={r.y} stroke={r.c} strokeWidth="1.5" strokeDasharray="5 4" />
              <text x="284" y={r.y - 5} textAnchor="end" fill={r.c} fontSize="10">{r.n}</text>
            </g>
          ))}
          <rect x="86" y="82" width="44" height="6" rx="3" fill={softStone} stroke={ink} strokeWidth="1.3" />
          <circle cx="108" cy="72" r="8" fill={crimson} />
          <path d="M118 62 Q 138 26 158 44" stroke={crimson} strokeWidth="1.6" strokeDasharray="4 3" />
          <polygon points="163,50 153,46 161,40" fill={crimson} />
        </>
      )}

      {id === 31 && (
        <>
          {/* A Pet That Needs You */}
          <path d="M50 92 V62 Q 50 36 82 36 Q 114 36 114 62 V92 Z" fill={ink} />
          <polygon points="52,52 52,24 70,38" fill={ink} />
          <polygon points="112,52 112,24 94,38" fill={ink} />
          <path d="M66 62 q5 -5 10 0 M88 62 q5 -5 10 0" stroke="#FFFFFF" strokeWidth="1.8" />
          {[{ l: 'Food', w: 30 }, { l: 'Sleep', w: 74 }, { l: 'Fun', w: 56 }, { l: 'Wash', w: 88 }].map((r, i) => (
            <g key={r.l}>
              <text x="174" y={38 + i * 19} textAnchor="end" fill={i === 0 ? crimson : ink} fontSize="10">{r.l}</text>
              <rect x="182" y={29 + i * 19} width="104" height="10" rx="5" stroke={i === 0 ? crimson : ink} strokeWidth="1.3" />
              <rect x="183.5" y={30.5 + i * 19} width={r.w} height="7" rx="3.5" fill={i === 0 ? crimson : muted} />
            </g>
          ))}
          <text x="82" y="110" textAnchor="middle" fill={muted} fontSize="10">Sleepy at worst</text>
        </>
      )}
    </svg>
  );
}
