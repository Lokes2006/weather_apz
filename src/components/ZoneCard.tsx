import { Sun, Cloud, CloudRain } from 'lucide-react';
import type { ZoneWeather } from '../types/weather';

interface ZoneCardProps {
  zone: ZoneWeather;
  isSelected: boolean;
  onSelect: () => void;
}

function ZoneWeatherIcon({ zone }: { zone: ZoneWeather }) {
  const props = { size: 24, strokeWidth: 1.5 };
  if (zone.rainProbability > 60) return <CloudRain {...props} className="text-cyan-400" />;
  if (zone.temperature >= 33)    return <Sun {...props} className="text-yellow-400" />;
  return <Cloud {...props} className="text-slate-300" />;
}

export default function ZoneCard({ zone, isSelected, onSelect }: ZoneCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      aria-label={`Select zone: ${zone.displayName}`}
      className={[
        'glass w-full text-left flex flex-col gap-1.5 p-3 min-h-[44px] transition-all duration-200 cursor-pointer rounded-xl',
        isSelected
          ? 'ring-2 ring-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.3)]'
          : 'active:bg-white/10',
      ].join(' ')}
    >
      <span className="text-xs font-semibold text-white leading-tight truncate">{zone.displayName}</span>
      <ZoneWeatherIcon zone={zone} />
      <div className="flex items-center justify-between mt-1">
        <span className="text-lg font-bold text-white">{zone.temperature}°</span>
        <span className="text-[10px] text-cyan-300">{zone.rainProbability}%</span>
      </div>
    </button>
  );
}
