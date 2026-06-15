import { CloudRain, Thermometer, Droplets, Wind } from 'lucide-react';
import type { ZoneWeather, ZoneId } from '../types/weather';

interface AreaDetailPanelProps {
  zone: ZoneWeather;
  onSelectZone: (id: ZoneId) => void;
  allZones: ZoneWeather[];
}

export default function AreaDetailPanel({
  zone,
  onSelectZone,
  allZones,
}: AreaDetailPanelProps) {
  // Guard: fall back to first zone if current id is not found in allZones
  const displayZone = allZones.find((z) => z.id === zone.id) ?? allZones[0];

  return (
    <div className="glass-card">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Area Detail
      </h2>

      {/* Zone selector dropdown */}
      <select
        value={displayZone.id}
        onChange={(e) => onSelectZone(e.target.value as ZoneId)}
        className="w-full mb-5 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white
                   focus:outline-none focus:ring-2 focus:ring-cyan-400/50 cursor-pointer"
        aria-label="Select zone"
      >
        {allZones.map((z) => (
          <option key={z.id} value={z.id} className="bg-slate-900 text-white">
            {z.displayName}
          </option>
        ))}
      </select>

      {/* Metric cards grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {/* Rain probability */}
        <div className="flex items-center gap-2 bg-white/5 rounded-xl p-3">
          <CloudRain size={18} strokeWidth={1.5} className="text-cyan-400 shrink-0" />
          <div>
            <p className="text-xs text-slate-400">Rain</p>
            <p className="text-sm font-semibold text-white">{displayZone.rainProbability}%</p>
          </div>
        </div>

        {/* Temperature */}
        <div className="flex items-center gap-2 bg-white/5 rounded-xl p-3">
          <Thermometer size={18} strokeWidth={1.5} className="text-orange-400 shrink-0" />
          <div>
            <p className="text-xs text-slate-400">Temp</p>
            <p className="text-sm font-semibold text-white">{displayZone.temperature}°C</p>
          </div>
        </div>

        {/* Humidity */}
        <div className="flex items-center gap-2 bg-white/5 rounded-xl p-3">
          <Droplets size={18} strokeWidth={1.5} className="text-blue-400 shrink-0" />
          <div>
            <p className="text-xs text-slate-400">Humidity</p>
            <p className="text-sm font-semibold text-white">{displayZone.humidity}%</p>
          </div>
        </div>

        {/* Wind speed */}
        <div className="flex items-center gap-2 bg-white/5 rounded-xl p-3">
          <Wind size={18} strokeWidth={1.5} className="text-slate-300 shrink-0" />
          <div>
            <p className="text-xs text-slate-400">Wind</p>
            <p className="text-sm font-semibold text-white">{displayZone.windSpeed} km/h</p>
          </div>
        </div>
      </div>

      {/* Zone-specific alerts */}
      <div>
        <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">Zone Alerts</p>
        {displayZone.alerts.length > 0 ? (
          <ul className="flex flex-col gap-1">
            {displayZone.alerts.map((alert, idx) => (
              <li
                key={idx}
                className="text-xs text-yellow-300 bg-yellow-400/10 border border-yellow-400/20 rounded-lg px-3 py-1.5"
              >
                {alert}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-500">No zone alerts</p>
        )}
      </div>
    </div>
  );
}
