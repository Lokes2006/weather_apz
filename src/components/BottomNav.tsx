import { Home, MapPin, Wind, Leaf, Newspaper, type LucideIcon } from 'lucide-react';

type TabPage = 'home' | 'zones' | 'aqi' | 'crops' | 'news';

interface BottomNavProps {
  activeTab: TabPage;
  onTabChange: (tab: TabPage) => void;
}

const TABS: { id: TabPage; label: string; Icon: LucideIcon }[] = [
  { id: 'home',  label: 'Home',   Icon: Home },
  { id: 'zones', label: 'Zones',  Icon: MapPin },
  { id: 'aqi',   label: 'AQI',    Icon: Wind },
  { id: 'crops', label: 'Crops',  Icon: Leaf },
  { id: 'news',  label: 'News',   Icon: Newspaper },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 glass-dark border-t border-slate-700/50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label="Bottom navigation"
    >
      <div className="flex items-stretch">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className={`
                flex-1 flex flex-col items-center justify-center gap-1
                py-2 min-h-[56px]
                transition-colors duration-150
                ${isActive
                  ? 'text-cyan-400'
                  : 'text-slate-500 active:text-slate-300'}
              `}
            >
              {/* Active indicator dot */}
              <div className={`w-1 h-1 rounded-full mb-0.5 transition-opacity ${isActive ? 'bg-cyan-400 opacity-100' : 'opacity-0'}`} />
              <Icon size={22} strokeWidth={isActive ? 2 : 1.5} />
              <span className={`text-[10px] font-medium ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
