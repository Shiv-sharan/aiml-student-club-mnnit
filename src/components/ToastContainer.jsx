export default function ToastContainer({ toasts }) {
  return (
    <div id="toastContainer" className="fixed top-20 right-5 z-50 space-y-2 pointer-events-none">
      {toasts.map((t) => {
        const borderCol = t.type === 'amber' ? 'border-amber-400/50 theme-warm' : 'border-white/35 theme-accent';
        const dotCol = t.type === 'amber' ? 'bg-amber-400' : 'bg-zinc-200';
        return (
          <div
            key={t.id}
            className={`glass-panel px-4 py-3 rounded-xl border ${borderCol} shadow-xl text-xs font-mono flex items-center gap-2 transition-all duration-300 pointer-events-auto theme-text-primary`}
          >
            <span className={`w-2 h-2 rounded-full ${dotCol} animate-ping`} />
            <span>{t.message}</span>
          </div>
        );
      })}
    </div>
  );
}
