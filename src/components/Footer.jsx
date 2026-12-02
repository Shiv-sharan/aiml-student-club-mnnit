import { Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass-header border-t py-10 text-xs theme-text-muted relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg glass-pill flex items-center justify-center">
            <Cpu className="w-4 h-4 theme-accent" />
          </div>
          <div>
            <div className="font-display font-bold theme-text-primary">
              AIML Student Club — Mechanical Engineering
            </div>
            <div>Motilal Nehru National Institute of Technology (MNNIT), Allahabad • Prayagraj, India</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 font-mono">
          <a href="#upcoming-events" className="hover:theme-accent transition">
            Events
          </a>
          <a href="#projects" className="hover:theme-accent transition">
            Projects
          </a>
          <a href="#resources" className="hover:theme-accent transition">
            Resources
          </a>
          <a href="#team" className="hover:theme-accent transition">
            Team
          </a>
          <a href="mailto:aiml.taskforce@gmail.com" className="hover:theme-warm transition">
            aiml.taskforce@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
