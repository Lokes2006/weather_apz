import { Cpu, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
}

function Header({ theme, onThemeToggle }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-40 glass-dark border-b border-slate-700/40 px-4 py-3 rounded-none"
      style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 12px)' }}
    >
      <div className="flex items-center justify-between gap-3">

        {/* Left — logo + title */}
        <div className="flex items-center gap-2 min-w-0">
          <Cpu className="w-6 h-6 text-cyan-400 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <div className="min-w-0">
            <p className="font-bold text-white text-sm leading-tight truncate">
              Mazhai Analytica
            </p>
            <p className="text-slate-500 text-[10px] leading-tight">Chennai Weather Intelligence</p>
          </div>
        </div>

        {/* Right — theme toggle */}
        <button
          onClick={onThemeToggle}
          aria-label="Toggle theme"
          className="flex items-center justify-center w-11 h-11 rounded-xl text-slate-300 hover:text-cyan-400 hover:bg-slate-700/50 active:scale-95 transition-all duration-200 focus:outline-none shrink-0"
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
