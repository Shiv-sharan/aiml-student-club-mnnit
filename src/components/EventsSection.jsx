import { useEffect, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, PlusCircle, Timer } from 'lucide-react';

function getCountdownParts(targetIso, fallbackOffsetIdx) {
  if (!targetIso) return null;
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  let diff = Math.max(0, target - now);
  if (diff === 0) {
    diff = (fallbackOffsetIdx + 2) * 86400000 + (14 - (Math.floor(now / 1000) % 60)) * 1000;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / 1000 / 60) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return {
    days: `${String(days).padStart(2, '0')}d`,
    hours: `${String(hours).padStart(2, '0')}h`,
    mins: `${String(mins).padStart(2, '0')}m`,
    secs: `${String(secs).padStart(2, '0')}s`,
  };
}

export default function EventsSection({ events, onOpenEventDetails, onOpenAddEvent }) {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [eventFilter, setEventFilter] = useState('all');
  const [, setTickNow] = useState(Date.now());

  const safeIndex = events.length > 0 ? ((spotlightIndex % events.length) + events.length) % events.length : 0;
  const activeEvent = events[safeIndex] || events[0];
  const countdown = activeEvent ? getCountdownParts(activeEvent.countdownTarget, safeIndex) : null;

  useEffect(() => {
    const id = setInterval(() => setTickNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!autoplay || events.length <= 1) return undefined;
    const id = setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % events.length);
    }, 6500);
    return () => clearInterval(id);
  }, [autoplay, events.length]);

  const filteredEvents = events.filter((ev) => eventFilter === 'all' || ev.category === eventFilter);

  const filterTabs = [
    { id: 'all', label: 'All Events' },
    { id: 'Mentorship', label: 'Peer Mentoring' },
    { id: 'Hackathon', label: 'Hackathons' },
  ];

  return (
    <section id="upcoming-events" className="py-24 lg:py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill theme-accent font-semibold text-xs font-mono shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              FRONT-PAGE LIVE RADAR • EVENTS &amp; TRACKS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold theme-text-primary tracking-tight">
              Upcoming <span className="text-gradient-teal">Events &amp; Hackathons</span>
            </h2>
            <p className="theme-text-secondary leading-relaxed text-sm sm:text-base max-w-2xl">
              Explore our weekly peer mentoring classes and the flagship Mech-AI Hackathon 2026. Whether you are writing
              your first line of Python or building a physics-informed ML model, dive into the tracks below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setEventFilter(tab.id)}
                className={`event-filter-btn px-3.5 py-2 rounded-xl text-xs font-mono transition ${
                  eventFilter === tab.id ? 'glass-btn-primary font-bold' : 'glass-btn-secondary'
                }`}
              >
                {tab.label}
              </button>
            ))}
            <button
              id="openAddEventModalBtn"
              onClick={onOpenAddEvent}
              className="px-3.5 py-2 rounded-xl text-xs font-mono font-semibold glass-pill theme-accent hover:border-white/45 flex items-center gap-1.5 transition"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ Add Event</span>
            </button>
          </div>
        </div>

        {activeEvent && (
          <div className="animated-border-card">
            <div className="card-inner p-7 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-3">
                  <div className="relative rounded-xl overflow-hidden border border-white/15 h-60 sm:h-72 bg-neutral-950">
                    <img
                      id="spotlightEventImg"
                      src={activeEvent.image}
                      alt={activeEvent.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span
                        id="spotlightEventBadge"
                        className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-zinc-950 font-mono text-xs font-bold uppercase shadow"
                      >
                        {activeEvent.badge}
                      </span>
                      <span
                        id="spotlightEventMode"
                        className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-zinc-100 font-mono text-xs"
                      >
                        {activeEvent.venue}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-zinc-100 bg-black/80 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/15">
                      <span id="spotlightEventDateText">{activeEvent.dateText}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-1.5" id="spotlightDotsContainer">
                      {events.map((item, idx) => (
                        <button
                          key={item.id}
                          onClick={() => setSpotlightIndex(idx)}
                          className={`spot-dot-btn h-2 rounded-full transition-all ${
                            idx === safeIndex ? 'w-8 bg-zinc-200' : 'w-2 bg-zinc-500/40 hover:bg-zinc-400/70'
                          }`}
                          aria-label={`Select Event ${idx + 1}`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        id="prevSpotlightBtn"
                        onClick={() => setSpotlightIndex((prev) => (prev - 1 + events.length) % events.length)}
                        className="p-1.5 rounded-lg glass-pill theme-text-secondary hover:theme-text-primary transition"
                        aria-label="Previous Event"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        id="toggleAutoplaySpotlightBtn"
                        onClick={() => setAutoplay((prev) => !prev)}
                        className="px-2.5 py-1 rounded-lg glass-pill text-[11px] font-mono theme-accent transition"
                      >
                        Auto: {autoplay ? 'ON' : 'OFF'}
                      </button>
                      <button
                        id="nextSpotlightBtn"
                        onClick={() => setSpotlightIndex((prev) => (prev + 1) % events.length)}
                        className="p-1.5 rounded-lg glass-pill theme-text-secondary hover:theme-text-primary transition"
                        aria-label="Next Event"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span id="spotlightCategoryTag" className="text-xs font-mono uppercase tracking-wider theme-warm">
                      // UPCOMING EVENT SPOTLIGHT 0{safeIndex + 1} • {activeEvent.category.toUpperCase()}
                    </span>
                    {countdown && (
                      <div
                        id="spotlightCountdownBox"
                        className="flex items-center gap-2 glass-nested rounded-xl px-3 py-1.5 font-mono text-xs border border-white/20"
                      >
                        <Timer className="w-4 h-4 theme-accent" />
                        <span className="theme-text-muted">STARTS IN:</span>
                        <span className="theme-text-primary font-bold">{countdown.days}</span>:
                        <span className="theme-text-primary font-bold">{countdown.hours}</span>:
                        <span className="theme-text-primary font-bold">{countdown.mins}</span>:
                        <span className="theme-accent font-bold">{countdown.secs}</span>
                      </div>
                    )}
                  </div>

                  <h3 id="spotlightEventTitle" className="font-display text-2xl sm:text-3xl font-bold theme-text-primary leading-tight">
                    {activeEvent.title}
                  </h3>

                  <p id="spotlightEventDesc" className="theme-text-secondary text-sm sm:text-base leading-relaxed">
                    {activeEvent.description}
                  </p>

                  <div id="spotlightHighlights" className="flex flex-wrap gap-2">
                    {activeEvent.highlights.map((h) => (
                      <span key={h} className="px-2.5 py-1 rounded-lg glass-pill text-xs font-mono theme-accent">
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      id="spotlightSyllabusBtn"
                      onClick={() => onOpenEventDetails(activeEvent)}
                      className="px-6 py-3 rounded-xl glass-btn-primary font-display font-semibold text-sm transition flex items-center gap-2"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>View Schedule &amp; Syllabus</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div id="eventsGridContainer" className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl mx-auto">
          {filteredEvents.map((ev) => (
            <div
              key={ev.id}
              className="glass-panel tilt-3d-card rounded-2xl overflow-hidden flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-neutral-950">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-md border border-white/25 text-zinc-200 font-mono text-[10px] font-semibold uppercase">
                    {ev.category}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-md bg-black/80 backdrop-blur-md border border-amber-400/35 text-amber-300 font-mono text-[10px] font-semibold">
                    {ev.badge}
                  </span>
                </div>
                <div className="p-5 space-y-2.5 tilt-3d-pop">
                  <div className="text-xs font-mono theme-accent font-semibold">{ev.dateText}</div>
                  <h4 className="font-display font-bold text-lg theme-text-primary leading-snug transition">{ev.title}</h4>
                  <p className="text-xs theme-text-secondary line-clamp-3 leading-relaxed">{ev.description}</p>
                </div>
              </div>
              <div className="p-5 pt-0 space-y-3 tilt-3d-pop">
                <div className="text-[11px] font-mono theme-text-muted truncate">📍 {ev.venue}</div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => onOpenEventDetails(ev)}
                    className="event-card-details-btn flex-1 py-2.5 px-3 rounded-xl glass-btn-primary font-mono text-xs font-bold transition"
                  >
                    View Syllabus &amp; Tracks
                  </button>
                  <button
                    onClick={() => {
                      const idx = events.findIndex((item) => item.id === ev.id);
                      if (idx !== -1) setSpotlightIndex(idx);
                      document.getElementById('upcoming-events')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="event-card-focus-btn py-2.5 px-3 rounded-xl glass-btn-secondary text-xs font-mono transition"
                    title="Spotlight this event"
                  >
                    Spotlight
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
