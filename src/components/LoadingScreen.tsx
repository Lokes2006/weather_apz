import { Cpu } from 'lucide-react';

function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="flex flex-col items-center gap-5">
        {/* App icon */}
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-500/30 to-blue-600/30 border border-cyan-500/20 flex items-center justify-center">
          <Cpu className="w-10 h-10 text-cyan-400 spin-slow" strokeWidth={1.5} />
        </div>
        <div className="text-center">
          <p className="text-white font-bold text-lg">Mazhai Analytica</p>
          <p className="text-slate-500 text-xs mt-1">Loading weather data…</p>
        </div>
        {/* Progress dots */}
        <div className="flex gap-1.5">
          {[0, 0.2, 0.4].map((delay, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce"
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
