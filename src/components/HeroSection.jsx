import { useEffect, useRef } from 'react';
import { Boxes, CalendarClock, Compass, Eye, Orbit } from 'lucide-react';
import { ICOSAHEDRON_EDGES, ICOSAHEDRON_VERTS, project3D } from '../utils/canvas3d';

export default function HeroSection({ eventCount, onScrollTo }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const heroCanvas = canvasRef.current;
    if (!heroCanvas) return undefined;
    const hCtx = heroCanvas.getContext('2d');
    if (!hCtx) return undefined;

    let nodes = [];
    let animId = 0;
    let tick = 0;
    let pointerNormX = 0;
    let pointerNormY = 0;

    function resizeCanvas() {
      heroCanvas.width = heroCanvas.parentElement?.clientWidth || 800;
      heroCanvas.height = heroCanvas.parentElement?.clientHeight || 520;
      nodes = Array.from({ length: 38 }, () => ({
        x: Math.random() * heroCanvas.width,
        y: Math.random() * heroCanvas.height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: Math.random() * 2 + 1.2,
        isWarm: Math.random() > 0.72,
      }));
    }

    function handleMouseMove(e) {
      pointerNormX = (e.clientX / (window.innerWidth || 1) - 0.5) * 0.45;
      pointerNormY = (e.clientY / (window.innerHeight || 1) - 0.5) * 0.45;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);

    function animate() {
      tick += 0.03;
      const isLight = document.documentElement.classList.contains('light-theme');

      hCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > heroCanvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > heroCanvas.height) n.vy *= -1;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * (isLight ? 0.24 : 0.28);
            hCtx.strokeStyle = isLight
              ? n.isWarm
                ? `rgba(156, 107, 67, ${alpha})`
                : `rgba(2, 132, 199, ${alpha})`
              : n.isWarm
                ? `rgba(251, 191, 36, ${alpha})`
                : `rgba(255, 255, 255, ${alpha})`;
            hCtx.lineWidth = 1;
            hCtx.beginPath();
            hCtx.moveTo(n.x, n.y);
            hCtx.lineTo(m.x, m.y);
            hCtx.stroke();
          }
        }
        hCtx.fillStyle = isLight ? (n.isWarm ? '#9C6B43' : '#0284C7') : n.isWarm ? '#FBBF24' : '#E4E4E7';
        hCtx.beginPath();
        hCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        hCtx.fill();
      }

      const icoScale = Math.min(heroCanvas.width, heroCanvas.height) * 0.22;
      const icoX = heroCanvas.width * 0.78;
      const icoY = heroCanvas.height * 0.48;
      const ax = tick * 0.42 + pointerNormY;
      const ay = tick * 0.62 + pointerNormX;
      const projVerts = ICOSAHEDRON_VERTS.map(([vx, vy, vz]) =>
        project3D(vx, vy, vz, ax, ay, icoScale, icoX, icoY, 420)
      );

      hCtx.strokeStyle = isLight ? 'rgba(156, 107, 67, 0.28)' : 'rgba(255, 255, 255, 0.28)';
      hCtx.lineWidth = 1.25;
      ICOSAHEDRON_EDGES.forEach(([a, b]) => {
        hCtx.beginPath();
        hCtx.moveTo(projVerts[a].x, projVerts[a].y);
        hCtx.lineTo(projVerts[b].x, projVerts[b].y);
        hCtx.stroke();
      });
      projVerts.forEach((p) => {
        hCtx.fillStyle = isLight ? '#9C6B43' : '#F4F4F5';
        hCtx.beginPath();
        hCtx.arc(p.x, p.y, p.z > 0 ? 2.8 : 1.8, 0, Math.PI * 2);
        hCtx.fill();
      });

      animId = requestAnimationFrame(animate);
    }

    animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <section id="hero" className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32 perspective-scene">
        <div className="absolute inset-x-0 bottom-0 h-80 grid-3d-floor pointer-events-none opacity-65" />
        <canvas ref={canvasRef} id="heroNeuralCanvas" className="absolute inset-0 w-full h-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-8 text-left">
              <div className="inline-flex flex-wrap items-center gap-2.5 px-4 py-2 rounded-full glass-pill text-xs font-mono shadow-sm">
                <span className="w-2 h-2 rounded-full bg-zinc-200 animate-pulse" />
                <span className="theme-accent font-semibold tracking-wide">DEPT. OF MECHANICAL ENGINEERING</span>
                <span className="theme-text-muted">•</span>
                <span className="theme-text-secondary font-medium">MNNIT ALLAHABAD</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.15rem] font-bold tracking-tight leading-[1.12] theme-text-primary max-w-4xl">
                WHERE <span className="text-gradient-teal">PHYSICAL LAWS</span> MEET{' '}
                <span className="text-gradient-copper">NEURAL INTELLIGENCE.</span>
              </h1>

              <p className="text-base sm:text-xl theme-text-secondary max-w-3xl leading-relaxed font-normal">
                The official{' '}
                <strong className="theme-text-primary font-semibold">
                  AIML Student Club of Mechanical Engineering at MNNIT Allahabad
                </strong>{' '}
                — bridging classical thermodynamics, fluid mechanics, and CAD with Deep Learning,
                Physics-Informed Neural Networks (SciML), and Autonomous Robotics.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  id="heroJumpEventsBtn"
                  onClick={() => onScrollTo('upcoming-events')}
                  className="px-6 py-3.5 rounded-xl glass-btn-primary font-display font-semibold text-sm transition flex items-center gap-2.5 hover:scale-[1.02]"
                >
                  <CalendarClock className="w-4 h-4" />
                  <span>Explore Upcoming Events</span>
                  <span id="heroLiveCountBadge" className="px-2 py-0.5 text-[10px] font-mono bg-black/25 text-white rounded-md">
                    {eventCount} LIVE
                  </span>
                </button>
                <button
                  id="heroExploreMomentsBtn"
                  onClick={() => onScrollTo('moments-canvas')}
                  className="px-6 py-3.5 rounded-xl glass-btn-secondary font-display font-semibold text-sm transition flex items-center gap-2 hover:scale-[1.02]"
                >
                  <Orbit className="w-4 h-4 theme-warm" />
                  <span>Launch 3D Moments</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 hidden lg:flex items-center justify-center">
              <div
                id="hero3DWidget"
                className="tilt-3d-card float-3d-badge glass-panel rounded-3xl p-6 w-full max-w-xs space-y-4 text-center relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                <div className="w-16 h-16 mx-auto rounded-2xl glass-nested flex items-center justify-center tilt-3d-pop border border-white/20">
                  <Boxes className="w-8 h-8 theme-accent" />
                </div>
                <div className="tilt-3d-pop space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-widest theme-warm">3D SCIML CORE</div>
                  <div className="font-display text-xl font-bold theme-text-primary">AIML Student Club</div>
                  <p className="text-xs theme-text-muted leading-relaxed">
                    Interactive 3D spatial labs, live PDE solvers, and transparent glassmorphic workspace.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 tilt-3d-pop text-[10px] font-mono">
                  <div className="glass-nested rounded-lg py-2 px-1">
                    <div className="theme-accent font-bold text-sm">5</div>
                    <div className="theme-text-muted">Domains</div>
                  </div>
                  <div className="glass-nested rounded-lg py-2 px-1">
                    <div className="theme-warm font-bold text-sm">8</div>
                    <div className="theme-text-muted">Projects</div>
                  </div>
                  <div className="glass-nested rounded-lg py-2 px-1">
                    <div className="text-emerald-400 font-bold text-sm">17</div>
                    <div className="theme-text-muted">Team</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 pt-12">
            <div className="glass-panel tilt-3d-card rounded-2xl p-7 sm:p-8 space-y-3">
              <div className="flex items-center justify-between tilt-3d-pop">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg glass-nested theme-accent font-mono text-xs uppercase tracking-wider font-semibold">
                  <Eye className="w-4 h-4" />
                  <span>Our Vision</span>
                </div>
                <span className="text-xs font-mono theme-text-muted">MED // 01</span>
              </div>
              <p className="text-sm sm:text-base theme-text-secondary leading-relaxed tilt-3d-pop">
                &ldquo;To establish MNNIT Mechanical Engineering as a premier hub of computational intelligence,
                where physical laws meet data-driven discovery to build next-generation engineered systems.&rdquo;
              </p>
            </div>

            <div className="glass-panel tilt-3d-card rounded-2xl p-7 sm:p-8 space-y-3">
              <div className="flex items-center justify-between tilt-3d-pop">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg glass-nested theme-warm font-mono text-xs uppercase tracking-wider font-semibold">
                  <Compass className="w-4 h-4" />
                  <span>Our Mission</span>
                </div>
                <span className="text-xs font-mono theme-text-muted">MED // 02</span>
              </div>
              <p className="text-sm sm:text-base theme-text-secondary leading-relaxed tilt-3d-pop">
                &ldquo;Bridge the skill gap from classical thermodynamics and CAD to Python and Deep Learning.
                Build practical systems like predictive maintenance algorithms and autonomous rovers.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="py-4 border-y theme-border overflow-hidden select-none backdrop-blur-md" style={{ background: 'var(--bg-marquee)' }}>
        <div className="marquee-track-left flex items-center gap-8 text-xs font-mono tracking-widest uppercase">
          <span className="theme-text-primary font-bold">AIML STUDENT CLUB MNNIT ALLAHABAD</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-muted">PHYSICS-INFORMED ML (SciML)</span>
          <span className="theme-accent">✦</span>
          <span className="theme-accent font-bold">ROBOTICS &amp; AUTONOMOUS SYSTEMS</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-muted">PREDICTIVE MAINTENANCE (IIoT)</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-primary font-bold">GENERATIVE CAD DESIGN</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-muted">VISION IN MANUFACTURING</span>
          <span className="theme-accent">✦</span>
          <span className="theme-warm font-bold">PEER MENTORING CLASSES</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-muted">MECH-AI HACKATHON 2026</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-primary font-bold">AIML STUDENT CLUB MNNIT ALLAHABAD</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-muted">PHYSICS-INFORMED ML (SciML)</span>
          <span className="theme-accent">✦</span>
          <span className="theme-accent font-bold">ROBOTICS &amp; AUTONOMOUS SYSTEMS</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-muted">PREDICTIVE MAINTENANCE (IIoT)</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-primary font-bold">GENERATIVE CAD DESIGN</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-muted">VISION IN MANUFACTURING</span>
          <span className="theme-accent">✦</span>
          <span className="theme-warm font-bold">PEER MENTORING CLASSES</span>
          <span className="theme-accent">✦</span>
          <span className="theme-text-muted">MECH-AI HACKATHON 2026</span>
          <span className="theme-accent">✦</span>
        </div>
      </div>
    </>
  );
}
