import { BookOpen, Terminal, Layers, Github, Globe } from 'lucide-react';
import type { Lang } from '../types';
import { catalog, GITHUB_URL, MECHANIC_COUNT } from '../data/mechanics';

interface HeaderProps {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export function Header({ lang, setLang }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#1C1917]/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-[#1C1917] shrink-0">
          <span className="w-7 h-7 rounded-md bg-[#1C1917] text-[#FAF8F4] flex items-center justify-center font-serif-editorial text-sm font-medium">
            G
          </span>
          <span className="font-serif-editorial text-lg font-medium tracking-tight">Game Smells</span>
          <span className="hidden sm:inline text-xs font-mono-code text-[#78716C] border-l border-[#1C1917]/15 pl-2.5">
            v{catalog.meta.version} · {MECHANIC_COUNT} patterns
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm text-[#57534E]">
          <a href="#catalog" className="inline-flex items-center gap-1.5 hover:text-[#1C1917] transition-colors">
            <BookOpen className="w-4 h-4" strokeWidth={1.5} />
            {lang === 'ko' ? `패턴 ${MECHANIC_COUNT}가지` : `${MECHANIC_COUNT} Patterns`}
          </a>
          <a href="#audit" className="inline-flex items-center gap-1.5 hover:text-[#1C1917] transition-colors">
            <Terminal className="w-4 h-4" strokeWidth={1.5} />
            {lang === 'ko' ? '코드 감사 CLI' : 'Audit CLI'}
          </a>
          <a href="#skill-hub" className="inline-flex items-center gap-1.5 hover:text-[#1C1917] transition-colors">
            <Layers className="w-4 h-4" strokeWidth={1.5} />
            {lang === 'ko' ? '스킬 배포 허브' : 'Skill Hub'}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')}
            className="h-9 px-3 rounded-lg border border-[#1C1917]/15 bg-white text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5 text-[#57534E]" strokeWidth={1.5} />
            {lang === 'ko' ? 'EN' : '한국어'}
          </button>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="h-9 px-3.5 rounded-lg bg-[#1C1917] text-[#FAF8F4] text-xs font-medium hover:bg-[#292524] inline-flex items-center gap-1.5 transition-colors"
          >
            <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
