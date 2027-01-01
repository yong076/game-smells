import { useMemo, useState } from 'react';
import { Search, AlertTriangle, CheckCircle2, ArrowUpRight, ExternalLink } from 'lucide-react';
import type { Lang } from './types';
import { catalog, GITHUB_URL, MECHANIC_COUNT } from './data/mechanics';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { DiagramSvg } from './components/DiagramSvg';
import { MechanicModal } from './components/MechanicModal';
import { AuditShowcase } from './components/AuditShowcase';
import { SkillHubSection } from './components/SkillHubSection';

export default function App() {
  const [lang, setLang] = useState<Lang>('ko');
  const [category, setCategory] = useState<string>('all');
  const [lens, setLens] = useState<'patterns' | 'smells'>('patterns');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.mechanics.filter((m) => {
      if (category !== 'all' && m.category !== category) return false;
      if (!q) return true;
      return (
        m.title.en.toLowerCase().includes(q) ||
        m.title.ko.toLowerCase().includes(q) ||
        m.smellName.en.toLowerCase().includes(q) ||
        m.smellName.ko.toLowerCase().includes(q) ||
        m.seenIn.game.toLowerCase().includes(q) ||
        m.abstract.en.toLowerCase().includes(q) ||
        m.abstract.ko.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const selectedMechanic = useMemo(
    () => catalog.mechanics.find((m) => m.id === selectedId) ?? null,
    [selectedId]
  );

  const categoryName = (id: string) => {
    const c = catalog.meta.categories.find((x) => x.id === id);
    return c ? c[lang] : id;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      <Header lang={lang} setLang={setLang} />

      <main className="flex-1">
        <Hero lang={lang} onSelectMechanic={(id) => setSelectedId(id)} />

        {/* Refactoring.Guru-style Catalog & Game Smells Grid */}
        <section id="catalog" className="py-16 border-b border-[#1C1917]/10">
          <div className="max-w-7xl mx-auto px-6 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-mono-code text-[#B91C1C]">
                  {lang === 'ko' ? `게임 디자인 패턴 ${MECHANIC_COUNT}가지 · 게임 냄새 ${MECHANIC_COUNT}가지` : `Catalog of ${MECHANIC_COUNT} Game Design Patterns & ${MECHANIC_COUNT} Game Smells`}
                </div>
                <h2 className="font-serif-editorial text-3xl font-medium text-[#1C1917]">
                  {lens === 'patterns'
                    ? (lang === 'ko' ? '카드를 눌러 라이브 실습과 코드 레시피를 여세요' : 'Open any pattern for a live micro-lab and code recipe')
                    : (lang === 'ko' ? `게임을 조용히 망치는 ${MECHANIC_COUNT}가지 게임 냄새(안티패턴)` : `${MECHANIC_COUNT} Game Smells that quietly flatten retention and feel`)}
                </h2>
              </div>

              {/* Patterns vs Smells lens toggle + Search */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex rounded-lg border border-[#1C1917]/15 bg-white p-1 text-xs">
                  <button
                    onClick={() => setLens('patterns')}
                    className={`px-3 py-1.5 rounded-md font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                      lens === 'patterns' ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    {lang === 'ko' ? '패턴 중심' : 'Patterns'}
                  </button>
                  <button
                    onClick={() => setLens('smells')}
                    className={`px-3 py-1.5 rounded-md font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                      lens === 'smells' ? 'bg-[#B91C1C] text-white' : 'text-[#57534E]'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.5} />
                    {lang === 'ko' ? '게임 냄새 중심' : 'Game Smells'}
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={lang === 'ko' ? '패턴, 냄새, 게임명 검색' : 'Search pattern, smell, game'}
                    className="h-9 pl-9 pr-3 rounded-lg border border-[#1C1917]/15 bg-white text-xs text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1C1917] w-56"
                  />
                </div>
              </div>
            </div>

            {/* Category filter bar */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategory('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  category === 'all'
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-white text-[#57534E] border-[#1C1917]/15 hover:text-[#1C1917]'
                }`}
              >
                {lang === 'ko' ? `전체 (${MECHANIC_COUNT})` : `All (${MECHANIC_COUNT})`}
              </button>
              {catalog.meta.categories.map((cat) => {
                const count = catalog.mechanics.filter((m) => m.category === cat.id).length;
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-white text-[#57534E] border-[#1C1917]/15 hover:text-[#1C1917]'
                    }`}
                  >
                    {cat[lang]} <span className="font-mono-code opacity-70 tabular-nums">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Cards Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filtered.map((m) => (
                <article
                  key={m.id}
                  onClick={() => setSelectedId(m.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedId(m.id); } }}
                  className="group rounded-xl border border-[#1C1917]/12 bg-white hover:border-[#1C1917]/40 transition-colors flex flex-col justify-between overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
                >
                  <div>
                    <div className="px-4 py-2.5 bg-[#FAF8F4] border-b border-[#1C1917]/8 flex items-center justify-between text-[11px] font-mono-code text-[#78716C]">
                      <span className="tabular-nums">Fig. {String(m.id).padStart(2, '0')}</span>
                      <span className="truncate max-w-[140px]">{categoryName(m.category)}</span>
                    </div>

                    <div className="px-3 pt-3 pb-1 bg-white">
                      <DiagramSvg id={m.id} className="w-full h-28" />
                    </div>

                    <div className="px-4 pb-4 pt-2 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif-editorial text-lg font-medium text-[#1C1917] group-hover:text-[#B91C1C] transition-colors leading-snug">
                          {lens === 'patterns' ? m.title[lang] : m.smellName[lang]}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-[#78716C] group-hover:text-[#B91C1C] shrink-0 mt-0.5 transition-colors" strokeWidth={1.5} />
                      </div>
                      <p className="text-xs text-[#57534E] leading-relaxed line-clamp-2">
                        {lens === 'patterns' ? m.abstract[lang] : m.commonMistake[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-2.5 border-t border-[#1C1917]/8 bg-[#FAF8F4]/70 flex items-center justify-between gap-2 text-[11px]">
                    <span className={lens === 'patterns' ? 'text-[#B91C1C] font-mono-code truncate' : 'text-[#166534] font-mono-code truncate'}>
                      {lens === 'patterns'
                        ? (lang === 'ko' ? `냄새: ${m.smellName.ko}` : `Smell: ${m.smellName.en}`)
                        : (lang === 'ko' ? `해법: ${m.title.ko}` : `Fix: ${m.title.en}`)}
                    </span>
                    <span className="text-[#78716C] shrink-0">{m.seenIn.game}</span>
                  </div>
                </article>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-12 text-sm text-[#78716C]">
                {lang === 'ko' ? '검색어와 일치하는 패턴이 없습니다.' : 'No patterns match your query.'}
              </div>
            )}
          </div>
        </section>

        <AuditShowcase lang={lang} onSelectMechanic={(id) => setSelectedId(id)} />
        <SkillHubSection lang={lang} />
      </main>

      <footer className="border-t border-[#1C1917]/12 bg-[#F3EFE7] py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div className="space-y-1 max-w-2xl">
            <div className="font-serif-editorial text-sm font-medium text-[#1C1917]">
              Game Smells · Open-Source Game Mechanics Field Manual & AI Skill
            </div>
            <p>{catalog.meta.attribution.note[lang]}</p>
            {catalog.meta.additionalAttributions.map((a) => <p key={a.id}>{a.note[lang]}</p>)}
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:shrink-0 font-mono-code">
            <a
              href={catalog.meta.attribution.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1C1917]"
            >
              @gognaa original <ExternalLink className="w-3 h-3" />
            </a>
            {catalog.meta.additionalAttributions.map((a) => (
              <a
                key={a.id}
                href={a.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1C1917]"
              >
                @{a.id}_ original <ExternalLink className="w-3 h-3" />
              </a>
            ))}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1C1917]"
            >
              MIT · GitHub <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

      <MechanicModal
        mechanic={selectedMechanic}
        lang={lang}
        onClose={() => setSelectedId(null)}
        onNavigate={(id) => setSelectedId(id)}
      />
    </div>
  );
}
