import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Flame, Wind, Droplets, Sparkles, Shield, Zap } from 'lucide-react';
import type { Lang } from '../types';

interface LabProps {
  mechanicId: number;
  lang: Lang;
  smellMode: boolean;
}

function playTone(freq: number, dur = 0.08, type: OscillatorType = 'triangle') {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
    setTimeout(() => ctx.close().catch(() => {}), dur * 1000 + 80);
  } catch {
    // ignore autoplay restriction
  }
}

export function InteractiveLab({ mechanicId, lang, smellMode }: LabProps) {
  switch (mechanicId) {
    case 1: return <RiskRewardLab lang={lang} smellMode={smellMode} />;
    case 2: return <PressYourLuckLab lang={lang} smellMode={smellMode} />;
    case 3: return <ComboMeterLab lang={lang} smellMode={smellMode} />;
    case 4: return <PerfectTimingLab lang={lang} smellMode={smellMode} />;
    case 5: return <PickOneOfThreeLab lang={lang} smellMode={smellMode} />;
    case 6: return <SynergyLab lang={lang} smellMode={smellMode} />;
    case 7: return <HardCountersLab lang={lang} smellMode={smellMode} />;
    case 8: return <OneResourceLab lang={lang} smellMode={smellMode} />;
    case 9: return <TelegraphedDangerLab lang={lang} smellMode={smellMode} />;
    case 10: return <PowerSpikeLab lang={lang} smellMode={smellMode} />;
    case 11: return <ComebackLab lang={lang} smellMode={smellMode} />;
    case 12: return <ClosingSpaceLab lang={lang} smellMode={smellMode} />;
    case 13: return <SoCloseLab lang={lang} smellMode={smellMode} />;
    case 14: return <InstantRetryLab lang={lang} smellMode={smellMode} />;
    case 15: return <SurpriseRewardLab lang={lang} smellMode={smellMode} />;
    case 16: return <RaceGhostLab lang={lang} smellMode={smellMode} />;
    case 17: return <HiddenShortcutLab lang={lang} smellMode={smellMode} />;
    case 18: return <TensionReleaseLab lang={lang} smellMode={smellMode} />;
    case 19: return <ToolsOpenWorldLab lang={lang} smellMode={smellMode} />;
    case 20: return <SystemsCollideLab lang={lang} smellMode={smellMode} />;
    default: return null;
  }
}

/* #1 Risk and Reward */
function RiskRewardLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [coins, setCoins] = useState(0);
  const [runs, setRuns] = useState(0);
  const [log, setLog] = useState(lang === 'ko' ? '경로를 골라 완주해 보세요.' : 'Choose a route to run the stage.');
  const riskyReward = smellMode ? 30 : 3;

  const run = (route: 'safe' | 'risky') => {
    setRuns((r) => r + 1);
    if (route === 'safe') {
      setCoins((c) => c + 1);
      playTone(392);
      setLog(
        smellMode
          ? (lang === 'ko' ? '+1 코인. 위험 경로가 +30이라 안전 경로는 완전히 쓸모없습니다.' : '+1 coin. With risky paying +30, the safe route feels pointless.')
          : (lang === 'ko' ? '안전 완주 +1 코인. 느리지만 100% 통과했습니다.' : 'Safe finish +1 coin. Slow, steady, reliable.')
      );
    } else {
      const survived = Math.random() > 0.35;
      if (survived) {
        setCoins((c) => c + riskyReward);
        playTone(660, 0.12);
        setLog(lang === 'ko' ? `가시 돌파 성공 +${riskyReward} 코인` : `Cleared spikes +${riskyReward} coins`);
      } else {
        playTone(160, 0.14, 'sawtooth');
        setLog(lang === 'ko' ? '가시에 걸렸습니다. 보상 0 (예고된 위험)' : 'Hit the spikes. 0 coins (telegraphed risk)');
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-mono-code text-[#57534E]">
        <span className="tabular-nums">{lang === 'ko' ? `누적 코인: ${coins}` : `Total coins: ${coins}`}</span>
        <span className="tabular-nums">{lang === 'ko' ? `시도: ${runs}회` : `Runs: ${runs}`}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => run('safe')}
          className="p-3 rounded-lg border border-[#1C1917]/15 bg-white hover:bg-[#F3EFE7] text-left transition-colors cursor-pointer"
        >
          <div className="text-sm font-medium text-[#1C1917]">{lang === 'ko' ? '안전 다리' : 'Safe bridge'}</div>
          <div className="text-xs font-mono-code text-[#57534E] mt-1">100% · +1 coin</div>
        </button>
        <button
          onClick={() => run('risky')}
          className="p-3 rounded-lg border border-[#B91C1C]/40 bg-[#B91C1C]/5 hover:bg-[#B91C1C]/10 text-left transition-colors cursor-pointer"
        >
          <div className="text-sm font-medium text-[#B91C1C]">{lang === 'ko' ? '가시 지름길' : 'Spike shortcut'}</div>
          <div className="text-xs font-mono-code text-[#B91C1C] mt-1 tabular-nums">65% · +{riskyReward} coins</div>
        </button>
      </div>
      <p className="text-xs text-[#57534E] min-h-[1.25rem]">{log}</p>
    </div>
  );
}

/* #2 Press Your Luck */
function PressYourLuckLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [banked, setBanked] = useState(0);
  const [pot, setPot] = useState(0);
  const [step, setStep] = useState(0);
  const [msg, setMsg] = useState(lang === 'ko' ? '한 걸음 더 갈지, 지금 챙길지 선택하세요.' : 'Push for double or bank your pot.');
  const slipChance = Math.min(0.6, step * 0.12);

  const push = () => {
    const nextStep = step + 1;
    const nextPot = 10 * Math.pow(2, nextStep - 1);
    if (smellMode) {
      setBanked((b) => b + 10);
      playTone(350);
      setMsg(lang === 'ko' ? '자동 정산 +10. 잃을 위험이 없어 아무 긴장도 없습니다.' : 'Auto-banked +10. No stake left, no decision left.');
      return;
    }
    if (step > 0 && Math.random() < slipChance) {
      setPot(0);
      setStep(0);
      playTone(140, 0.18, 'sawtooth');
      setMsg(lang === 'ko' ? `미끄러졌습니다. 쌓아둔 ${pot}점을 전부 잃었습니다.` : `Busted. Lost the entire ${pot} unbanked pot.`);
    } else {
      setStep(nextStep);
      setPot(nextPot);
      playTone(330 * Math.pow(2, nextStep / 12));
      setMsg(lang === 'ko' ? `현재 판돈 ${nextPot}점 (다음 실패 확률 ${Math.round(Math.min(60, nextStep * 12))}%)` : `Unbanked pot: ${nextPot} (next slip risk ${Math.round(Math.min(60, nextStep * 12))}%)`);
    }
  };

  const bank = () => {
    if (pot === 0) return;
    setBanked((b) => b + pot);
    setMsg(lang === 'ko' ? `${pot}점을 안전하게 정산했습니다.` : `Banked ${pot} safely.`);
    setPot(0);
    setStep(0);
    playTone(587, 0.12);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-1.5 items-end h-20 pt-2">
        {[10, 20, 40, 80, 160].map((v, idx) => {
          const active = idx < step;
          const next = idx === step && !smellMode;
          return (
            <div key={v} className="flex flex-col items-center justify-end h-full">
              <span className={`text-[10px] font-mono-code tabular-nums mb-1 ${active ? 'text-[#B91C1C] font-semibold' : 'text-[#78716C]'}`}>{v}</span>
              <div
                style={{ height: `${22 + idx * 14}%` }}
                className={`w-full rounded-t border transition-colors ${
                  active ? 'bg-[#B91C1C] border-[#B91C1C]' : next ? 'bg-[#B91C1C]/12 border-[#B91C1C]/50 border-dashed' : 'bg-[#EFECE5] border-[#1C1917]/15'
                }`}
              />
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between text-xs font-mono-code tabular-nums">
        <span className="text-[#1C1917]">{lang === 'ko' ? `정산 완료: ${banked}` : `Banked: ${banked}`}</span>
        <span className="text-[#B91C1C] font-medium">{lang === 'ko' ? `미정산 판돈: ${pot}` : `At risk: ${pot}`}</span>
      </div>
      <div className="flex gap-2">
        <button onClick={push} className="flex-1 py-2 px-3 rounded-lg bg-[#1C1917] text-[#FAF8F4] text-xs font-medium hover:bg-[#292524] transition-colors cursor-pointer">
          {smellMode ? (lang === 'ko' ? '한 칸 진행 (자동 저장됨)' : 'Step (auto-banked)') : (lang === 'ko' ? '한 번 더 베팅' : 'Risk one more')}
        </button>
        <button
          onClick={bank}
          disabled={pot === 0 || smellMode}
          className="px-3 py-2 rounded-lg border border-[#1C1917]/20 text-xs font-medium text-[#1C1917] disabled:opacity-40 hover:bg-[#F3EFE7] transition-colors cursor-pointer"
        >
          {lang === 'ko' ? '지금 정산' : 'Bank now'}
        </button>
      </div>
      <p className="text-xs text-[#57534E]">{msg}</p>
    </div>
  );
}

/* #3 The Combo Meter */
function ComboMeterLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [combo, setCombo] = useState(0);
  const [timer, setTimer] = useState(0);
  const [lastMove, setLastMove] = useState<string>('');
  const [note, setNote] = useState(lang === 'ko' ? '서로 다른 기술을 번갈아 눌러 2초 안에 콤보를 이으세요.' : 'Alternate skills within 2.0s to build your combo.');

  useEffect(() => {
    if (timer <= 0) return;
    const id = window.setInterval(() => {
      setTimer((t) => {
        const next = Math.max(0, t - 0.05);
        if (next === 0) {
          setCombo(0);
          setLastMove('');
        }
        return next;
      });
    }, 50);
    return () => clearInterval(id);
  }, [timer > 0]);

  const strike = (move: string) => {
    const repeated = move === lastMove && combo > 0;
    if (smellMode) {
      const next = combo + 1;
      setCombo(next);
      setTimer(2.0);
      setLastMove(move);
      playTone(300, 0.06);
      setNote(lang === 'ko' ? '스멜: 똑같은 버튼만 연타해도 무한 콤보 + 음정 변화 없음.' : 'Smell: spamming one button keeps combo forever with flat audio.');
      return;
    }
    const next = repeated ? combo : combo + 1;
    setCombo(next);
    setLastMove(move);
    setTimer(repeated ? Math.min(timer + 0.3, 0.9) : 2.0);
    playTone(280 * Math.pow(2, Math.min(next, 12) / 12), 0.08);
    setNote(
      repeated
        ? (lang === 'ko' ? '같은 기술 반복: 배수 정체 및 타이머 단축' : 'Repeated move: multiplier stalled & shorter refill')
        : (lang === 'ko' ? `${move} 연결 성공 · x${next} (음정 상승)` : `${move} chained · x${next} (rising pitch)`)
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <span className="font-serif-editorial text-2xl font-medium tabular-nums text-[#B91C1C]">x{combo}</span>
        <span className="text-xs font-mono-code tabular-nums text-[#57534E]">{timer.toFixed(2)}s / 2.00s</span>
      </div>
      <div className="w-full h-2.5 bg-[#EFECE5] rounded overflow-hidden">
        <div className="h-full bg-[#B91C1C] transition-[width] duration-75" style={{ width: `${(timer / 2) * 100}%` }} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {['Slash', 'Launch', 'Dash'].map((m) => (
          <button
            key={m}
            onClick={() => strike(m)}
            className={`py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              lastMove === m && !smellMode
                ? 'border-[#1C1917]/15 bg-[#F3EFE7] text-[#78716C]'
                : 'border-[#1C1917]/20 bg-white text-[#1C1917] hover:bg-[#F3EFE7]'
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <p className="text-xs text-[#57534E]">{note}</p>
    </div>
  );
}

/* #4 Perfect Timing */
function PerfectTimingLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [pos, setPos] = useState(0);
  const [grade, setGrade] = useState<string>(lang === 'ko' ? '중앙 붉은 구간(100ms)에서 누르세요.' : 'Press when the bar hits the crimson zone.');
  const dirRef = useRef(1);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPos((p) => {
        let next = p + dirRef.current * dt * 115;
        if (next >= 100) { next = 100; dirRef.current = -1; }
        if (next <= 0) { next = 0; dirRef.current = 1; }
        return next;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const trigger = () => {
    const err = Math.abs(pos - 50);
    if (err <= 7) {
      playTone(880, 0.14);
      setGrade(lang === 'ko' ? 'PERFECT (3x 피해 · 100ms 성공)' : 'PERFECT (3x damage · inside 100ms)');
    } else if (err <= 22) {
      playTone(440, 0.08);
      setGrade(lang === 'ko' ? 'GOOD (1x 피해 · 기본 성공)' : 'GOOD (1x damage · solid hit)');
    } else {
      playTone(170, 0.1, 'sawtooth');
      setGrade(lang === 'ko' ? 'MISS (너무 빠르거나 늦음)' : 'MISS (early or late)');
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative h-10 rounded-lg border border-[#1C1917]/20 bg-[#EFECE5] overflow-hidden">
        {!smellMode && (
          <>
            <div className="absolute inset-y-0 left-[28%] right-[28%] bg-white border-x border-[#1C1917]/15" />
            <div className="absolute inset-y-0 left-[43%] right-[43%] bg-[#B91C1C]" />
          </>
        )}
        <div
          className="absolute top-0 bottom-0 w-1 bg-[#1C1917]"
          style={{ left: `calc(${pos}% - 2px)` }}
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <button onClick={trigger} className="px-4 py-2 rounded-lg bg-[#1C1917] text-[#FAF8F4] text-xs font-medium hover:bg-[#292524] transition-colors cursor-pointer">
          {lang === 'ko' ? '패링 입력' : 'Parry now'}
        </button>
        <span className="text-xs font-mono-code text-[#1C1917]">{grade}</span>
      </div>
      {smellMode && (
        <p className="text-xs text-[#B91C1C]">
          {lang === 'ko' ? '스멜 활성: 판정 구간 시각 큐가 숨겨져 감으로 찍어야 합니다.' : 'Smell active: visual cue hidden — players cannot time what they cannot see.'}
        </p>
      )}
    </div>
  );
}

/* #5 Pick One of Three */
function PickOneOfThreeLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [picked, setPicked] = useState<string[]>([]);
  const cards = smellMode
    ? [
        { id: 'op', title: 'God Blade', desc: '+500% DMG + Speed + Heal' },
        { id: 'w1', title: 'Tiny Boots', desc: '+2% walk speed' },
        { id: 'w2', title: 'Rust Coin', desc: '+1 copper per stage' }
      ]
    : [
        { id: 'dash', title: 'Blink Dash', desc: 'Pass through enemies, leave frost' },
        { id: 'crit', title: 'Glass Cannon', desc: '2.5x damage, -30% max HP' },
        { id: 'magnet', title: 'Greed Halo', desc: 'Pull coins globally, +1 gold/kill' }
      ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {cards.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              playTone(520);
              setPicked((p) => [...p.slice(-2), c.title]);
            }}
            className="p-2.5 rounded-lg border border-[#1C1917]/15 bg-white hover:border-[#B91C1C] text-left transition-colors cursor-pointer"
          >
            <div className="text-xs font-semibold text-[#1C1917]">{c.title}</div>
            <div className="text-[11px] text-[#57534E] mt-1 leading-snug">{c.desc}</div>
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between text-xs text-[#57534E]">
        <span>{lang === 'ko' ? `내 빌드: ${picked.length ? picked.join(' · ') : '아직 선택 전'}` : `Build: ${picked.length ? picked.join(' · ') : 'None yet'}`}</span>
        {picked.length > 0 && (
          <button onClick={() => setPicked([])} className="inline-flex items-center gap-1 text-[#B91C1C] cursor-pointer">
            <RotateCcw className="w-3 h-3" /> {lang === 'ko' ? '초기화' : 'Reset'}
          </button>
        )}
      </div>
    </div>
  );
}

/* #6 Synergy */
function SynergyLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [selected, setSelected] = useState<string[]>(['oil', 'fire']);
  const items = [
    { id: 'oil', label: 'Oil Flask', power: 10, tag: 'oil' },
    { id: 'fire', label: 'Torch', power: 15, tag: 'fire' },
    { id: 'wind', label: 'Bellows', power: 8, tag: 'wind' },
    { id: 'crit', label: 'Prism Lens', power: 12, tag: 'crit' }
  ];
  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    playTone(460);
  };
  const base = items.filter((i) => selected.includes(i.id)).reduce((s, i) => s + i.power, 0);
  let mult = 1;
  const triggers: string[] = [];
  if (!smellMode) {
    if (selected.includes('oil') && selected.includes('fire')) { mult *= 3.2; triggers.push('Oil × Fire (3.2×)'); }
    if (selected.includes('wind') && selected.includes('fire')) { mult *= 1.8; triggers.push('Wind × Fire (1.8×)'); }
    if (selected.includes('crit') && triggers.length > 0) { mult *= 1.5; triggers.push('Prism × Synergy (1.5×)'); }
  }
  const total = Math.round(base * mult);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {items.map((item) => {
          const on = selected.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => toggle(item.id)}
              className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                on ? 'border-[#B91C1C] bg-[#B91C1C]/8 text-[#1C1917]' : 'border-[#1C1917]/15 bg-white text-[#57534E]'
              }`}
            >
              <div className="text-xs font-medium">{item.label}</div>
              <div className="text-[11px] font-mono-code text-[#78716C]">+{item.power} · #{item.tag}</div>
            </button>
          );
        })}
      </div>
      <div className="flex items-baseline justify-between pt-2 border-t border-[#1C1917]/10">
        <div className="text-xs text-[#57534E]">
          {smellMode
            ? (lang === 'ko' ? '스멜: 시너지 배수가 거세되어 단순 합산만 출력됨' : 'Smell: fun-policed flat sum only')
            : triggers.length > 0 ? triggers.join(' · ') : (lang === 'ko' ? '태그 2개 이상 조합해 보세요' : 'Combine matching tags')}
        </div>
        <div className="font-serif-editorial text-2xl font-medium tabular-nums text-[#B91C1C]">{total}</div>
      </div>
    </div>
  );
}

/* #7 Hard Counters */
function HardCountersLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  type Unit = 'Fast' | 'Ranged' | 'Heavy';
  const [mine, setMine] = useState<Unit>('Fast');
  const [enemy, setEnemy] = useState<Unit>('Ranged');
  const beats: Record<Unit, Unit> = { Fast: 'Ranged', Ranged: 'Heavy', Heavy: 'Fast' };
  const mult = beats[mine] === enemy ? (smellMode ? 10 : 1.5) : beats[enemy] === mine ? (smellMode ? 0.05 : 0.7) : 1.0;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="text-[11px] font-mono-code text-[#78716C] mb-1.5">{lang === 'ko' ? '내 유닛' : 'Your unit'}</div>
          <div className="flex gap-1">
            {(['Fast', 'Ranged', 'Heavy'] as Unit[]).map((u) => (
              <button key={u} onClick={() => setMine(u)} className={`flex-1 py-1.5 rounded text-xs border cursor-pointer ${mine === u ? 'bg-[#1C1917] text-white border-[#1C1917]' : 'bg-white text-[#1C1917] border-[#1C1917]/15'}`}>{u}</button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-mono-code text-[#78716C] mb-1.5">{lang === 'ko' ? '적 유닛' : 'Enemy unit'}</div>
          <div className="flex gap-1">
            {(['Fast', 'Ranged', 'Heavy'] as Unit[]).map((u) => (
              <button key={u} onClick={() => setEnemy(u)} className={`flex-1 py-1.5 rounded text-xs border cursor-pointer ${enemy === u ? 'bg-[#B91C1C] text-white border-[#B91C1C]' : 'bg-white text-[#1C1917] border-[#1C1917]/15'}`}>{u}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs font-mono-code p-2.5 rounded bg-[#F3EFE7] tabular-nums">
        <span>{mine} vs {enemy}</span>
        <span className={mult > 1 ? 'text-[#166534] font-semibold' : mult < 1 ? 'text-[#B91C1C] font-semibold' : 'text-[#57534E]'}>
          {mult}x {smellMode && mult !== 1 ? (lang === 'ko' ? '(조작 전 승패 확정)' : '(decided before play)') : ''}
        </span>
      </div>
    </div>
  );
}

/* #8 One Resource, Two Uses */
function OneResourceLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [hp, setHp] = useState(55);
  const [boss, setBoss] = useState(100);
  const [soul, setSoul] = useState(40);

  useEffect(() => {
    if (!smellMode) return;
    const id = window.setInterval(() => setSoul((s) => Math.min(100, s + 8)), 600);
    return () => clearInterval(id);
  }, [smellMode]);

  const strike = () => {
    setSoul((s) => Math.min(100, s + 22));
    setBoss((b) => Math.max(0, b - 10));
    setHp((h) => Math.max(10, h - 8));
    playTone(360);
  };
  const heal = () => {
    if (soul < 65) return;
    setSoul((s) => s - 65);
    setHp((h) => Math.min(100, h + 30));
    playTone(540);
  };
  const spell = () => {
    if (soul < 65) return;
    setSoul((s) => s - 65);
    setBoss((b) => Math.max(0, b - 35));
    playTone(720);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2 text-xs font-mono-code tabular-nums">
        <div className="p-2 rounded bg-white border border-[#1C1917]/10">HP {hp}</div>
        <div className="p-2 rounded bg-[#B91C1C]/8 border border-[#B91C1C]/30 text-[#B91C1C] font-medium">Soul {soul}/100</div>
        <div className="p-2 rounded bg-white border border-[#1C1917]/10">Boss {boss}</div>
      </div>
      <div className="flex gap-2">
        <button onClick={strike} className="flex-1 py-2 rounded-lg bg-[#1C1917] text-white text-xs font-medium cursor-pointer">
          {lang === 'ko' ? '공격 (+22 Soul)' : 'Hit (+22 Soul)'}
        </button>
        <button onClick={heal} disabled={soul < 65} className="px-3 py-2 rounded-lg border border-[#1C1917]/20 text-xs disabled:opacity-35 cursor-pointer inline-flex items-center gap-1">
          <Shield className="w-3.5 h-3.5" /> Heal (-65)
        </button>
        <button onClick={spell} disabled={soul < 65} className="px-3 py-2 rounded-lg border border-[#B91C1C]/40 text-[#B91C1C] text-xs disabled:opacity-35 cursor-pointer inline-flex items-center gap-1">
          <Zap className="w-3.5 h-3.5" /> Spell (-65)
        </button>
      </div>
      <p className="text-xs text-[#57534E]">
        {smellMode
          ? (lang === 'ko' ? '스멜: 가만히 숨어만 있어도 Soul이 자동 충전됩니다.' : 'Smell: passive regen lets you hide and refill safely.')
          : (lang === 'ko' ? '공격으로 채운 65 Soul을 회복과 주문 중 하나에만 써야 합니다.' : 'Cost 65 out of 100 forces a hard choice between Heal and Spell.')}
      </p>
    </div>
  );
}

/* #9 Telegraphed Danger */
function TelegraphedDangerLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [phase, setPhase] = useState<'idle' | 'windup' | 'strike' | 'recover'>('idle');
  const [result, setResult] = useState(lang === 'ko' ? '공격 시작을 누르고 전조 뒤 회피/반격해 보세요.' : 'Trigger an enemy attack, dodge on wind-up, punish on recover.');

  const startAttack = () => {
    if (smellMode) {
      setPhase('strike');
      playTone(140, 0.14, 'sawtooth');
      setResult(lang === 'ko' ? '스멜: 전조 0초 즉발 타격. 보고 피할 방법이 없습니다.' : 'Smell: 0ms instant strike — impossible to react fairly.');
      setTimeout(() => setPhase('idle'), 300);
      return;
    }
    setPhase('windup');
    playTone(500, 0.06);
    setResult(lang === 'ko' ? '전조 0.6s (!): 지금 회피 준비' : 'Wind-up 0.6s (!): prepare dodge');
    setTimeout(() => {
      setPhase('strike');
      playTone(220, 0.08, 'sawtooth');
    }, 600);
    setTimeout(() => {
      setPhase('recover');
      setResult(lang === 'ko' ? '후딜레이 0.8s: 지금 반격 기회' : 'Recover 0.8s: punish window open');
    }, 750);
    setTimeout(() => setPhase('idle'), 1550);
  };

  const act = () => {
    if (phase === 'windup') {
      playTone(680, 0.1);
      setResult(lang === 'ko' ? '깔끔한 회피 성공' : 'Clean dodge');
    } else if (phase === 'recover') {
      playTone(820, 0.12);
      setResult(lang === 'ko' ? '후딜레이 반격 적중 (2x 피해)' : 'Punish counter landed (2x)');
    } else if (phase === 'strike') {
      playTone(150, 0.12, 'sawtooth');
      setResult(lang === 'ko' ? '피격됨 — 전조 끝난 뒤 너무 늦었습니다.' : 'Hit — reacted too late.');
    }
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono-code">
        {(['windup', 'strike', 'recover'] as const).map((p) => (
          <div key={p} className={`py-2.5 rounded border ${phase === p ? (p === 'strike' ? 'bg-[#B91C1C] text-white border-[#B91C1C]' : 'bg-[#1C1917] text-white border-[#1C1917]') : 'bg-white text-[#78716C] border-[#1C1917]/15'}`}>
            {p === 'windup' ? 'Wind-up 0.6s' : p === 'strike' ? 'Strike 0.1s' : 'Recover 0.8s'}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <button onClick={startAttack} disabled={phase !== 'idle'} className="px-3 py-2 rounded-lg bg-[#1C1917] text-white text-xs font-medium disabled:opacity-40 cursor-pointer">
          {lang === 'ko' ? '적 공격 발동' : 'Trigger attack'}
        </button>
        <button onClick={act} className="flex-1 py-2 rounded-lg border border-[#B91C1C]/40 text-[#B91C1C] text-xs font-medium hover:bg-[#B91C1C]/8 cursor-pointer">
          {lang === 'ko' ? '회피 / 반격' : 'Dodge / Punish'}
        </button>
      </div>
      <p className="text-xs text-[#57534E]">{result}</p>
    </div>
  );
}

/* #10 The Power Spike */
function PowerSpikeLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (left <= 0 || smellMode) return;
    const id = window.setInterval(() => setLeft((l) => Math.max(0, +(l - 0.1).toFixed(1))), 100);
    return () => clearInterval(id);
  }, [left > 0, smellMode]);

  const active = smellMode || left > 0;
  const warning = !smellMode && left > 0 && left <= 3;

  return (
    <div className="space-y-3">
      <div className={`p-3 rounded-lg border flex items-center justify-between transition-colors ${
        warning ? 'border-[#B91C1C] bg-[#B91C1C]/12' : active ? 'border-[#1C1917] bg-[#1C1917] text-white' : 'border-[#1C1917]/15 bg-white'
      }`}>
        <div className="text-xs font-medium">
          {smellMode
            ? (lang === 'ko' ? '상시 무적 상태 (대비·긴장감 0)' : 'Permanent God Mode (zero contrast)')
            : active
              ? (warning ? (lang === 'ko' ? '종료 임박 경고 (3초)' : 'Ending soon warning (3s)') : (lang === 'ko' ? '사냥꾼 모드: 적들이 도망칩니다' : 'Hunter mode: enemies flee'))
              : (lang === 'ko' ? '추격당하는 중 (평시 압박)' : 'Hunted state (baseline pressure)')}
        </div>
        <span className="font-mono-code text-xs tabular-nums">{smellMode ? '∞' : `${left.toFixed(1)}s`}</span>
      </div>
      <button
        onClick={() => { setLeft(10); playTone(740, 0.12); }}
        disabled={active}
        className="w-full py-2 rounded-lg bg-[#B91C1C] text-white text-xs font-medium disabled:opacity-40 cursor-pointer"
      >
        {lang === 'ko' ? '파워 펠릿 획득 (10초 역전)' : 'Grab power pellet (10s flip)'}
      </button>
    </div>
  );
}

/* #11 The Comeback */
function ComebackLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [gap, setGap] = useState(65);
  const item = gap > 55 ? 'Rocket' : gap > 30 ? 'Boost' : gap > 10 ? 'Shield' : 'Banana';
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-xs font-mono-code tabular-nums">
        <span>{lang === 'ko' ? `선두와의 격차: ${gap}%` : `Distance behind 1st: ${gap}%`}</span>
        <span className="text-[#B91C1C] font-semibold">{smellMode ? '1st speed -40% (Hidden)' : `Drop: ${item}`}</span>
      </div>
      <input type="range" min={0} max={100} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="w-full accent-[#B91C1C]" />
      <p className="text-xs text-[#57534E]">
        {smellMode
          ? (lang === 'ko' ? '스멜: 뒤처진 유저를 돕는 대신 1등 속도를 몰래 깎아 불공정함을 유발합니다.' : 'Smell: secretly throttling 1st place feels like cheating.')
          : (lang === 'ko' ? '격차가 10% 이내로 줄어들면 보정이 자연스럽게 사라집니다.' : 'Help fades smoothly once within 10% of the leader.')}
      </p>
    </div>
  );
}

/* #12 The Closing Space */
function ClosingSpaceLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [phase, setPhase] = useState(0);
  const radii = smellMode ? [46, 12, 6, 4, 2] : [46, 36, 26, 17, 10];
  const dps = [1, 2, 5, 8, 12];
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 110 110" className="w-24 h-24 shrink-0">
        <rect x="4" y="4" width="102" height="102" rx="8" fill="#F3EFE7" stroke="#1C1917" strokeOpacity="0.15" />
        <circle cx="55" cy="55" r={radii[phase]} fill="rgba(185,28,28,0.09)" stroke="#B91C1C" strokeWidth="1.8" />
        {phase < 4 && (
          <circle cx="55" cy="55" r={radii[phase + 1]} fill="none" stroke="#1C1917" strokeDasharray="3 3" strokeOpacity="0.5" />
        )}
      </svg>
      <div className="space-y-2 flex-1">
        <div className="text-xs font-mono-code tabular-nums">
          Phase {phase + 1}/5 · Outside DPS: {dps[phase]}
        </div>
        <button
          onClick={() => setPhase((p) => (p + 1) % 5)}
          className="px-3 py-1.5 rounded-lg bg-[#1C1917] text-white text-xs font-medium cursor-pointer"
        >
          {lang === 'ko' ? '다음 안전 구역 수축' : 'Advance storm phase'}
        </button>
        <p className="text-xs text-[#57534E]">
          {smellMode
            ? (lang === 'ko' ? '스멜: 2단계부터 너무 급격히 닫혀 교전 전에 구역사합니다.' : 'Smell: shrinks faster than players can run.')
            : (lang === 'ko' ? '점선으로 다음 원을 30초 미리 예고합니다.' : 'Dashed circle announces the next safe zone 30s early.')}
        </p>
      </div>
    </div>
  );
}

/* #13 So Close */
function SoCloseLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [actual, setActual] = useState(91);
  const shown = smellMode ? 98 : actual;
  const best = 86;
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-xs font-mono-code tabular-nums">
        <span>{lang === 'ko' ? `실제 진행률: ${actual}%` : `Actual progress: ${actual}%`}</span>
        <span className="text-[#B91C1C] font-semibold">{lang === 'ko' ? `화면 표시: ${shown}%` : `Displayed: ${shown}%`}</span>
      </div>
      <div className="relative h-6 rounded border border-[#1C1917]/20 bg-white overflow-hidden">
        <div className="h-full bg-[#B91C1C] transition-[width] duration-150" style={{ width: `${shown}%` }} />
        <div className="absolute top-0 bottom-0 w-0.5 bg-[#1C1917]" style={{ left: `${best}%` }} title="PB" />
      </div>
      <div className="flex items-center gap-2">
        <input type="range" min={15} max={99} value={actual} onChange={(e) => setActual(Number(e.target.value))} className="flex-1 accent-[#B91C1C]" />
        <span className="text-[11px] font-mono-code text-[#57534E]">PB {best}%</span>
      </div>
      {smellMode && (
        <p className="text-xs text-[#B91C1C]">
          {lang === 'ko' ? '스멜: 20%에서 죽어도 98%로 속여 표시합니다. 신뢰가 무너집니다.' : 'Smell: fakes 98% even on a 20% loss — players catch on instantly.'}
        </p>
      )}
    </div>
  );
}

/* #14 Instant Retry */
function InstantRetryLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [status, setStatus] = useState<'ready' | 'waiting'>('ready');
  const [tries, setTries] = useState(0);
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);

  const retry = () => {
    const start = performance.now();
    const delay = smellMode ? 2600 : 220;
    setStatus('waiting');
    setTimeout(() => {
      setTries((t) => t + 1);
      setElapsedMs(Math.round(performance.now() - start));
      setStatus('ready');
      playTone(smellMode ? 220 : 620, 0.08);
    }, delay);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-mono-code tabular-nums">
        <span>{lang === 'ko' ? `재도전 횟수: ${tries}` : `Retries: ${tries}`}</span>
        <span className={elapsedMs && elapsedMs > 1000 ? 'text-[#B91C1C] font-semibold' : 'text-[#166534] font-semibold'}>
          {elapsedMs ? `${elapsedMs} ms` : (smellMode ? '2,600 ms (Slow)' : '< 300 ms')}
        </span>
      </div>
      <button
        onClick={retry}
        disabled={status === 'waiting'}
        className="w-full py-2.5 rounded-lg bg-[#1C1917] text-white text-xs font-medium disabled:opacity-50 cursor-pointer"
      >
        {status === 'waiting'
          ? (smellMode ? (lang === 'ko' ? '스킵 불가 사망 연출 + 씬 재로딩 중...' : 'Unskippable death anim + reloading scene...') : (lang === 'ko' ? '메모리 리셋 중...' : 'Resetting in memory...'))
          : (lang === 'ko' ? '실패 후 즉시 재시작 테스트' : 'Simulate fail -> retry')}
      </button>
    </div>
  );
}

/* #15 The Surprise Reward */
function SurpriseRewardLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [pity, setPity] = useState(0);
  const [last, setLast] = useState<string>(lang === 'ko' ? '상자를 열어보세요 (5% 대박 · 30회 천장).' : 'Open a chest (5% jackpot · 30 pity).');

  const open = () => {
    if (smellMode) {
      playTone(170, 0.1, 'sawtooth');
      setLast(lang === 'ko' ? '스멜: 빈 상자 (꽝) 또는 유료 열쇠 결제창이 떴습니다.' : 'Smell: empty chest or real-money paywall key.');
      return;
    }
    const nextPity = pity + 1;
    const hit = nextPity >= 30 || Math.random() < 0.12;
    if (hit) {
      setPity(0);
      playTone(880, 0.18);
      setLast(lang === 'ko' ? 'JACKPOT: 희귀 업그레이드 5개 획득' : 'JACKPOT: 5x rare upgrades dropped');
    } else {
      setPity(nextPity);
      playTone(440, 0.08);
      setLast(lang === 'ko' ? `소소한 보상 +1 획득 (천장까지 ${30 - nextPity}회)` : `Small reward +1 (${30 - nextPity} until guaranteed jackpot)`);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-mono-code tabular-nums">
        <span>{lang === 'ko' ? `천장 카운터: ${pity}/30` : `Pity: ${pity}/30`}</span>
        <span>{smellMode ? 'Empty / IAP' : '0% Empty'}</span>
      </div>
      <button onClick={open} className="w-full py-2 rounded-lg bg-[#B91C1C] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer">
        <Sparkles className="w-3.5 h-3.5" /> {lang === 'ko' ? '전리품 상자 열기' : 'Open earned chest'}
      </button>
      <p className="text-xs text-[#57534E]">{last}</p>
    </div>
  );
}

/* #16 Race Your Ghost */
function RaceGhostLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [you, setYou] = useState(0);
  const [pb, setPb] = useState(14);
  const rival = smellMode ? 45 : pb;
  const delta = ((you - rival) * 0.12).toFixed(2);

  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <div className="flex justify-between text-[11px] font-mono-code text-[#78716C]">
          <span>{smellMode ? 'World Record Ghost' : 'Your Personal Best Ghost'}</span>
          <span className="tabular-nums">{rival} taps</span>
        </div>
        <div className="h-2 rounded bg-[#EFECE5] overflow-hidden">
          <div className="h-full bg-[#78716C]/50" style={{ width: `${Math.min(100, (rival / 45) * 100)}%` }} />
        </div>
        <div className="flex justify-between text-[11px] font-mono-code text-[#B91C1C] font-medium">
          <span>You, now</span>
          <span className="tabular-nums">{Number(delta) >= 0 ? `+${delta}s ahead` : `${delta}s behind`}</span>
        </div>
        <div className="h-2 rounded bg-[#EFECE5] overflow-hidden">
          <div className="h-full bg-[#B91C1C] transition-[width] duration-75" style={{ width: `${Math.min(100, (you / 45) * 100)}%` }} />
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => { setYou((y) => y + 2); playTone(520); }} className="flex-1 py-2 rounded-lg bg-[#1C1917] text-white text-xs font-medium cursor-pointer">
          {lang === 'ko' ? '가속 탭 (+2)' : 'Sprint tap (+2)'}
        </button>
        <button onClick={() => { if (you > pb) setPb(you); setYou(0); }} className="px-3 py-2 rounded-lg border border-[#1C1917]/20 text-xs cursor-pointer">
          {lang === 'ko' ? '기록 저장' : 'Save PB'}
        </button>
      </div>
    </div>
  );
}

/* #17 The Hidden Shortcut */
function HiddenShortcutLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [found, setFound] = useState(false);
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-5 gap-1.5">
        {Array.from({ length: 10 }, (_, idx) => {
          const isSecret = idx === 6;
          return (
            <button
              key={idx}
              onClick={() => {
                if (isSecret) { setFound(true); playTone(760, 0.14); }
                else playTone(260, 0.05);
              }}
              className={`h-10 rounded border text-[11px] font-mono-code transition-colors cursor-pointer ${
                isSecret && found
                  ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                  : isSecret && !smellMode
                    ? 'bg-[#F3EFE7] border-[#B91C1C]/45 border-dashed text-[#B91C1C]'
                    : 'bg-white border-[#1C1917]/15 text-[#78716C]'
              }`}
            >
              {isSecret && found ? '-15%' : isSecret && !smellMode ? '//' : idx + 1}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-[#57534E]">
        {found
          ? (lang === 'ko' ? '균열 지름길 발견. 스테이지 시간 15% 단축.' : 'Shortcut found. Saved 15% level time.')
          : smellMode
            ? (lang === 'ko' ? '스멜: 시각 단서가 전혀 없어 모든 벽을 무작정 찍어야 합니다.' : 'Smell: zero visual clue — indistinguishable from normal walls.')
            : (lang === 'ko' ? '미세한 점선 균열(//)을 찾아 클릭해 보세요.' : 'Spot the subtle cracked seam (//) and click it.')}
      </p>
    </div>
  );
}

/* #18 Tension and Release */
function TensionReleaseLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [step, setStep] = useState(0);
  const beats = smellMode
    ? [
        { name: 'Wave 1', level: 95, calm: false },
        { name: 'Wave 2', level: 96, calm: false },
        { name: 'Wave 3', level: 98, calm: false },
        { name: 'Wave 4', level: 99, calm: false },
        { name: 'Boss', level: 100, calm: false }
      ]
    : [
        { name: 'Fight', level: 55, calm: false },
        { name: 'Breathe 25s', level: 18, calm: true },
        { name: 'Hard Wave', level: 78, calm: false },
        { name: 'Breathe 25s', level: 22, calm: true },
        { name: 'Boss', level: 98, calm: false }
      ];
  const cur = beats[step];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-5 gap-1.5 items-end h-16">
        {beats.map((b, i) => (
          <button
            key={b.name + i}
            onClick={() => setStep(i)}
            style={{ height: `${b.level}%` }}
            className={`rounded-t border text-[10px] font-mono-code cursor-pointer transition-colors ${
              i === step ? 'bg-[#B91C1C] border-[#B91C1C] text-white' : b.calm ? 'bg-[#EFECE5] border-[#1C1917]/15 text-[#78716C]' : 'bg-[#1C1917]/15 border-[#1C1917]/25 text-[#1C1917]'
            }`}
            title={b.name}
          />
        ))}
      </div>
      <div className="flex items-center justify-between text-xs font-mono-code">
        <span>{cur.name}</span>
        <span className="text-[#57534E]">{smellMode ? (lang === 'ko' ? '피로도 누적 · 둔감화' : 'Constant noise · fatigued') : (cur.calm ? (lang === 'ko' ? '이완 · 긴장 리셋' : 'Rest valley · resets contrast') : (lang === 'ko' ? `긴장 강도 ${cur.level}%` : `Peak tension ${cur.level}%`))}</span>
      </div>
    </div>
  );
}

/* #19 Tools That Open the World */
function ToolsOpenWorldLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [hasTool, setHasTool] = useState(false);
  const [usesLeft, setUsesLeft] = useState(1);

  const toggleTool = () => {
    setHasTool(true);
    setUsesLeft(1);
    playTone(620);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2 text-xs">
        {['Chasm A', 'Roof B', 'Combat Gap'].map((spot, idx) => {
          const open = hasTool && (!smellMode || (idx === 0 && usesLeft > 0));
          return (
            <div key={spot} className={`p-2 rounded border text-center ${open ? 'border-[#166534]/40 bg-[#166534]/8 text-[#166534]' : 'border-[#1C1917]/15 bg-white text-[#78716C]'}`}>
              <div className="font-medium">{spot}</div>
              <div className="text-[10px] font-mono-code mt-0.5">{open ? 'Open' : 'Locked'}</div>
            </div>
          );
        })}
      </div>
      <button onClick={toggleTool} className="w-full py-2 rounded-lg bg-[#1C1917] text-white text-xs font-medium cursor-pointer">
        {smellMode
          ? (lang === 'ko' ? '1회용 녹슨 열쇠 획득 (문 A 하나만 열림)' : 'Pick up single-door rust key (opens A only)')
          : (lang === 'ko' ? '갈고리(Grappling Hook) 획득 — 3곳 + 전투 개방' : 'Acquire Grappling Hook — opens all 3 + combat')}
      </button>
    </div>
  );
}

/* #20 Systems That Collide */
function SystemsCollideLab({ lang, smellMode }: { lang: Lang; smellMode: boolean }) {
  const [grass, setGrass] = useState(true);
  const [fire, setFire] = useState(false);
  const [wind, setWind] = useState(false);
  const [water, setWater] = useState(false);

  const updraft = !smellMode && grass && fire && !water;
  const spread = !smellMode && fire && wind && !water;
  const glideLift = updraft && wind;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => { setFire((f) => !f); setWater(false); playTone(480); }}
          className={`py-2 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer ${fire && !water ? 'bg-[#B91C1C] text-white border-[#B91C1C]' : 'bg-white border-[#1C1917]/15 text-[#1C1917]'}`}
        >
          <Flame className="w-3.5 h-3.5" /> Fire
        </button>
        <button
          onClick={() => { setWind((w) => !w); playTone(560); }}
          className={`py-2 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer ${wind ? 'bg-[#1C1917] text-white border-[#1C1917]' : 'bg-white border-[#1C1917]/15 text-[#1C1917]'}`}
        >
          <Wind className="w-3.5 h-3.5" /> Wind
        </button>
        <button
          onClick={() => { setWater((w) => !w); if (!water) setFire(false); setGrass(true); playTone(320); }}
          className={`py-2 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer ${water ? 'bg-[#166534] text-white border-[#166534]' : 'bg-white border-[#1C1917]/15 text-[#1C1917]'}`}
        >
          <Droplets className="w-3.5 h-3.5" /> Water
        </button>
      </div>
      <div className="p-2.5 rounded-lg bg-[#F3EFE7] text-xs font-mono-code text-[#1C1917] space-y-1">
        {smellMode ? (
          <div className="text-[#B91C1C]">{lang === 'ko' ? '스멜: 규칙이 단절되어 불·풀·바람이 서로 반응하지 않습니다.' : 'Smell: scripted rails block fire, grass, and wind interactions.'}</div>
        ) : (
          <>
            <div>Grass + Fire → {updraft ? 'Updraft active (Glide lift)' : 'Idle'}</div>
            <div>Wind + Fire → {spread ? 'Wildfire spreading' : 'Idle'}</div>
            {glideLift && <div className="text-[#B91C1C] font-semibold">Emergent combo: Glider boost over cliff</div>}
          </>
        )}
      </div>
    </div>
  );
}
