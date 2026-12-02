import { useState } from 'react';
import { Search } from 'lucide-react';
import { PROJECTS_DATA } from '../data/clubData';

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'Featured', label: 'Club Showcases' },
  { id: 'Mechanical & IIoT', label: 'Mechanical & IIoT' },
  { id: 'Climate & Energy', label: 'Climate & Energy' },
  { id: 'LLMs & NLP', label: 'LLMs & NLP' },
];

export default function ProjectsSection({ onInspectProject }) {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.trim().toLowerCase();
  const filtered = PROJECTS_DATA.filter((p) => {
    const matchCat = filter === 'all' || p.category === filter;
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.authors.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  return (
    <section id="projects" className="py-24 lg:py-32 section-alt border-t relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill theme-accent font-semibold text-xs font-mono shadow-sm">
              CLUB SHOWCASES &amp; HACKATHON PROBLEM TRACKS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold theme-text-primary">
              Projects &amp; <span className="text-gradient-teal">Research Showcase</span>
            </h2>
            <p className="theme-text-secondary leading-relaxed text-sm sm:text-base max-w-2xl">
              Explore our flagship club builds alongside the 6 applied ML &amp; mechanical engineering problem tracks
              from the AIML Student Club archive.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 theme-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="projectSearchInput"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, models, tracks..."
                className="pl-9 pr-3 py-2.5 rounded-xl glass-input text-xs sm:text-sm focus:outline-none focus:border-white/60 w-64 sm:w-72 transition"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`proj-filter-btn px-3.5 py-2 rounded-xl text-xs font-mono transition ${
                filter === tab.id ? 'glass-btn-primary font-bold' : 'glass-btn-secondary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div id="projectsGridContainer" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-scene">
          {filtered.length === 0 ? (
            <div className="col-span-full glass-panel rounded-2xl p-8 text-center theme-text-muted font-mono text-sm">
              No matching club projects found. Try clearing your filter or search query!
            </div>
          ) : (
            filtered.map((p) => (
              <div
                key={p.id}
                className="glass-panel tilt-3d-card rounded-2xl p-5 flex flex-col justify-between space-y-4 group hover:-translate-y-1"
              >
                <div className="space-y-3 tilt-3d-pop">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full glass-pill theme-accent font-mono text-[10px] font-semibold uppercase">
                      {p.badge}
                    </span>
                    <span className="text-[11px] font-mono theme-warm font-semibold">{p.metrics}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg theme-text-primary transition">{p.title}</h3>
                  <p className="text-xs theme-text-secondary leading-relaxed">{p.description}</p>
                </div>
                <div className="space-y-3 pt-2 border-t theme-border tilt-3d-pop">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded glass-nested text-[10px] font-mono theme-text-secondary">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono theme-text-muted">
                    <span className="truncate pr-2">👤 {p.authors}</span>
                    <button
                      onClick={() => onInspectProject(p)}
                      className="inspect-proj-btn theme-accent font-semibold hover:underline shrink-0"
                    >
                      Inspect →
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
