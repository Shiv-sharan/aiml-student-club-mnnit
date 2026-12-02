import { useEffect, useRef, useState } from 'react';
import { ImagePlus, Move3d, RefreshCw, Trash2 } from 'lucide-react';

export default function MomentsCanvasSection({
  moments,
  onOpenAddMoment,
  onInspectMoment,
  onRemoveCustomMoment,
  onShowToast,
}) {
  const [rot, setRot] = useState({ x: 6, y: -8 });
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1.0);
  const [autoDrift, setAutoDrift] = useState(true);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    if (!autoDrift) return undefined;
    let tick = 0;
    let animId = 0;
    function step() {
      tick += 0.03;
      if (!isDraggingRef.current) {
        setRot({
          y: -8 + Math.sin(tick * 0.4) * 5,
          x: 6 + Math.cos(tick * 0.32) * 3,
        });
      }
      animId = requestAnimationFrame(step);
    }
    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [autoDrift]);

  function handlePointerDown(e) {
    if (e.target.closest('button')) return;
    isDraggingRef.current = false;
    const startX = e.clientX;
    const startY = e.clientY;
    const initY = rot.y;
    const initX = rot.x;

    function onMove(ev) {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) isDraggingRef.current = true;
      setRot({
        y: Math.max(-28, Math.min(28, initY + dx * 0.08)),
        x: Math.max(-22, Math.min(22, initX - dy * 0.08)),
      });
    }

    function onUp() {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      setTimeout(() => {
        isDraggingRef.current = false;
      }, 50);
    }

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  function handleKeyDown(e) {
    if (e.key === 'ArrowLeft') {
      setPan((p) => ({ ...p, x: p.x + 24 }));
      e.preventDefault();
    } else if (e.key === 'ArrowRight') {
      setPan((p) => ({ ...p, x: p.x - 24 }));
      e.preventDefault();
    } else if (e.key === 'ArrowUp') {
      setPan((p) => ({ ...p, y: p.y + 24 }));
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      setPan((p) => ({ ...p, y: p.y - 24 }));
      e.preventDefault();
    } else if (e.key === 'Home') {
      handleReset();
      e.preventDefault();
    }
  }

  function handleReset() {
    setRot({ x: 6, y: -8 });
    setPan({ x: 0, y: 0 });
    setScale(1.0);
    onShowToast('3D Moment Gallery view reset to origin.');
  }

  return (
    <section id="moments-canvas" className="py-24 lg:py-32 section-alt border-y relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill theme-accent font-semibold text-xs font-mono shadow-sm">
              <Move3d className="w-3.5 h-3.5" />
              INTERACTIVE 3D SPATIAL GALLERY • #/MOMENT
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold theme-text-primary">
              Club <span className="text-gradient-copper">Moments &amp; 3D Lab Canvas</span>
            </h2>
            <p className="theme-text-secondary leading-relaxed text-sm max-w-2xl">
              Drag to rotate and pan the 3D spatial glass gallery, use arrow keys to explore our club&apos;s defining moments,
              research breakthroughs, and hackathon builds, or click any card to inspect.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              id="momentOrbitToggleBtn"
              onClick={() => setAutoDrift((prev) => !prev)}
              className="px-3.5 py-2 rounded-xl glass-btn-primary font-semibold text-xs font-mono flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Auto-Drift: {autoDrift ? 'ON' : 'OFF'}</span>
            </button>
            <button
              id="momentZoomInBtn"
              onClick={() => setScale((s) => Math.min(1.25, s + 0.08))}
              className="px-2.5 py-1.5 rounded-lg glass-pill theme-text-primary text-xs font-mono hover:border-white/35 transition"
              title="Zoom In"
            >
              Zoom +
            </button>
            <button
              id="momentZoomOutBtn"
              onClick={() => setScale((s) => Math.max(0.78, s - 0.08))}
              className="px-2.5 py-1.5 rounded-lg glass-pill theme-text-primary text-xs font-mono hover:border-white/35 transition"
              title="Zoom Out"
            >
              Zoom -
            </button>
            <button
              id="momentResetBtn"
              onClick={handleReset}
              className="px-3.5 py-2 rounded-xl glass-btn-secondary text-xs font-mono transition"
            >
              Reset View (Home)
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
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onKeyDown={handleKeyDown}
          className="moment-viewport glass-panel relative w-full min-h-[540px] py-10 rounded-3xl focus:outline-none focus:ring-2 focus:ring-white/30"
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              backgroundImage: 'radial-gradient(var(--accent-primary) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          <div
            id="momentStage"
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${scale}) rotateX(${rot.x.toFixed(1)}deg) rotateY(${rot.y.toFixed(1)}deg)`,
            }}
            className="moment-stage w-full h-full flex items-center justify-center pb-12"
          >
            <div id="momentCardsGrid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-6 max-w-5xl">
              {moments.map((m, idx) => {
                const zOffset = idx % 2 === 0 ? 14 : -10;
                return (
                  <div
                    key={m.id}
                    data-moment-id={m.id}
                    style={{ transform: `translateZ(${zOffset}px)` }}
                    onClick={() => {
                      if (!isDraggingRef.current) onInspectMoment(m);
                    }}
                    className="moment-card-3d glass-panel rounded-xl overflow-hidden cursor-pointer flex flex-col justify-between relative"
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
            <span>🖱️ Drag anywhere to rotate &amp; pan 3D space • Click any glass card for deep dive</span>
            <span id="momentCoordsReadout" className="theme-accent font-semibold">
              PITCH: {rot.x.toFixed(0)}° | YAW: {rot.y.toFixed(0)}° | ZOOM: {scale.toFixed(2)}x
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
