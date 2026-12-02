import { useState } from 'react';
import { ArrowDownRight, ChevronRight, Cpu, Menu, Moon, Sparkles, Sun } from 'lucide-react';

export default function Navbar({ theme, onToggleTheme, onScrollTo }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (sectionId) => {
    onScrollTo(sectionId);
    setMobileOpen(false);
  };

  return (
    <>
      {/* TOP ANNOUNCEMENT BAR */}
      <div className="glass-topbar text-xs py-2.5 px-4 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-400 font-mono text-[11px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              LIVE AT MNNIT
            </span>
            <span className="theme-text-secondary font-medium">
              Upcoming tracks: <strong className="theme-text-primary">Peer Mentoring Classes (SciML &amp; Python)</strong> &amp;{' '}
              <strong className="theme-accent">Mech-AI Hackathon 2026 (03 Dec 2026 • 6-Hr Sprint)</strong>!
            </span>
          </div>
          <div className="flex items-center gap-5">
            <button
              id="topBarEventBtn"
              onClick={() => handleNav('upcoming-events')}
              className="theme-accent hover:opacity-80 font-mono font-semibold underline underline-offset-4 flex items-center gap-1 transition"
            >
              Explore Upcoming Events <ArrowDownRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* STICKY NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 glass-header shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button
            id="brandHomeBtn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3.5 text-left group focus:outline-none"
          >
            <div className="w-11 h-11 rounded-xl glass-btn-primary flex items-center justify-center transition transform group-hover:scale-105">
              <Cpu className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-lg sm:text-xl tracking-tight theme-text-primary">
                  AIML STUDENT CLUB
                </span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md glass-pill theme-accent font-semibold">
                  MED • MNNIT
                </span>
              </div>
              <p className="text-xs theme-text-muted hidden sm:block">Mechanical Engineering • MNNIT Allahabad</p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1.5 glass-pill rounded-full px-2 py-1.5">
            <button
              onClick={() => handleNav('upcoming-events')}
              className="nav-scroll-btn px-4 py-1.5 rounded-full text-xs font-semibold glass-btn-primary flex items-center gap-1.5 transition"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Upcoming Events
            </button>
            <button
              onClick={() => handleNav('moments-canvas')}
              className="nav-scroll-btn px-3.5 py-1.5 rounded-full text-xs font-medium theme-text-secondary hover:theme-text-primary hover:bg-white/10 transition flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 theme-accent" />
              Moments 3D
            </button>
            <button
              onClick={() => handleNav('domains')}
              className="nav-scroll-btn px-3.5 py-1.5 rounded-full text-xs font-medium theme-text-secondary hover:theme-text-primary hover:bg-white/10 transition"
            >
              Core Domains
            </button>
            <button
              onClick={() => handleNav('projects')}
              className="nav-scroll-btn px-3.5 py-1.5 rounded-full text-xs font-medium theme-text-secondary hover:theme-text-primary hover:bg-white/10 transition"
            >
              Projects &amp; Research
            </button>
            <button
              onClick={() => handleNav('resources')}
              className="nav-scroll-btn px-3.5 py-1.5 rounded-full text-xs font-medium theme-text-secondary hover:theme-text-primary hover:bg-white/10 transition"
            >
              Resources Hub
            </button>
            <button
              onClick={() => handleNav('team')}
              className="nav-scroll-btn px-3.5 py-1.5 rounded-full text-xs font-medium theme-text-secondary hover:theme-text-primary hover:bg-white/10 transition"
            >
              Our Team
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              id="themeToggleBtn"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-pill hover:border-white/35 text-xs font-mono font-semibold theme-text-primary transition"
              title="Switch Dark / Light Mode"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 theme-warm" />
              ) : (
                <Moon className="w-4 h-4 theme-accent" />
              )}
              <span id="themeToggleLabel">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <button
              id="mobileMenuBtn"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-xl glass-pill theme-text-primary"
              aria-label="Toggle Navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobileMenuDrawer" className="lg:hidden glass-modal-card border-b px-4 py-4 space-y-2 shadow-lg">
            <button
              onClick={() => handleNav('upcoming-events')}
              className="mobile-nav-btn w-full text-left px-3.5 py-2.5 rounded-xl glass-btn-primary font-medium text-sm flex items-center justify-between"
            >
              <span>🔥 Upcoming Events (Live)</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNav('moments-canvas')}
              className="mobile-nav-btn w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-white/10 theme-text-primary text-sm flex items-center justify-between"
            >
              <span>✨ Interactive 3D Moments (#/moment)</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNav('domains')}
              className="mobile-nav-btn w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-white/10 theme-text-primary text-sm flex items-center justify-between"
            >
              <span>⚙️ 5 Core SciML &amp; Robotics Domains</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNav('projects')}
              className="mobile-nav-btn w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-white/10 theme-text-primary text-sm flex items-center justify-between"
            >
              <span>🚀 Projects &amp; Research Showcase</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNav('resources')}
              className="mobile-nav-btn w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-white/10 theme-text-primary text-sm flex items-center justify-between"
            >
              <span>📚 Learning Resources &amp; MATLAB Hub</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNav('team')}
              className="mobile-nav-btn w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-white/10 theme-text-primary text-sm flex items-center justify-between"
            >
              <span>👥 Faculty Mentors &amp; Student Leads</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>
    </>
  );
}
