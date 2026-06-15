import { Cpu } from 'lucide-react';

/**
 * Full-viewport loading overlay shown during the initial ~2s data fetch.
 * Uses the `.spin-slow` CSS class from index.css for the 3s rotation animation.
 */
function LoadingScreen() {
  return (
    <div
      className="
        fixed inset-0 z-50
        min-h-screen w-full
        flex items-center justify-center
        bg-gray-950
      "
      aria-live="polite"
      aria-label="Loading"
    >
      {/* Semi-transparent glassmorphism overlay */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />

      {/* Centred content */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Spinning Cpu icon */}
        <div className="w-16 h-16 text-cyan-400 spin-slow">
          <Cpu className="w-full h-full" strokeWidth={1.5} />
        </div>

        {/* Status text */}
        <p className="text-slate-400 text-sm font-medium tracking-wide">
          Initialising Telemetry…
        </p>
      </div>
    </div>
  );
}

export default LoadingScreen;
