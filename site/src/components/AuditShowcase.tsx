import { useState } from 'react';
import { Terminal, CheckCircle2, AlertTriangle, CircleDashed, Copy, Check } from 'lucide-react';
import type { Lang } from '../types';
import { MECHANIC_COUNT, sampleAudit } from '../data/mechanics';

interface AuditShowcaseProps {
  lang: Lang;
  onSelectMechanic: (id: number) => void;
}

export function AuditShowcase({ lang, onSelectMechanic }: AuditShowcaseProps) {
  const [filter, setFilter] = useState<'priority' | 'all'>('priority');
  const [copiedCmd, setCopiedCmd] = useState(false);
  const cmd = 'node skills/game-smells/scripts/audit-game.mjs ./your-game-repo --genre puzzle --format md';

  const rows = filter === 'priority'
    ? sampleAudit.findings.filter((f) => f.priorityForGenre)
    : sampleAudit.findings;

  const copyCmd = async () => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section id="audit" className="py-16 border-b border-[#1C1917]/10 bg-[#F3EFE7]/60">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-mono-code text-[#B91C1C]">
              {lang === 'ko' ? '실제 게임 저장소 정적 감사 데모' : 'Real codebase static auditor demo'}
            </div>
            <h2 className="font-serif-editorial text-3xl font-medium text-[#1C1917]">
              {lang === 'ko' ? '내 게임 코드에서 게임 냄새를 자동 검사하세요' : 'Scan any game repo for missing mechanics and Game Smells'}
            </h2>
            <p className="text-sm text-[#57534E]">
              {lang === 'ko'
                ? '스킬에 포함된 무의존성 Node CLI가 Godot·Unity·TypeScript·Flutter 코드를 스캔해 파일·줄 번호 근거와 즉시 실행할 수정 프롬프트를 뽑아줍니다. 아래는 실제 사내 퍼즐 게임(owang)을 스캔한 결과입니다.'
                : 'The zero-dependency Node CLI bundled in the skill scans Godot, Unity, TypeScript, and Flutter game repos, surfaces file:line evidence, and outputs concrete AI fix prompts. Below is a real scan on our Godot puzzle game (owang).'}
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-[#1C1917]/15 bg-white p-1 text-xs self-start">
            <button
              onClick={() => setFilter('priority')}
              className={`px-3 py-1.5 rounded-md font-medium cursor-pointer ${filter === 'priority' ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'}`}
            >
              {lang === 'ko' ? `장르 핵심 (${sampleAudit.meta.priorityTotal})` : `Genre core (${sampleAudit.meta.priorityTotal})`}
            </button>
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-md font-medium cursor-pointer ${filter === 'all' ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'}`}
            >
              {lang === 'ko' ? `전체 ${MECHANIC_COUNT}개` : `All ${MECHANIC_COUNT}`}
            </button>
          </div>
        </div>

        {/* Command bar */}
        <div className="rounded-xl bg-[#1C1917] text-[#FAF8F4] p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 overflow-x-auto font-mono-code text-xs sm:text-sm">
            <Terminal className="w-4 h-4 text-[#A8A29E] shrink-0" strokeWidth={1.5} />
            <code className="whitespace-nowrap">{cmd}</code>
          </div>
          <button
            onClick={copyCmd}
            className="px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-xs font-mono-code shrink-0 inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedCmd ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedCmd ? (lang === 'ko' ? '복사됨' : 'Copied') : (lang === 'ko' ? '복사' : 'Copy')}
          </button>
        </div>

        {/* Real audit scorecard */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-xl bg-white border border-[#1C1917]/12 space-y-4">
              <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-3">
                <div>
                  <div className="text-xs font-mono-code text-[#78716C]">Scanned target</div>
                  <div className="font-serif-editorial text-xl font-medium text-[#1C1917]">{sampleAudit.meta.repo}</div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#F3EFE7] text-xs font-mono-code text-[#1C1917]">
                  {sampleAudit.meta.genre}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#FAF8F4] border border-[#1C1917]/10">
                  <div className="text-[#78716C]">{lang === 'ko' ? '핵심 커버리지' : 'Core coverage'}</div>
                  <div className="font-serif-editorial text-2xl font-medium tabular-nums text-[#1C1917] mt-1">
                    {sampleAudit.meta.detectedPriority}/{sampleAudit.meta.priorityTotal}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#FAF8F4] border border-[#1C1917]/10">
                  <div className="text-[#78716C]">{lang === 'ko' ? '스캔 파일' : 'Files scanned'}</div>
                  <div className="font-serif-editorial text-2xl font-medium tabular-nums text-[#1C1917] mt-1">
                    {sampleAudit.meta.scannedFiles}
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#57534E] space-y-1">
                <div>Engine: <span className="font-mono-code text-[#1C1917]">{sampleAudit.meta.engine}</span></div>
                <div>Flagged static smells: <span className="font-mono-code text-[#166534] font-medium">{sampleAudit.meta.smellCount}</span></div>
              </div>

              <div className="pt-2 border-t border-[#1C1917]/10">
                <div className="text-xs font-medium text-[#B91C1C] mb-2">
                  {lang === 'ko' ? '다음 빌드 추천 보강 항목' : 'Top missing opportunities'}
                </div>
                <div className="space-y-2">
                  {sampleAudit.missingPriority.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => onSelectMechanic(m.id)}
                      className="w-full p-2.5 rounded-lg bg-[#B91C1C]/5 border border-[#B91C1C]/20 hover:bg-[#B91C1C]/10 text-left transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-medium text-[#1C1917]">#{m.id} {lang === 'ko' ? m.titleKo : m.title}</div>
                      <div className="text-[11px] text-[#57534E] mt-0.5">
                        {lang === 'ko' ? `누락 시 위험: ${m.smellNameKo}` : `Risk: ${m.smellName}`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 rounded-xl bg-white border border-[#1C1917]/12 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF8F4] border-b border-[#1C1917]/10 text-[#57534E] font-mono-code">
                  <tr>
                    <th className="py-3 px-4">#</th>
                    <th className="py-3 px-4">{lang === 'ko' ? '메카닉' : 'Mechanic'}</th>
                    <th className="py-3 px-4">{lang === 'ko' ? '상태' : 'Status'}</th>
                    <th className="py-3 px-4">{lang === 'ko' ? '실측 코드 근거 (file:line)' : 'Code evidence (file:line)'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1917]/8">
                  {rows.map((r) => {
                    const hit = r.smellHits[0] ?? r.positiveHits[0];
                    return (
                      <tr
                        key={r.id}
                        onClick={() => onSelectMechanic(r.id)}
                        className="hover:bg-[#FAF8F4] cursor-pointer transition-colors"
                      >
                        <td className="py-3 px-4 font-mono-code text-[#78716C] tabular-nums">{r.id}</td>
                        <td className="py-3 px-4 font-medium text-[#1C1917]">{lang === 'ko' ? r.titleKo : r.title}</td>
                        <td className="py-3 px-4">
                          {r.status === 'DETECTED' && (
                            <span className="inline-flex items-center gap-1 text-[#166534] font-mono-code">
                              <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} /> Detected
                            </span>
                          )}
                          {r.status === 'SMELL' && (
                            <span className="inline-flex items-center gap-1 text-[#B91C1C] font-mono-code font-medium">
                              <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.5} /> Smell
                            </span>
                          )}
                          {r.status === 'MISSING' && (
                            <span className="inline-flex items-center gap-1 text-[#B91C1C] font-mono-code">
                              <CircleDashed className="w-3.5 h-3.5" strokeWidth={1.5} /> Missing
                            </span>
                          )}
                          {r.status === 'OPTIONAL' && (
                            <span className="text-[#78716C] font-mono-code">Optional</span>
                          )}
                        </td>
                        <td className="py-3 px-4 font-mono-code text-[#57534E] max-w-xs truncate">
                          {hit ? `${hit.file}:${hit.line}` : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
