import type { ZoneWeather, ZoneId } from '../types/weather';
import ZoneCard from './ZoneCard';

interface ZoneGridProps {
  zones: ZoneWeather[];
  selectedZone: ZoneId;
  onSelectZone: (id: ZoneId) => void;
}

export default function ZoneGrid({ zones, selectedZone, onSelectZone }: ZoneGridProps) {
  return (
    <div className="glass-card">
      <h2 className="text-slate-400 font-semibold mb-3 text-xs uppercase tracking-wider">Chennai Zones</h2>
      {/* 2-column grid — perfect for mobile */}
      <div className="grid grid-cols-2 gap-2">
        {zones.map((zone) => (
          <ZoneCard
            key={zone.id}
            zone={zone}
            isSelected={zone.id === selectedZone}
            onSelect={() => onSelectZone(zone.id)}
          />
        ))}
      </div>
    </div>
  );
}
