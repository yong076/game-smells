import { useState } from 'react';
import { ArrowRight, Download, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { Lang } from '../types';
import { catalog, MECHANIC_COUNT } from '../data/mechanics';
import { InteractiveLab } from './InteractiveLabs';

interface HeroProps {
  lang: Lang;
  onSelectMechanic: (id: number) => void;
}

const FEATURED_IDS = [2, 4, 6, 20, 24];

export function Hero({ lang, onSelectMechanic }: HeroProps) {
  const [featuredId, setFeaturedId] = useState<number>(2);
  const [smellMode, setSmellMode] = useState<boolean>(false);
  const current = catalog.mechanics.find((m) => m.id === featuredId) ?? catalog.mechanics[1];

  return (
    <section id="top" className="border-b border-[#1C1917]/10 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left editorial column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[#57534E] border-b border-[#1C1917]/20 pb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#B91C1C]" />
            {lang === 'ko'
              ? 'Refactoring.Guru 스타일 게임 이론 · 안티패턴 도감 & AI 스킬'
              : 'Refactoring.Guru for Game Design · Patterns, Smells & AI Skill'}
          </div>

          <h1 className="font-serif-editorial text-4xl sm:text-5xl font-medium leading-[1.12] tracking-tight text-[#1C1917]">
            {lang === 'ko' ? (
              <>
                재미있는 게임의 {MECHANIC_COUNT}가지 원리와,
                <span className="text-[#B91C1C]"> 재미를 망치는 게임 냄새</span>
              </>
            ) : (
              <>
                {MECHANIC_COUNT} mechanics that make games fun, and the
                <span className="text-[#B91C1C]"> Game Smells</span> that break them
              </>
            )}
          </h1>

          <p className="text-base text-[#57534E] leading-relaxed max-w-xl">
            {lang === 'ko'
              ? `${MECHANIC_COUNT}가지 패턴을 브라우저에서 직접 해 보세요. '게임 냄새'로 바꾸면 같은 규칙이 왜 재미없어지는지 바로 알 수 있습니다. Claude Code·Codex·Antigravity·Cursor용 스킬과 코드 감사 CLI까지 한 번에 설치할 수 있습니다.`
              : 'Play every mechanic live in the browser and toggle its Game Smell to feel why broken tuning fails. Install the full SKILL.md and static codebase auditor in Claude Code, Codex, Antigravity, and Cursor.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#skill-hub"
              className="h-11 px-5 rounded-lg bg-[#B91C1C] text-white text-sm font-medium hover:bg-[#991B1B] inline-flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" strokeWidth={1.5} />
              {lang === 'ko' ? 'AI 스킬 설치 · 배포하기' : 'Install the AI skill'}
            </a>
            <a
              href="#catalog"
              className="h-11 px-5 rounded-lg border border-[#1C1917]/20 bg-white text-[#1C1917] text-sm font-medium hover:bg-[#F3EFE7] inline-flex items-center gap-2 transition-colors"
            >
              {lang === 'ko' ? `패턴 ${MECHANIC_COUNT}가지 둘러보기` : `Browse ${MECHANIC_COUNT} patterns`}
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#1C1917]/10 max-w-md">
            <div>
              <div className="font-serif-editorial text-2xl font-medium tabular-nums text-[#1C1917]">{MECHANIC_COUNT}</div>
              <div className="text-xs text-[#78716C] mt-0.5">{lang === 'ko' ? '인터랙티브 실습 랩' : 'Playable labs'}</div>
            </div>
            <div>
              <div className="font-serif-editorial text-2xl font-medium tabular-nums text-[#1C1917]">{MECHANIC_COUNT * 3}</div>
              <div className="text-xs text-[#78716C] mt-0.5">{lang === 'ko' ? '엔진별 코드 레시피' : 'Engine recipes'}</div>
            </div>
            <div>
              <div className="font-serif-editorial text-2xl font-medium tabular-nums text-[#1C1917]">0</div>
              <div className="text-xs text-[#78716C] mt-0.5">{lang === 'ko' ? '감사 CLI 외부 의존성' : 'CLI dependencies'}</div>
            </div>
          </div>
        </div>

        {/* Right live interactive workbench */}
        <div className="lg:col-span-6">
          <div className="rounded-xl border border-[#1C1917]/15 bg-white shadow-[0_12px_32px_rgba(28,25,23,0.06)] overflow-hidden">
            {/* Academic double-rule header */}
            <div className="px-5 py-3.5 bg-[#F3EFE7] border-b border-[#1C1917]/10 flex items-center justify-between gap-2">
              <div className="text-xs font-mono-code text-[#57534E]">
                {lang === 'ko' ? `실습 벤치 · Figure ${current.id} of ${MECHANIC_COUNT}` : `Live bench · Figure ${current.id} of ${MECHANIC_COUNT}`}
              </div>
              <div className="inline-flex rounded-md border border-[#1C1917]/15 bg-white p-0.5 text-xs shrink-0">
                <button
                  onClick={() => setSmellMode(false)}
                  className={`px-2.5 py-1 rounded inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                    !smellMode ? 'bg-[#1C1917] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                  {lang === 'ko' ? '정상 패턴' : 'Pattern'}
                </button>
                <button
                  onClick={() => setSmellMode(true)}
                  className={`px-2.5 py-1 rounded inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                    smellMode ? 'bg-[#B91C1C] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                  {lang === 'ko' ? '게임 냄새' : 'Smell'}
                </button>
              </div>
            </div>

            {/* Switchable live examples */}
            <div className="px-5 pt-4 flex flex-wrap gap-1.5">
              {FEATURED_IDS.map((id) => {
                const m = catalog.mechanics.find((x) => x.id === id)!;
                const active = id === featuredId;
                return (
                  <button
                    key={id}
                    onClick={() => { setFeaturedId(id); setSmellMode(false); }}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1C1917] bg-[#1C1917] text-white'
                        : 'border-[#1C1917]/12 bg-[#FAF8F4] text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    #{m.id} {m.title[lang]}
                  </button>
                );
              })}
            </div>

            <div className="p-5 space-y-4">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-serif-editorial text-xl font-medium text-[#1C1917]">
                    {smellMode ? current.smellName[lang] : current.title[lang]}
                  </h2>
                  <button
                    onClick={() => onSelectMechanic(current.id)}
                    className="text-xs font-mono-code text-[#B91C1C] hover:underline shrink-0 cursor-pointer"
                  >
                    {lang === 'ko' ? '전체 이론·코드 보기 →' : 'Full spec & code →'}
                  </button>
                </div>
                <p className="text-xs text-[#57534E] mt-1">
                  {smellMode ? current.commonMistake[lang] : current.abstract[lang]}
                </p>
              </div>

              <div className="p-4 rounded-lg border border-[#1C1917]/10 bg-[#FAF8F4]">
                <InteractiveLab key={`${featuredId}-${smellMode}-${lang}`} mechanicId={featuredId} lang={lang} smellMode={smellMode} />
              </div>

              <div className="flex items-center justify-between text-xs text-[#78716C] pt-1">
                <span>
                  {lang === 'ko' ? '대표작:' : 'Seen in:'} <strong className="font-medium text-[#1C1917]">{current.seenIn.game}</strong>
                </span>
                <span className="font-mono-code">{current.keyConstants[0]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
