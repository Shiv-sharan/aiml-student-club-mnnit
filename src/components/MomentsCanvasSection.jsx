import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ImagePlus, Layers, RefreshCw, Trash2 } from 'lucide-react';

const DECK_FAN_ANGLES = [-7, 4.5, -3.5, 6, -2.5, 3, -5, 4];

export default function MomentsCanvasSection({
  moments,
  onOpenAddMoment,
  onInspectMoment,
  onRemoveCustomMoment,
  onShowToast,
}) {
  const [isStacked, setIsStacked] = useState(true);
  const [stackOffsets, setStackOffsets] = useState({});
  const viewportRef = useRef(null);
  const gridRef = useRef(null);
  const cardRefs = useRef({});
  const hasAutoDealtRef = useRef(false);
  const replayTimerRef = useRef(null);

  // Measure vector from each card's grid slot to the central deck pile
  function computeDeckOffsets() {
    const grid = gridRef.current;
    if (!grid) return;
    const centerX = grid.clientWidth / 2;
    const centerY = grid.clientHeight / 2;
    const mid = (moments.length - 1) / 2;
    const next = {};

    moments.forEach((m, idx) => {
      const el = cardRefs.current[m.id];
      if (!el) return;
      const cardCenterX = el.offsetLeft + el.offsetWidth / 2;
      const cardCenterY = el.offsetTop + el.offsetHeight / 2;
      const stackStepX = (idx - mid) * 3;
      const stackStepY = (idx - mid) * 2.5;
      next[m.id] = {
        dx: centerX - cardCenterX + stackStepX,
        dy: centerY - cardCenterY + stackStepY,
        angle: idx === 0 ? 0 : DECK_FAN_ANGLES[idx % DECK_FAN_ANGLES.length],
        scale: Math.max(0.9, 1 - idx * 0.012),
      };
    });

    setStackOffsets(next);
  }

  useLayoutEffect(() => {
    computeDeckOffsets();
    const handleResize = () => computeDeckOffsets();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [moments]);

  // Trigger the card-deck deal automatically when the visitor scrolls onto the section
  useEffect(() => {
    const target = viewportRef.current;
    if (!target) return undefined;

    let dealTimer = null;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !hasAutoDealtRef.current) {
          hasAutoDealtRef.current = true;
          computeDeckOffsets();
          dealTimer = setTimeout(() => {
            setIsStacked(false);
          }, 220);
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
      if (dealTimer) clearTimeout(dealTimer);
      if (replayTimerRef.current) clearTimeout(replayTimerRef.current);
    };
  }, []);

  function handleReplayDeal() {
    if (replayTimerRef.current) clearTimeout(replayTimerRef.current);
    computeDeckOffsets();
    setIsStacked(true);
    replayTimerRef.current = setTimeout(() => {
      setIsStacked(false);
      onShowToast('Dealt Club Moments card deck.');
    }, 520);
  }

  function handleToggleDeck() {
    if (replayTimerRef.current) clearTimeout(replayTimerRef.current);
    computeDeckOffsets();
    setIsStacked((prev) => !prev);
  }

  return (
    <section id="moments-canvas" className="py-24 lg:py-32 section-alt border-y relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill theme-accent font-semibold text-xs font-mono shadow-sm">
              <Layers className="w-3.5 h-3.5" />
              INTERACTIVE CARD DECK • CLUB MOMENTS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold theme-text-primary">
              Club <span className="text-gradient-copper">Moments &amp; 3D Lab Canvas</span>
            </h2>
            <p className="theme-text-secondary leading-relaxed text-sm max-w-2xl">
              Cards gather as a deck and deal out smoothly as you arrive on the page — replay the deal, toggle stack
              view, click any card to inspect, or add your own club photos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              id="momentDealReplayBtn"
              onClick={handleReplayDeal}
              className="px-3.5 py-2 rounded-xl glass-btn-primary font-semibold text-xs font-mono flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Deal Deck</span>
            </button>
            <button
              id="momentDeckToggleBtn"
              onClick={handleToggleDeck}
              className="px-3.5 py-2 rounded-xl glass-btn-secondary text-xs font-mono flex items-center gap-1.5 transition"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isStacked ? 'Spread Cards' : 'Stack Deck'}</span>
            </button>
            <button
              id="openAddMomentModalBtn"
              onClick={onOpenAddMoment}
              className="px-3.5 py-2 rounded-xl text-xs font-mono font-semibold glass-pill theme-accent hover:border-white/45 flex items-center gap-1.5 transition"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>+ Add Image</span>
            </button>
          </div>
        </div>

        <div
          id="momentViewport"
          ref={viewportRef}
          className="moment-viewport glass-panel relative w-full min-h-[540px] py-10 rounded-3xl"
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: 'radial-gradient(var(--accent-primary) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          <div id="momentStage" className="moment-stage w-full h-full flex items-center justify-center pb-12">
            <div id="momentCardsGrid" ref={gridRef} className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-6 max-w-5xl w-full">
              {moments.map((m, idx) => {
                const offset = stackOffsets[m.id] || { dx: 0, dy: 0, angle: 0, scale: 1 };
                const cardTransform = isStacked
                  ? `translate3d(${offset.dx.toFixed(1)}px, ${offset.dy.toFixed(1)}px, 0) rotate(${offset.angle}deg) scale(${offset.scale})`
                  : 'translate3d(0px, 0px, 0) rotate(0deg) scale(1)';

                return (
                  <div
                    key={m.id}
                    ref={(el) => {
                      if (el) cardRefs.current[m.id] = el;
                      else delete cardRefs.current[m.id];
                    }}
                    data-moment-id={m.id}
                    style={{
                      transform: cardTransform,
                      transitionDelay: isStacked ? `${Math.max(0, (moments.length - 1 - idx) * 35)}ms` : `${idx * 95}ms`,
                      zIndex: isStacked ? moments.length - idx : 1,
                    }}
                    onClick={() => {
                      if (isStacked) {
                        handleToggleDeck();
                      } else {
                        onInspectMoment(m);
                      }
                    }}
                    className={`moment-deck-card ${isStacked ? '' : 'is-dealt'} glass-panel rounded-xl overflow-hidden cursor-pointer flex flex-col justify-between relative`}
                  >
                    <div className="relative h-32 overflow-hidden bg-neutral-950">
                      <img src={m.image} alt={m.title} className="w-full h-full object-cover pointer-events-none" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/85 border border-white/25 text-[10px] font-mono text-zinc-200 max-w-[75%] truncate">
                        {m.tag}
                      </span>
                      {m.isCustom && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveCustomMoment(m.id);
                          }}
                          className="delete-moment-btn absolute top-2 right-2 p-1.5 rounded-md bg-black/85 border border-rose-400/50 text-rose-300 hover:bg-rose-500/30 transition z-20"
                          title="Remove added image"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/85 border border-amber-400/40 text-[10px] font-mono text-amber-300 font-bold">
                        {m.metric}
                      </span>
                    </div>
                    <div className="p-3.5 space-y-1">
                      <h4 className="font-display font-bold text-sm theme-text-primary">{m.title}</h4>
                      <p className="text-xs theme-text-muted leading-snug">{m.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="absolute bottom-3 inset-x-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none text-[11px] font-mono theme-text-muted glass-nested px-3.5 py-2 rounded-xl">
            <span>
              {isStacked
                ? '🃏 Stacked Card Deck ready — click the deck or "Spread Cards" to deal'
                : '🃏 Dealt cleanly — click any card to inspect or "Deal Deck" to replay'}
            </span>
            <span id="momentCoordsReadout" className="theme-accent font-semibold">
              DECK: {moments.length} CARDS • MODE: {isStacked ? 'STACKED' : 'DEALT'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
