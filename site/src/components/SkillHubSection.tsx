import { useState } from 'react';
import { Copy, Check, Download, FileCode2, Terminal } from 'lucide-react';
import type { Lang } from '../types';
import { GITHUB_REPO, GITHUB_URL, skillMarkdown } from '../data/mechanics';

interface SkillHubProps {
  lang: Lang;
}

const INSTALL_TABS = [
  {
    id: 'skills-cli',
    label: 'skills CLI',
    command: `npx skills add ${GITHUB_REPO}`
  },
  {
    id: 'claude',
    label: 'Claude Code',
    command: `git clone ${GITHUB_URL}\nmkdir -p ~/.claude/skills && cp -r game-smells/skills/game-smells ~/.claude/skills/`
  },
  {
    id: 'codex',
    label: 'Codex',
    command: `git clone ${GITHUB_URL}\nmkdir -p ~/.agents/skills && cp -r game-smells/skills/game-smells ~/.agents/skills/`
  },
  {
    id: 'antigravity',
    label: 'Antigravity',
    command: `git clone ${GITHUB_URL}\nmkdir -p ~/.gemini/skills && cp -r game-smells/skills/game-smells ~/.gemini/skills/`
  },
  {
    id: 'cursor',
    label: 'Cursor',
    command: `git clone ${GITHUB_URL}\nmkdir -p ~/.cursor/skills && cp -r game-smells/skills/game-smells ~/.cursor/skills/`
  },
  {
    id: 'all',
    label: 'All-in-one',
    command: `git clone ${GITHUB_URL}\ncd game-smells && ./install.sh --all`
  }
];

export function SkillHubSection({ lang }: SkillHubProps) {
  const [tab, setTab] = useState(INSTALL_TABS[0].id);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  const activeTab = INSTALL_TABS.find((t) => t.id === tab) ?? INSTALL_TABS[0];

  const copy = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 1800);
    } catch {
      // ignore
    }
  };

  const downloadSkill = () => {
    const blob = new Blob([skillMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SKILL.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="skill-hub" className="py-16 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono-code text-[#B91C1C]">
            {lang === 'ko' ? '오픈소스 AI 스킬' : 'Open-source AI skill'}
          </div>
          <h2 className="font-serif-editorial text-3xl font-medium text-[#1C1917]">
            {lang === 'ko' ? '내 AI 코딩 에이전트에 Game Smells 설치하기' : 'Install Game Smells into your AI coding agent'}
          </h2>
          <p className="text-sm text-[#57534E]">
            {lang === 'ko'
              ? '설치하면 에이전트가 게임 코드에서 문제를 찾아 주고(Audit Mode), 필요한 패턴을 권장 수치에 맞춰 구현합니다(Build Mode).'
              : 'Install once to give your coding agent both Audit Mode (static scanner + rubric) and Build Mode (engine-native recipes with timing constants and anti-smell guards).'}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Install commands + Example prompts */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-[#1C1917]/15 bg-white overflow-hidden">
              <div className="flex flex-wrap gap-1 p-2 bg-[#F3EFE7] border-b border-[#1C1917]/10">
                {INSTALL_TABS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-mono-code transition-colors cursor-pointer ${
                      tab === t.id ? 'bg-[#1C1917] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="p-4 space-y-3">
                <pre className="p-3.5 rounded-lg bg-[#1C1917] text-[#FAF8F4] font-mono-code text-xs leading-relaxed overflow-x-auto">
                  <code>{activeTab.command}</code>
                </pre>
                <button
                  onClick={() => copy(activeTab.command, setCopiedInstall)}
                  className="w-full h-9 rounded-lg border border-[#1C1917]/20 bg-[#FAF8F4] hover:bg-[#F3EFE7] text-xs font-medium text-[#1C1917] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedInstall ? <Check className="w-3.5 h-3.5 text-[#166534]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedInstall ? (lang === 'ko' ? '설치 명령 복사됨' : 'Install command copied') : (lang === 'ko' ? '설치 명령 복사' : 'Copy install command')}
                </button>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-[#1C1917]/12 bg-white space-y-3">
              <div className="text-xs font-mono-code text-[#57534E] inline-flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" strokeWidth={1.5} />
                {lang === 'ko' ? '설치 후 바로 쓰는 자연어 프롬프트' : 'Invoke right after install'}
              </div>
              <div className="space-y-2 font-mono-code text-xs text-[#1C1917]">
                <div className="p-2.5 rounded-lg bg-[#FAF8F4] border border-[#1C1917]/10">
                  /game-smells audit this repo and rank the top 3 game smells
                </div>
                <div className="p-2.5 rounded-lg bg-[#FAF8F4] border border-[#1C1917]/10">
                  $game-smells add Press Your Luck + Instant Retry (&lt; 1s reset)
                </div>
                <div className="p-2.5 rounded-lg bg-[#FAF8F4] border border-[#1C1917]/10">
                  {lang === 'ko'
                    ? '우리 Godot 퍼즐 게임에 게임 냄새 검사 돌리고 누락된 핵심 2개 구현해 줘'
                    : 'Run game-smells on our Godot puzzle repo and wire the top 2 missing mechanics'}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live SKILL.md inspection & download */}
          <div className="lg:col-span-7 rounded-xl border border-[#1C1917]/15 bg-white overflow-hidden">
            <div className="px-4 py-3 bg-[#F3EFE7] border-b border-[#1C1917]/10 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[#1C1917]">
                <FileCode2 className="w-4 h-4 text-[#B91C1C]" strokeWidth={1.5} />
                skills/game-smells/SKILL.md
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => copy(skillMarkdown, setCopiedMd)}
                  className="h-7 px-2.5 rounded border border-[#1C1917]/15 bg-white text-xs text-[#1C1917] hover:bg-[#FAF8F4] inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedMd ? <Check className="w-3.5 h-3.5 text-[#166534]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedMd ? (lang === 'ko' ? '복사됨' : 'Copied') : (lang === 'ko' ? '복사' : 'Copy')}
                </button>
                <button
                  onClick={downloadSkill}
                  className="h-7 px-2.5 rounded bg-[#1C1917] text-white text-xs hover:bg-[#292524] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                  title={lang === 'ko' ? 'CLI 스크립트와 참고 문서는 전체 저장소 설치가 필요합니다' : 'Install the full repo for the CLI scanner and references'}
                >
                  <Download className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                  {lang === 'ko' ? 'SKILL.md만 받기' : 'SKILL.md only'}
                </button>
              </div>
            </div>
            <pre className="p-5 max-h-[430px] overflow-y-auto font-mono-code text-xs leading-relaxed text-[#1C1917] whitespace-pre-wrap">
              {skillMarkdown}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
