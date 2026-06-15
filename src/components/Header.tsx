import { Cpu, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
}

/**
 * Sticky top bar with glassmorphism styling, app branding, and theme toggle.
 * Min 44×44 px touch target on the toggle button for accessibility.
 */
function Header({ theme, onThemeToggle }: HeaderProps) {
  return (
    <header
      className="
        sticky top-0 z-40
        glass-dark backdrop-blur-xl
        border-b border-slate-700/40
        px-4 py-3
        rounded-none
      "
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-4">

        {/* Left — logo + title + badge */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Cpu icon */}
          <Cpu
            className="w-7 h-7 text-cyan-400 shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />

          {/* Title */}
          <span className="font-bold text-white text-base sm:text-lg leading-tight truncate">
            Mazhai Analytica – Chennai Weather Intelligence
          </span>

          {/* B.Sc badge */}
          <span
            className="
              hidden sm:inline-flex
              items-center
              px-2.5 py-0.5
              rounded-full
              text-xs font-medium
              text-slate-400
              border border-slate-600/60
              bg-slate-800/50
              whitespace-nowrap
              shrink-0
            "
          >
            B.Sc Project Sandbox
          </span>
        </div>

        {/* Right — theme toggle */}
        <button
          onClick={onThemeToggle}
          aria-label="Toggle theme"
          className="
            flex items-center justify-center
            min-w-[44px] min-h-[44px]
            rounded-xl
            text-slate-300
            hover:text-cyan-400
            hover:bg-slate-700/50
            active:scale-95
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-cyan-500/50
            shrink-0
          "
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Moon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>

      </div>
    </header>
  );
}

export default Header;
