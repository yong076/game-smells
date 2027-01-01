import { useState } from 'react';
import type { ReactNode } from 'react';
import type { Lang } from '../types';
import { playTone } from '../lib/playTone';

interface LabProps {
  lang: Lang;
  smellMode: boolean;
}

/** Labs for the retention-social category (#21–#31). */
export function RetentionLab({ mechanicId, ...props }: LabProps & { mechanicId: number }) {
  switch (mechanicId) {
    case 21: return <WinStreakLab {...props} />;
    case 22: return <HeartsLab {...props} />;
    case 23: return <ComeBackLaterLab {...props} />;
    case 24: return <DailyStreakLab {...props} />;
    case 25: return <RevengeLab {...props} />;
    case 26: return <EmptySlotLab {...props} />;
    case 27: return <RotatingShopLab {...props} />;
    case 28: return <SeasonTrackLab {...props} />;
    case 29: return <TeamEventLab {...props} />;
    case 30: return <NextRivalLab {...props} />;
    case 31: return <PetLab {...props} />;
    default: return null;
  }
}

function Btn({ onClick, children, primary = false, disabled = false }: { onClick: () => void; children: ReactNode; primary?: boolean; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`min-h-10 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
        disabled
          ? 'border-[#1C1917]/10 bg-[#F3EFE7] text-[#78716C] cursor-not-allowed'
          : primary
            ? 'border-[#1C1917] bg-[#1C1917] text-white hover:bg-[#292524] cursor-pointer'
            : 'border-[#1C1917]/15 bg-white text-[#1C1917] hover:bg-[#F3EFE7] cursor-pointer'
      }`}
    >
      {children}
    </button>
  );
}

function Stats({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-[#57534E] tabular-nums">
      {items.map((t, i) => <span key={i}>{t}</span>)}
    </div>
  );
}

function Log({ children, bad = false }: { children: ReactNode; bad?: boolean }) {
  return <p role="status" className={`text-xs leading-relaxed min-h-10 ${bad ? 'text-[#B91C1C]' : 'text-[#57534E]'}`}>{children}</p>;
}

function Bar({ value, mark }: { value: number; mark?: number }) {
  return (
    <div className="relative h-3 rounded-full bg-[#EFECE5]">
      <div className="h-full rounded-full bg-[#B91C1C] transition-[width] duration-300" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      {mark !== undefined && <div className="absolute -top-1 h-5 w-0.5 bg-[#1C1917]" style={{ left: `${mark}%` }} />}
    </div>
  );
}

/* #21 The Win Streak */
function WinStreakLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const [streak, setStreak] = useState(0);
  const [log, setLog] = useState(ko ? '이기거나 져 보면서 다음 판 확률을 확인하세요.' : 'Win or lose, then watch the next level.');
  const [bad, setBad] = useState(false);
  const tier = Math.min(streak, 3);
  const clear = smellMode ? [5, 25, 50, 70][tier] : [60, 65, 70, 75][tier];
  const end = (won: boolean) => {
    setStreak(won ? streak + 1 : 0);
    setBad(!won && smellMode);
    playTone(won ? 440 + tier * 80 : 180);
    if (won) setLog(ko ? `${streak + 1}연승. 다음 판은 부스터 ${Math.min(streak + 1, 3)}개로 시작합니다.` : `${streak + 1} in a row. Next level starts with ${Math.min(streak + 1, 3)} booster(s).`);
    else setLog(smellMode
      ? (ko ? '연승이 끊기자 클리어 확률이 5%로 떨어졌습니다. 사실상 막혔습니다.' : 'Streak gone, and the clear rate falls to 5%. The climb is over.')
      : (ko ? '연승은 끊겼지만 여전히 60% 확률로 깰 수 있습니다.' : 'The streak is gone, but the level is still a fair 60%.'));
  };
  return (
    <div className="space-y-4">
      <Stats items={[ko ? `연승 ${streak}` : `Streak ${streak}`, ko ? `시작 부스터 ${tier}/3` : `Boosters ${tier}/3`, ko ? `클리어 확률 ${clear}%` : `Clear rate ${clear}%`]} />
      <Bar value={clear} />
      <div className="grid grid-cols-2 gap-2">
        <Btn primary onClick={() => end(true)}>{ko ? '이기기' : 'Win'}</Btn>
        <Btn onClick={() => end(false)}>{ko ? '지기' : 'Lose'}</Btn>
      </div>
      <Log bad={bad}>{log}</Log>
    </div>
  );
}

/* #22 Stop Them Early */
function HeartsLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const max = smellMode ? 2 : 5;
  const [hearts, setHearts] = useState(max);
  const [played, setPlayed] = useState(0);
  const play = (won: boolean) => {
    setPlayed(played + 1);
    if (smellMode || !won) setHearts(hearts - 1);
    playTone(won ? 520 : 200);
  };
  const empty = hearts === 0;
  return (
    <div className="space-y-4">
      <Stats items={[ko ? `하트 ${hearts}/${max}` : `Hearts ${hearts}/${max}`, ko ? `플레이 ${played}판` : `${played} played`, smellMode ? (ko ? '첫 방문' : 'First visit') : (ko ? '4번째 방문' : 'Visit 4')]} />
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: max }, (_, i) => (
          <span key={i} className={`h-4 flex-1 rounded ${i < hearts ? 'bg-[#B91C1C]' : 'bg-[#EFECE5]'}`} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Btn primary disabled={empty} onClick={() => play(true)}>{ko ? '이기기' : 'Win'}</Btn>
        <Btn disabled={empty} onClick={() => play(false)}>{ko ? '지기' : 'Lose'}</Btn>
        <Btn disabled={hearts === max} onClick={() => { setHearts(hearts + 1); playTone(600); }}>{ko ? '30분 뒤' : '+30 min'}</Btn>
      </div>
      <Log bad={empty && smellMode}>
        {empty
          ? smellMode
            ? (ko ? '첫 방문 두 판 만에 막혔습니다. 이겨도 하트가 줄고, 돌아올 이유는 아직 없습니다.' : 'Locked out after two levels on day one. Even wins cost a heart.')
            : (ko ? '하트를 다 썼습니다. 다음 하트는 30분 뒤에 차고, 연습 모드는 계속 열려 있습니다.' : 'Out of hearts. Next one in 30 minutes; practice mode stays open.')
          : (ko ? (smellMode ? '이겨도 하트가 줄어듭니다.' : '이기는 동안에는 하트가 줄지 않습니다.') : (smellMode ? 'Winning costs a heart too.' : 'Winning never costs a heart.'))}
      </Log>
    </div>
  );
}

/* #23 Come Back Later */
function ComeBackLaterLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const jobs = [
    { min: 2, pay: 5, label: ko ? '2분' : '2 min' },
    { min: 20, pay: 30, label: ko ? '20분' : '20 min' },
    { min: 480, pay: 200, label: ko ? '8시간' : '8 h' }
  ];
  const [job, setJob] = useState<number | null>(null);
  const [coins, setCoins] = useState(0);
  const [log, setLog] = useState(ko ? '나가기 전에 시작할 작업을 고르세요.' : 'Pick a job before you leave.');
  const [bad, setBad] = useState(false);
  const back = (late: boolean) => {
    if (job === null) return;
    const withered = late && smellMode;
    const pay = withered ? 0 : jobs[job].pay;
    setCoins(coins + pay);
    setJob(null);
    setBad(withered);
    playTone(withered ? 150 : 620);
    setLog(withered
      ? (ko ? '하루 늦었더니 전부 시들었습니다. 돌아온 사람이 벌을 받았습니다.' : 'A day late and everything withered. Returning was punished.')
      : late
        ? (ko ? `하루 늦었지만 그대로 기다리고 있었습니다. +${pay}` : `A day late, and it was still waiting. +${pay}`)
        : (ko ? `제시간에 완성됐습니다. +${pay}` : `Ready on time. +${pay}`));
  };
  return (
    <div className="space-y-4">
      <Stats items={[ko ? `코인 ${coins}` : `Coins ${coins}`, job === null ? (ko ? '진행 중인 작업 없음' : 'No job running') : (ko ? `${jobs[job].label} 작업 진행 중` : `${jobs[job].label} job running`)]} />
      <div className="grid grid-cols-3 gap-2">
        {jobs.map((j, i) => <Btn key={j.min} primary={job === i} disabled={job !== null && job !== i} onClick={() => { setJob(i); playTone(400); }}>{j.label} · +{j.pay}</Btn>)}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Btn disabled={job === null} onClick={() => back(false)}>{ko ? '제시간에 복귀' : 'Return on time'}</Btn>
        <Btn disabled={job === null} onClick={() => back(true)}>{ko ? '하루 늦게 복귀' : 'Return a day late'}</Btn>
      </div>
      <Log bad={bad}>{log}</Log>
    </div>
  );
}

/* #24 The Daily Streak */
function DailyStreakLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const [s, setS] = useState({ day: 46, best: 46, rest: smellMode ? 0 : 1 });
  const [log, setLog] = useState(ko ? '46일째 이어 왔습니다. 하루를 놓쳐 보세요.' : 'You are on day 46. Try missing a day.');
  const [bad, setBad] = useState(false);
  const play = () => {
    const day = s.day + 1;
    const earned = !smellMode && day % 7 === 0 && s.rest < 2;
    setS({ day, best: Math.max(s.best, day), rest: s.rest + (earned ? 1 : 0) });
    setBad(false);
    playTone(520);
    setLog(earned ? (ko ? `${day}일째. 무료 휴식권을 하나 받았습니다.` : `Day ${day}. You earned a free rest day.`) : (ko ? `${day}일째 기록했습니다.` : `Day ${day} recorded.`));
  };
  const miss = () => {
    if (s.rest > 0) {
      setS({ ...s, rest: s.rest - 1 });
      setBad(false);
      playTone(360);
      setLog(ko ? `휴식권을 자동으로 썼습니다. ${s.day}일 기록은 그대로입니다.` : `A rest day covered it. Your ${s.day}-day streak is safe.`);
    } else {
      setS({ ...s, day: 0 });
      setBad(smellMode);
      playTone(150);
      setLog(smellMode
        ? (ko ? `하루 놓쳤더니 ${s.day}일이 0이 됐습니다. 많은 사람이 여기서 떠납니다.` : `One missed day turned ${s.day} into 0. Many players leave here.`)
        : (ko ? `휴식권까지 모두 써서 새로 시작합니다. 최고 기록 ${s.best}일은 남아 있습니다.` : `No rest days left, so a new streak begins. Your best of ${s.best} stays.`));
    }
  };
  return (
    <div className="space-y-4">
      <Stats items={smellMode
        ? [ko ? '휴식권 없음' : 'No rest days']
        : [ko ? `최고 ${s.best}일` : `Best ${s.best}`, ko ? `남은 휴식권 ${s.rest}` : `Rest days ${s.rest}`]} />
      <div className="text-center font-serif-editorial text-4xl font-medium tabular-nums text-[#1C1917]">{ko ? `${s.day}일` : `Day ${s.day}`}</div>
      <div className="grid grid-cols-2 gap-2">
        <Btn primary onClick={play}>{ko ? '오늘 과제 하기' : 'Play today'}</Btn>
        <Btn onClick={miss}>{ko ? '하루 놓치기' : 'Miss a day'}</Btn>
      </div>
      <Log bad={bad}>{log}</Log>
    </div>
  );
}

/* #25 Revenge */
function RevengeLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const [coins, setCoins] = useState(1000);
  const [shields, setShields] = useState(smellMode ? 0 : 1);
  const [canReply, setCanReply] = useState(false);
  const [log, setLog] = useState(ko ? '아나가 내 마을을 노리고 있습니다.' : 'Ana is looking at your town.');
  const [bad, setBad] = useState(false);
  const attack = () => {
    if (shields > 0) {
      setShields(shields - 1);
      playTone(500);
      setLog(ko ? '방패가 아나의 공격을 막았습니다.' : 'Your shield blocked Ana.');
      return;
    }
    const loss = Math.floor(coins * (smellMode ? 0.8 : 0.05));
    setCoins(coins - loss);
    setCanReply(!smellMode);
    setBad(smellMode);
    playTone(170);
    setLog(smellMode
      ? (ko ? `누군가에게 ${loss}코인을 빼앗겼습니다. 누군지도 모르고 복구도 막막합니다.` : `Someone took ${loss} coins. No name, and no realistic way back.`)
      : (ko ? `아나가 건물 하나를 공격했습니다. -${loss}코인. 바로 되갚을 수 있습니다.` : `Ana hit one building. -${loss} coins. You can answer now.`));
  };
  return (
    <div className="space-y-4">
      <Stats items={[ko ? `코인 ${coins}` : `Coins ${coins}`, ko ? `방패 ${shields}` : `Shields ${shields}`]} />
      <Bar value={coins / 10} />
      <div className="grid grid-cols-2 gap-2">
        <Btn onClick={attack} disabled={coins < 20 || canReply}>{ko ? '공격받기' : 'Get attacked'}</Btn>
        <Btn primary disabled={!canReply} onClick={() => { setCoins(coins + 40); setCanReply(false); playTone(660); setLog(ko ? '아나에게 되갚고 40코인을 얻었습니다. 아나는 24시간 동안 내 마을을 다시 공격할 수 없습니다.' : 'You answered Ana and won 40 coins. Ana cannot hit you again for 24 hours.'); }}>
          {ko ? '아나에게 복수' : 'Revenge on Ana'}
        </Btn>
      </div>
      <Log bad={bad}>{log}</Log>
    </div>
  );
}

/* #26 The Empty Slot */
function EmptySlotLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const total = 8;
  const [owned, setOwned] = useState(5);
  const [tries, setTries] = useState(0);
  const last = owned === total - 1;
  const blocked = smellMode && last;
  const find = () => {
    setTries(tries + 1);
    if (blocked) { playTone(170); return; }
    if (owned < total) { setOwned(owned + 1); playTone(440 + owned * 40); }
  };
  return (
    <div className="space-y-4">
      <Stats items={[ko ? `모은 수 ${owned} / ${total}` : `Found ${owned} / ${total}`, ko ? `탐험 ${tries}회` : `${tries} searches`]} />
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: total }, (_, i) => {
          const has = i < owned;
          const seen = i === owned;
          return (
            <div key={i} className={`h-12 rounded-lg border flex items-center justify-center text-xs tabular-nums ${has ? 'border-[#1C1917]/30 bg-white' : seen ? 'border-[#B91C1C]/50 bg-[#B91C1C]/5' : 'border-[#1C1917]/10 text-[#78716C]'}`}>
              {has || seen
                ? <span className={`w-6 h-6 ${i % 2 ? 'rounded-full' : 'rounded'} ${has ? 'bg-[#166534]' : 'bg-[#1C1917]'}`} />
                : String(i + 1).padStart(3, '0')}
            </div>
          );
        })}
      </div>
      <Btn primary disabled={owned === total} onClick={find}>{ko ? '탐험하기' : 'Search'}</Btn>
      <Log bad={blocked}>
        {owned === total
          ? (ko ? '도감을 완성했습니다.' : 'Collection complete.')
          : blocked
            ? (ko ? `마지막 아이템의 획득 확률은 0.01%입니다. ${tries}번 탐험했지만 사실상 완성할 수 없습니다.` : `The last piece drops at 0.01%. After ${tries} searches, the hope was never real.`)
            : (ko ? '실루엣은 본 적 있는 것, 번호는 아직 모르는 것입니다. 모두 탐험으로 얻을 수 있습니다.' : 'Shadows were seen; numbers are unknown. Searching can find every one.')}
      </Log>
    </div>
  );
}

/* #27 Gone Tomorrow */
function RotatingShopLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const items = ko ? ['붉은 망토', '별 모자', '초록 장화'] : ['Red cape', 'Star hat', 'Green boots'];
  const [hours, setHours] = useState(5);
  const [day, setDay] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const tick = () => {
    playTone(380);
    if (hours > 1) { setHours(hours - 1); setNote(null); return; }
    if (smellMode) {
      setHours(5);
      setNote(ko ? '0시간이 되자 같은 상품의 시계가 다시 5시간으로 돌아갔습니다.' : 'At zero, the same item went straight back to 5 hours.');
    } else {
      setHours(24);
      setDay(day + 1);
      setNote(ko ? '예고한 시각에 정말로 바뀌었습니다.' : 'It really changed at the announced time.');
    }
  };
  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg border border-[#1C1917]/15 bg-white flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-medium text-[#1C1917]">{items[day % items.length]}</div>
          <div className="text-xs text-[#57534E] mt-0.5">{smellMode ? (ko ? '마지막 기회!' : 'Last chance!') : (ko ? '꾸미기 · 다시 나올 수 있음' : 'Cosmetic · may return')}</div>
        </div>
        <div className="text-sm text-[#B91C1C] font-medium tabular-nums shrink-0">{ko ? `${hours}시간 남음` : `${hours} h left`}</div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Btn primary onClick={tick}>{ko ? '1시간 보내기' : 'Pass 1 hour'}</Btn>
        <Btn onClick={() => { playTone(300); if (smellMode) setHours(5); setNote(smellMode ? (ko ? '다시 열 때마다 시계가 5시간으로 돌아갑니다. 가짜입니다.' : 'Every reopen resets the clock to 5 hours. It is fake.') : (ko ? '다시 열어도 남은 시간은 같습니다. 서버 시각을 따릅니다.' : 'Same time after reopening. It follows the server clock.')); }}>
          {ko ? '상점 다시 열기' : 'Reopen shop'}
        </Btn>
      </div>
      <Log bad={smellMode && note !== null}>{note ?? (ko ? '시간을 보내거나 상점을 다시 열어 시계를 확인하세요.' : 'Pass time or reopen the shop to test the clock.')}</Log>
    </div>
  );
}

/* #28 The Prize Behind Glass */
function SeasonTrackLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const steps = 6;
  const [progress, setProgress] = useState(1);
  const [pass, setPass] = useState(false);
  const cell = (on: boolean, paid: boolean) =>
    `h-9 rounded border flex items-center justify-center text-[11px] tabular-nums ${on ? (paid ? 'border-[#B91C1C] bg-[#B91C1C]/10 text-[#B91C1C]' : 'border-[#166534] bg-[#166534]/10 text-[#166534]') : 'border-[#1C1917]/12 bg-white text-[#78716C]'}`;
  const free = (i: number) => (smellMode ? '–' : `+${(i + 1) * 10}`);
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {[false, true].map((paid) => (
          <div key={String(paid)} className="grid grid-cols-[2.5rem_repeat(6,minmax(0,1fr))] gap-1.5 items-center">
            <span className="text-xs text-[#57534E]">{paid ? (ko ? '유료' : 'Paid') : (ko ? '무료' : 'Free')}</span>
            {Array.from({ length: steps }, (_, i) => (
              <div key={i} className={cell(i < progress && (!paid || pass) && !(smellMode && !paid), paid)}>{paid ? (pass && i < progress ? '✓' : `+${(i + 1) * 30}`) : free(i)}</div>
            ))}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Btn primary disabled={progress === steps} onClick={() => { setProgress(progress + 1); playTone(420 + progress * 40); }}>{ko ? '한 판 플레이' : 'Play a level'}</Btn>
        <Btn onClick={() => { setPass(!pass); playTone(560); }}>{pass ? (ko ? '패스 없이 보기' : 'View without pass') : (ko ? '패스가 있다면?' : 'With the pass?')}</Btn>
      </div>
      <Log bad={smellMode}>
        {smellMode
          ? (ko ? `${progress}단계까지 왔지만 무료 보상은 하나도 없습니다. 계속할 이유가 없습니다.` : `${progress} step(s) in and the free row is empty. There is no reason to continue.`)
          : pass
            ? (ko ? `이미 달성한 ${progress}단계가 한 번에 열렸습니다. 늦게 사도 손해가 없습니다.` : `All ${progress} earned step(s) opened at once. Buying late loses nothing.`)
            : (ko ? `무료 보상을 ${progress}개 받았습니다. 유료 보상은 잠겨 있지만 내용은 모두 볼 수 있습니다.` : `${progress} free reward(s) claimed. The paid row stays locked and fully visible.`)}
      </Log>
    </div>
  );
}

/* #29 Don't Let Them Down */
function TeamEventLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const names = ko ? ['나', '민지', '레오', '아나', '준'] : ['You', 'Minji', 'Leo', 'Ana', 'Jun'];
  const [played, setPlayed] = useState([0, 2, 2, 2, 0]);
  const goal = smellMode ? 100 : 70;
  const total = played.reduce((a, b) => a + b, 0) * 10;
  const done = total >= goal;
  const mine = played[0];
  return (
    <div className="space-y-4">
      <Stats items={[ko ? `팀 점수 ${total} / 목표 ${goal}` : `Team ${total} / goal ${goal}`, ko ? `내 도전 ${mine}/2` : `Your attempts ${mine}/2`]} />
      <Bar value={total} mark={goal === 100 ? 99.5 : goal} />
      <div className="flex flex-wrap gap-1.5">
        {names.map((n, i) => {
          const absent = played[i] === 0 && i > 0;
          return (
            <span key={n} className={`px-2 py-1 rounded-md border text-xs ${absent && smellMode ? 'border-[#B91C1C] text-[#B91C1C] bg-[#B91C1C]/5' : 'border-[#1C1917]/12 bg-white text-[#57534E]'}`}>
              {n} {absent ? (smellMode ? (ko ? '미참여!' : 'missed!') : (ko ? '쉬는 중' : 'away')) : `${played[i]}/2`}
            </span>
          );
        })}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Btn primary disabled={mine === 2} onClick={() => { setPlayed([mine + 1, ...played.slice(1)]); playTone(440 + mine * 120); }}>{ko ? '도전하기 (+10)' : 'Attempt (+10)'}</Btn>
        <Btn onClick={() => { setPlayed([0, 2, 2, 2, 0]); playTone(300); }}>{ko ? '새로운 주' : 'New week'}</Btn>
      </div>
      <Log bad={smellMode && mine === 2}>
        {done
          ? (ko ? '한 명이 쉬었지만 목표를 달성했습니다. 모두 함께 보상을 받습니다.' : 'One teammate rested and the goal was still met. Everyone is rewarded.')
          : smellMode && mine === 2
            ? (ko ? '모두 최선을 다했지만 준이 빠져 실패했습니다. 이제 팀은 준을 탓합니다.' : 'Everyone tried, but Jun was absent, so the team failed. Now they blame Jun.')
            : (ko ? '두 번만 도전하면 됩니다.' : 'You only have two attempts to make.')}
      </Log>
    </div>
  );
}

/* #30 The Name Above You */
function NextRivalLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const rivals = smellMode
    ? [{ n: ko ? '10위 카이' : '#10 Kai', s: 98200 }]
    : [{ n: ko ? '레오' : 'Leo', s: 3600 }, { n: ko ? '아나' : 'Ana', s: 3900 }, { n: ko ? '민지' : 'Minji', s: 4300 }];
  const [score, setScore] = useState(3350);
  const [passed, setPassed] = useState<string | null>(null);
  const next = rivals.find((r) => r.s > score);
  const climb = () => {
    const to = score + 150;
    const over = rivals.find((r) => r.s > score && r.s <= to);
    setScore(to);
    setPassed(over ? over.n : null);
    playTone(over ? 780 : 420, over ? 0.16 : 0.08);
  };
  return (
    <div className="space-y-4">
      <Stats items={[ko ? `내 점수 ${score.toLocaleString()}` : `You ${score.toLocaleString()}`, next ? `${next.n} ${next.s.toLocaleString()}` : (ko ? '내 최고 기록 경신 중' : 'Beating your own best')]} />
      <Bar value={next ? (score / next.s) * 100 : 100} />
      <div className="grid grid-cols-2 gap-2">
        <Btn primary onClick={climb}>{ko ? '점프 (+150)' : 'Jump (+150)'}</Btn>
        <Btn onClick={() => { setScore(3350); setPassed(null); playTone(300); }}>{ko ? '처음부터' : 'Start over'}</Btn>
      </div>
      <Log bad={smellMode}>
        {passed
          ? (ko ? `${passed} 추월! ${next ? `다음은 ${next.n}입니다.` : '이제 상대는 내 최고 기록입니다.'}` : `You passed ${passed}! ${next ? `Next up: ${next.n}.` : 'Now you chase your own best.'}`)
          : next
            ? smellMode
              ? (ko ? `10위까지 ${(next.s - score).toLocaleString()}점 남았습니다. 쫓아갈 마음이 들지 않습니다.` : `${(next.s - score).toLocaleString()} points to tenth place. Nobody chases that.`)
              : (ko ? `${next.n}까지 ${(next.s - score).toLocaleString()}점 남았습니다.` : `${(next.s - score).toLocaleString()} points to ${next.n}.`)
            : (ko ? '가까운 상대를 모두 넘었습니다.' : 'You have passed everyone nearby.')}
      </Log>
    </div>
  );
}

/* #31 A Pet That Needs You */
function PetLab({ lang, smellMode }: LabProps) {
  const ko = lang === 'ko';
  const labels = ko ? ['포만감', '휴식', '재미', '청결'] : ['Food', 'Sleep', 'Fun', 'Wash'];
  const [needs, setNeeds] = useState([60, 75, 65, 80]);
  const [away, setAway] = useState(false);
  const low = Math.min(...needs);
  const gone = smellMode && low <= 0;
  const face = gone ? '× ×' : low > 50 ? '^ ^' : '– –';
  const leave = () => {
    setNeeds(needs.map((n) => (smellMode ? Math.max(0, n - 80) : Math.max(15, n - 50))));
    setAway(true);
    playTone(240);
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className={`w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center font-mono-code text-sm text-white ${gone ? 'bg-[#78716C]' : 'bg-[#1C1917]'}`} aria-hidden="true">{face}</div>
        <div className="flex-1 space-y-2">
          {needs.map((n, i) => (
            <div key={labels[i]} className="grid grid-cols-[3rem_1fr] items-center gap-2 text-xs text-[#57534E]">
              <span>{labels[i]}</span><Bar value={n} />
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {(ko ? ['먹이기', '재우기', '놀기', '씻기기'] : ['Feed', 'Sleep', 'Play', 'Wash']).map((a, i) => (
          <Btn key={a} disabled={gone} onClick={() => { setNeeds(needs.map((n, k) => (k === i ? 100 : n))); setAway(false); playTone(480 + i * 50); }}>{a}</Btn>
        ))}
      </div>
      <Btn primary disabled={gone} onClick={leave}>{ko ? '이틀 비우기' : 'Leave for two days'}</Btn>
      <Log bad={gone}>
        {gone
          ? (ko ? '이틀 비웠더니 펫이 죽었습니다. 돌아올 이유도 함께 사라졌습니다.' : 'Two days away and the pet died, along with the reason to return.')
          : away
            ? (ko ? '조금 졸리지만, 돌아와서 무척 반가워합니다.' : 'A little sleepy, and very happy to see you.')
            : (ko ? '한 번 누르면 게이지 하나가 채워집니다.' : 'One tap fills one need.')}
      </Log>
    </div>
  );
}
