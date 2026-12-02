import { ArrowRight, Database, ExternalLink, GraduationCap, PlayCircle, Wrench } from 'lucide-react';
import { RESOURCE_CARD_PILLARS } from '../data/clubData';

const TONE_MAP = {
  accent: {
    Icon: GraduationCap,
    iconWrap: 'glass-nested border theme-border theme-accent',
    badgeClass: 'theme-accent',
    linkClass: 'hover:border-white/45 theme-accent',
  },
  warm: {
    Icon: Database,
    iconWrap: 'bg-amber-500/15 border border-amber-400/30 theme-warm',
    badgeClass: 'theme-warm',
    linkClass: 'hover:border-amber-400/50 theme-warm',
  },
  emerald: {
    Icon: Wrench,
    iconWrap: 'bg-emerald-500/15 border border-emerald-400/30 text-emerald-400',
    badgeClass: 'text-emerald-400',
    linkClass: 'hover:border-emerald-400/50 text-emerald-400',
  },
  purple: {
    Icon: PlayCircle,
    iconWrap: 'bg-purple-500/15 border border-purple-400/30 text-purple-400',
    badgeClass: 'text-purple-400',
    linkClass: 'hover:border-purple-400/50 text-purple-400',
  },
};

export default function ResourcesSection({ onOpenTrack }) {
  return (
    <section id="resources" className="py-24 lg:py-32 relative z-10 border-t theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill theme-accent font-semibold text-xs font-mono shadow-sm">
            DIRECT CURATED LEARNING TRACKS • ZERO TO PINNs
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold theme-text-primary">
            Learning <span className="text-gradient-copper">Resources &amp; Courses Hub</span>
          </h2>
          <p className="theme-text-secondary leading-relaxed text-sm sm:text-base max-w-3xl">
            Access every curated course, mechanical engineering dataset, MathWorks MATLAB Onramp, YouTube playlist,
            and PDF notes directly from here — no external portal hops needed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-scene">
          {RESOURCE_CARD_PILLARS.map((pillar) => {
            const tone = TONE_MAP[pillar.tone] || TONE_MAP.accent;
            const IconComponent = tone.Icon;
            return (
              <div
                key={pillar.key}
                className="glass-panel tilt-3d-card rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3 tilt-3d-pop">
                  <div className="flex items-center justify-between">
                    <span className={`p-2.5 rounded-xl ${tone.iconWrap}`}>
                      <IconComponent className="w-6 h-6" />
                    </span>
                    <span className={`text-xs font-mono ${tone.badgeClass} glass-pill px-2.5 py-1 rounded-full`}>
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold theme-text-primary">{pillar.title}</h3>
                  <p className="text-sm theme-text-secondary leading-relaxed">{pillar.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono">
                    {pillar.quickLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-2.5 py-1 rounded-lg glass-nested ${tone.linkClass} inline-flex items-center gap-1 transition`}
                      >
                        {link.label} <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => onOpenTrack(pillar.key)}
                  className="resource-modal-btn w-full py-2.5 px-4 rounded-xl glass-btn-primary font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition tilt-3d-pop"
                >
                  <span>{pillar.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
