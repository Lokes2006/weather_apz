import { CloudRain, Thermometer, Droplets, Wind } from 'lucide-react';
import type { ZoneWeather, ZoneId } from '../types/weather';

interface AreaDetailPanelProps {
  zone: ZoneWeather;
  onSelectZone: (id: ZoneId) => void;
  allZones: ZoneWeather[];
}

export default function AreaDetailPanel({ zone, onSelectZone, allZones }: AreaDetailPanelProps) {
  const displayZone = allZones.find((z) => z.id === zone.id) ?? allZones[0];

  const metrics = [
    { icon: <CloudRain size={16} strokeWidth={1.5} className="text-cyan-400" />,    label: 'Rain',     value: `${displayZone.rainProbability}%` },
    { icon: <Thermometer size={16} strokeWidth={1.5} className="text-orange-400" />, label: 'Temp',     value: `${displayZone.temperature}°C`    },
    { icon: <Droplets size={16} strokeWidth={1.5} className="text-blue-400" />,      label: 'Humidity', value: `${displayZone.humidity}%`         },
    { icon: <Wind size={16} strokeWidth={1.5} className="text-slate-300" />,         label: 'Wind',     value: `${displayZone.windSpeed} km/h`   },
  ];

  return (
    <div className="glass-card">
      <h2 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">Area Detail</h2>

      {/* Zone picker — native select is great on mobile */}
      <select
        value={displayZone.id}
        onChange={(e) => onSelectZone(e.target.value as ZoneId)}
        className="w-full mb-4 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 cursor-pointer min-h-[44px]"
        aria-label="Select zone"
      >
        {allZones.map((z) => (
          <option key={z.id} value={z.id} className="bg-slate-900 text-white">{z.displayName}</option>
        ))}
      </select>

      {/* 2×2 metric grid */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        {metrics.map(({ icon, label, value }) => (
          <div key={label} className="flex items-center gap-2 bg-white/5 rounded-xl p-3">
            {icon}
            <div>
              <p className="text-[10px] text-slate-400">{label}</p>
              <p className="text-xs font-semibold text-white">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Zone alerts */}
      <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-2">Zone Alerts</p>
      {displayZone.alerts.length > 0 ? (
        <ul className="flex flex-col gap-1">
          {displayZone.alerts.map((alert, idx) => (
            <li key={idx} className="text-[11px] text-yellow-300 bg-yellow-400/10 border border-yellow-400/20 rounded-lg px-3 py-1.5">
              {alert}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-slate-500">No zone alerts</p>
      )}
    </div>
  );
}
