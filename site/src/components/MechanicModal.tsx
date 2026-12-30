import { useEffect, useState } from 'react';
import { X, Copy, Check, AlertTriangle, CheckCircle2, Code2, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Lang, Mechanic } from '../types';
import { DiagramSvg } from './DiagramSvg';
import { InteractiveLab } from './InteractiveLabs';

interface MechanicModalProps {
  mechanic: Mechanic | null;
  lang: Lang;
  onClose: () => void;
  onNavigate: (id: number) => void;
}

export function MechanicModal({ mechanic, lang, onClose, onNavigate }: MechanicModalProps) {
  const [smellMode, setSmellMode] = useState(false);
  const [engine, setEngine] = useState<'godot' | 'unity' | 'typescript'>('godot');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    setSmellMode(false);
    setCopiedPrompt(false);
    setCopiedCode(false);
  }, [mechanic?.id]);

  useEffect(() => {
    if (!mechanic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(mechanic.id === 20 ? 1 : mechanic.id + 1);
      if (e.key === 'ArrowLeft') onNavigate(mechanic.id === 1 ? 20 : mechanic.id - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mechanic, onClose, onNavigate]);

  if (!mechanic) return null;

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 1800);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1917]/55 backdrop-blur-[2px] flex items-start justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={mechanic.title[lang]}
    >
      <div
        className="w-full max-w-4xl bg-[#FAF8F4] rounded-xl border border-[#1C1917]/20 shadow-2xl my-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top academic running head */}
        <div className="px-6 py-3.5 bg-[#F3EFE7] border-b border-[#1C1917]/12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-mono-code text-[#57534E]">
            <span>Game Mechanics That Make Games Fun</span>
            <span>·</span>
            <span className="tabular-nums font-medium text-[#1C1917]">{mechanic.id} of 20</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onNavigate(mechanic.id === 1 ? 20 : mechanic.id - 1)}
              className="p-1.5 rounded-md border border-[#1C1917]/15 bg-white text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              aria-label="Previous pattern"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={() => onNavigate(mechanic.id === 20 ? 1 : mechanic.id + 1)}
              className="p-1.5 rounded-md border border-[#1C1917]/15 bg-white text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              aria-label="Next pattern"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-md border border-[#1C1917]/15 bg-white text-[#57534E] hover:text-[#1C1917] ml-1 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Paper title & abstract */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-medium text-[#1C1917]">
              {mechanic.title[lang]}
            </h2>
            <div className="text-xs font-mono-code text-[#B91C1C]">
              {lang === 'ko' ? `대응 게임 냄새: ${mechanic.smellName.ko} (${mechanic.smellName.en})` : `Anti-pattern (Game Smell): ${mechanic.smellName.en}`}
            </div>
            <p className="text-base text-[#57534E] leading-relaxed">{mechanic.abstract[lang]}</p>
          </div>

          {/* Two-column Figure + Interactive Lab */}
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <div className="p-5 rounded-xl bg-white border border-[#1C1917]/12 flex flex-col justify-between">
              <div className="text-xs font-mono-code text-[#78716C]">Figure {mechanic.id} · Schematic</div>
              <div className="my-4">
                <DiagramSvg id={mechanic.id} className="w-full h-36" />
              </div>
              <p className="text-xs text-[#57534E] text-center border-t border-[#1C1917]/10 pt-3">
                <strong className="font-medium text-[#1C1917]">Figure {mechanic.id}.</strong> {mechanic.figureCaption[lang]}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#1C1917]/12 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono-code text-[#1C1917] font-medium">
                  {lang === 'ko' ? '라이브 인터랙티브 실습' : 'Live interactive lab'}
                </span>
                <div className="inline-flex rounded-md border border-[#1C1917]/15 bg-[#FAF8F4] p-0.5 text-xs">
                  <button
                    onClick={() => setSmellMode(false)}
                    className={`px-2 py-0.5 rounded inline-flex items-center gap-1 cursor-pointer ${!smellMode ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'}`}
                  >
                    <CheckCircle2 className="w-3 h-3" strokeWidth={1.5} />
                    {lang === 'ko' ? '패턴' : 'Good'}
                  </button>
                  <button
                    onClick={() => setSmellMode(true)}
                    className={`px-2 py-0.5 rounded inline-flex items-center gap-1 cursor-pointer ${smellMode ? 'bg-[#B91C1C] text-white' : 'text-[#57534E]'}`}
                  >
                    <AlertTriangle className="w-3 h-3" strokeWidth={1.5} />
                    {lang === 'ko' ? '냄새' : 'Smell'}
                  </button>
                </div>
              </div>
              <InteractiveLab key={`${mechanic.id}-${smellMode}`} mechanicId={mechanic.id} lang={lang} smellMode={smellMode} />
            </div>
          </div>

          {/* Theory + How to build + Constants */}
          <div className="grid md:grid-cols-12 gap-6">
            <div className="md:col-span-7 space-y-4">
              <h3 className="font-serif-editorial text-lg font-medium text-[#1C1917]">
                {lang === 'ko' ? '1. 왜 재미있는가 & 구현 3원칙' : '1. Why it works & how to build it'}
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{mechanic.theory[lang]}</p>
              <ol className="space-y-2.5 pt-1">
                {mechanic.howToBuild[lang].map((step, i) => (
                  <li key={step.label} className="text-sm text-[#1C1917] flex gap-2.5">
                    <span className="font-mono-code text-xs text-[#B91C1C] mt-0.5 shrink-0">{String.fromCharCode(97 + i)})</span>
                    <span>
                      <strong className="font-medium">{step.label}.</strong>{' '}
                      <span className="text-[#57534E]">{step.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="md:col-span-5 space-y-4">
              <div className="p-4 rounded-xl bg-white border border-[#1C1917]/12 space-y-2.5">
                <div className="text-xs font-mono-code text-[#57534E]">{lang === 'ko' ? '권장 튜닝 수치' : 'Reference tuning constants'}</div>
                <ul className="space-y-1.5">
                  {mechanic.keyConstants.map((c) => (
                    <li key={c} className="text-xs font-mono-code text-[#1C1917] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1C1917] shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#B91C1C]/5 border border-[#B91C1C]/25 space-y-1.5">
                <div className="text-xs font-mono-code text-[#B91C1C] font-medium inline-flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.5} />
                  {lang === 'ko' ? `게임 냄새 · ${mechanic.smellName.ko}` : `Game Smell · ${mechanic.smellName.en}`}
                </div>
                <p className="text-xs text-[#1C1917] leading-relaxed">{mechanic.commonMistake[lang]}</p>
              </div>

              <div className="text-xs text-[#57534E] px-1">
                <strong className="text-[#1C1917] font-medium">{lang === 'ko' ? '대표 사례 · ' : 'Seen in · '}{mechanic.seenIn.game}:</strong>{' '}
                {mechanic.seenIn[lang]}
              </div>
            </div>
          </div>

          {/* Listing: Paste into your AI */}
          <div className="academic-rule py-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-mono-code text-[#1C1917] font-medium inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#B91C1C]" strokeWidth={1.5} />
                {lang === 'ko' ? `Listing ${mechanic.id}. AI 에이전트에 바로 붙여넣는 구현 프롬프트` : `Listing ${mechanic.id}. Paste into your AI coding agent`}
              </div>
              <button
                onClick={() => copyText(mechanic.aiPrompt[lang], setCopiedPrompt)}
                className="h-7 px-2.5 rounded border border-[#1C1917]/15 bg-white text-xs text-[#1C1917] hover:bg-[#F3EFE7] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedPrompt ? <Check className="w-3.5 h-3.5 text-[#166534]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedPrompt ? (lang === 'ko' ? '복사됨' : 'Copied') : (lang === 'ko' ? '프롬프트 복사' : 'Copy prompt')}
              </button>
            </div>
            <p className="font-mono-code text-xs sm:text-sm text-[#1C1917] leading-relaxed bg-white p-3.5 rounded-lg border border-[#1C1917]/10">
              {mechanic.aiPrompt[lang]}
            </p>
          </div>

          {/* Engine Code Recipes */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="text-xs font-mono-code text-[#57534E] inline-flex items-center gap-1.5">
                <Code2 className="w-4 h-4" strokeWidth={1.5} />
                {lang === 'ko' ? '엔진별 구현 스니펫' : 'Engine implementation snippets'}
              </div>
              <div className="flex items-center gap-1.5">
                {(['godot', 'unity', 'typescript'] as const).map((eng) => (
                  <button
                    key={eng}
                    onClick={() => setEngine(eng)}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono-code border cursor-pointer transition-colors ${
                      engine === eng
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-white text-[#57534E] border-[#1C1917]/15 hover:text-[#1C1917]'
                    }`}
                  >
                    {eng === 'godot' ? 'Godot (GDScript)' : eng === 'unity' ? 'Unity (C#)' : 'TypeScript'}
                  </button>
                ))}
                <button
                  onClick={() => copyText(mechanic.codeRecipes[engine], setCopiedCode)}
                  className="px-2.5 py-1 rounded-md border border-[#1C1917]/15 bg-white text-xs text-[#1C1917] hover:bg-[#F3EFE7] inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-[#166534]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
            <pre className="p-4 rounded-xl bg-[#1C1917] text-[#FAF8F4] font-mono-code text-xs leading-relaxed overflow-x-auto">
              <code>{mechanic.codeRecipes[engine]}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
