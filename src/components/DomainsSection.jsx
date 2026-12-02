import { useEffect, useRef, useState } from 'react';
import { CORE_DOMAINS } from '../data/clubData';
import { CUBE_EDGES, CUBE_VERTS, project3D } from '../utils/canvas3d';

export default function DomainsSection({ onShowToast }) {
  const [activeDomainId, setActiveDomainId] = useState('sciml');
  const perturbationRef = useRef(0);
  const canvasRef = useRef(null);

  const activeDomain = CORE_DOMAINS.find((item) => item.id === activeDomainId) || CORE_DOMAINS[0];

  useEffect(() => {
    perturbationRef.current = 1.0;
  }, [activeDomainId]);

  useEffect(() => {
    const domCanvas = canvasRef.current;
    if (!domCanvas) return undefined;
    const dCtx = domCanvas.getContext('2d');
    if (!dCtx) return undefined;

    let animId = 0;
    let tick = 0;

    function resize() {
      domCanvas.width = domCanvas.parentElement?.clientWidth || 600;
      domCanvas.height = domCanvas.parentElement?.clientHeight || 250;
    }

    resize();
    window.addEventListener('resize', resize);

    function animate() {
      tick += 0.03;
      if (perturbationRef.current > 0) {
        perturbationRef.current = Math.max(0, perturbationRef.current - 0.02);
      }

      const w = domCanvas.width;
      const h = domCanvas.height;
      dCtx.clearRect(0, 0, w, h);

      dCtx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      dCtx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 32) {
        dCtx.beginPath();
        dCtx.moveTo(gx, 0);
        dCtx.lineTo(gx, h);
        dCtx.stroke();
      }
      for (let gy = 0; gy < h; gy += 32) {
        dCtx.beginPath();
        dCtx.moveTo(0, gy);
        dCtx.lineTo(w, gy);
        dCtx.stroke();
      }

      const boost = 1 + perturbationRef.current * 1.4;
      if (activeDomainId === 'sciml') {
        for (let line = 0; line < 7; line += 1) {
          const baseY = (h / 8) * (line + 1);
          dCtx.strokeStyle = line % 2 === 0 ? '#E4E4E7' : '#FBBF24';
          dCtx.lineWidth = 1.8;
          dCtx.beginPath();
          for (let x = 0; x <= w; x += 8) {
            const distCenter = Math.abs(x - w * 0.45);
            const deflect =
              distCenter < 90
                ? Math.cos((distCenter / 90) * Math.PI * 0.5) * (line < 3.5 ? -22 : 22) * boost
                : 0;
            const wave = Math.sin(x * 0.025 - tick * 2.2 + line) * 4 * boost;
            const y = baseY + deflect + wave;
            if (x === 0) dCtx.moveTo(x, y);
            else dCtx.lineTo(x, y);
          }
          dCtx.stroke();
        }
        dCtx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        dCtx.strokeStyle = '#F4F4F5';
        dCtx.beginPath();
        dCtx.ellipse(w * 0.45, h * 0.5, 58, 18, -0.08, 0, Math.PI * 2);
        dCtx.fill();
        dCtx.stroke();
      } else if (activeDomainId === 'robotics') {
        const ox = w * 0.35;
        const oy = h * 0.75;
        const a1 = -1.1 + Math.sin(tick * 1.1) * 0.45 * boost;
        const a2 = 0.8 + Math.cos(tick * 1.5) * 0.55 * boost;
        const l1 = 68;
        const l2 = 58;
        const jx = ox + Math.cos(a1) * l1;
        const jy = oy + Math.sin(a1) * l1;
        const ex = jx + Math.cos(a1 + a2) * l2;
        const ey = jy + Math.sin(a1 + a2) * l2;

        dCtx.strokeStyle = '#E4E4E7';
        dCtx.lineWidth = 5;
        dCtx.beginPath();
        dCtx.moveTo(ox, oy);
        dCtx.lineTo(jx, jy);
        dCtx.lineTo(ex, ey);
        dCtx.stroke();

        dCtx.fillStyle = '#FBBF24';
        [
          [ox, oy],
          [jx, jy],
          [ex, ey],
        ].forEach(([px, py]) => {
          dCtx.beginPath();
          dCtx.arc(px, py, 6, 0, Math.PI * 2);
          dCtx.fill();
        });
      } else if (activeDomainId === 'gendesign') {
        const cScale = Math.min(w, h) * 0.24 * (1 + perturbationRef.current * 0.12);
        const pCube = CUBE_VERTS.map(([vx, vy, vz]) =>
          project3D(vx, vy, vz, tick * 0.55, tick * 0.8, cScale, w * 0.5, h * 0.52, 280)
        );
        dCtx.strokeStyle = '#E4E4E7';
        dCtx.lineWidth = 1.6;
        CUBE_EDGES.forEach(([a, b]) => {
          dCtx.beginPath();
          dCtx.moveTo(pCube[a].x, pCube[a].y);
          dCtx.lineTo(pCube[b].x, pCube[b].y);
          dCtx.stroke();
        });
        pCube.slice(0, 8).forEach((pt) => {
          dCtx.fillStyle = '#FBBF24';
          dCtx.beginPath();
          dCtx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
          dCtx.fill();
        });
      } else {
        dCtx.strokeStyle = '#E4E4E7';
        dCtx.lineWidth = 2;
        dCtx.beginPath();
        for (let x = 0; x < w; x += 5) {
          const y = h * 0.5 + Math.sin(x * 0.04 - tick * 2.5) * 32 * boost + Math.cos(x * 0.11 + tick) * 14;
          if (x === 0) dCtx.moveTo(x, y);
          else dCtx.lineTo(x, y);
        }
        dCtx.stroke();

        dCtx.strokeStyle = '#FBBF24';
        dCtx.beginPath();
        for (let x = 0; x < w; x += 5) {
          const y = h * 0.5 + Math.cos(x * 0.03 - tick * 1.8) * 24;
          if (x === 0) dCtx.moveTo(x, y);
          else dCtx.lineTo(x, y);
        }
        dCtx.stroke();
      }

      animId = requestAnimationFrame(animate);
    }

    animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [activeDomainId]);

  return (
    <section id="domains" className="py-24 lg:py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill theme-accent font-semibold text-xs font-mono shadow-sm">
            CORE RESEARCH PILLARS • MECHANICAL × AI
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold theme-text-primary">
            Five Core <span className="text-gradient-teal">Research &amp; Engineering Domains</span>
          </h2>
          <p className="theme-text-secondary leading-relaxed text-sm sm:text-base max-w-3xl">
            Select any of our 5 core domains from the MNNIT AIML Student Club curriculum below to inspect our toolstack
            and interact with a live physics/neural simulation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div id="domainListContainer" className="lg:col-span-5 space-y-3">
            {CORE_DOMAINS.map((d, idx) => {
              const isActive = d.id === activeDomainId;
              return (
                <button
                  key={d.id}
                  onClick={() => setActiveDomainId(d.id)}
                  className={`domain-select-btn w-full text-left p-4 rounded-xl transition-all ${
                    isActive ? 'glass-btn-primary shadow-lg' : 'glass-panel hover:border-white/35'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-mono ${isActive ? 'opacity-85 font-semibold' : 'theme-accent font-semibold'}`}>
                      0{idx + 1} // {d.title.toUpperCase()}
                    </span>
                    <span className={`text-xs font-mono ${isActive ? 'font-bold' : 'theme-text-muted'}`}>
                      {isActive ? 'ACTIVE →' : 'SELECT'}
                    </span>
                  </div>
                  <div className={`font-display font-bold text-base ${isActive ? '' : 'theme-text-primary'} mt-1`}>
                    {d.title}
                  </div>
                  <p className={`text-xs ${isActive ? 'opacity-90' : 'theme-text-muted'} mt-1 leading-relaxed`}>
                    {d.short}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 glass-panel rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b theme-border pb-4">
              <div>
                <span id="activeDomainCode" className="text-xs font-mono theme-warm uppercase">
                  {activeDomain.code}
                </span>
                <h3 id="activeDomainTitle" className="font-display text-2xl font-bold theme-text-primary mt-0.5">
                  {activeDomain.title}
                </h3>
              </div>
              <button
                id="triggerDomainPulseBtn"
                onClick={() => {
                  perturbationRef.current = 1.8;
                  onShowToast(`Injected physical perturbation into ${activeDomain.id.toUpperCase()} simulator!`);
                }}
                className="px-3 py-1.5 rounded-lg glass-pill theme-accent hover:border-white/45 text-xs font-mono font-semibold transition"
              >
                Inject Perturbation ⚡
              </button>
            </div>

            <p id="activeDomainDescription" className="theme-text-secondary text-sm sm:text-base leading-relaxed">
              {activeDomain.description}
            </p>

            <div className="relative rounded-2xl overflow-hidden border theme-border h-60 sm:h-72" style={{ background: 'var(--canvas-bg)' }}>
              <canvas ref={canvasRef} id="domainSimCanvas" className="w-full h-full block" />
              <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-lg text-[11px] font-mono text-zinc-200 font-semibold border border-white/15 shadow-sm">
                <span id="domainSimLabel">{activeDomain.simLabel}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="glass-nested rounded-xl p-3.5">
                <div className="text-xs font-mono theme-text-muted uppercase mb-2">Core Frameworks &amp; Tools</div>
                <div id="activeDomainTools" className="flex flex-wrap gap-1.5">
                  {activeDomain.tools.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md glass-pill theme-accent font-mono text-xs font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="glass-nested rounded-xl p-3.5">
                <div className="text-xs font-mono theme-text-muted uppercase mb-2">MNNIT Lab Applications</div>
                <div id="activeDomainApps" className="text-xs theme-text-secondary space-y-1">
                  {activeDomain.apps.map((a) => (
                    <div key={a}>{a}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
