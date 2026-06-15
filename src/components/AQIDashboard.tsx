import type { AQIData } from '../types/weather';

interface AQIDashboardProps {
  aqi: AQIData;
}

export default function AQIDashboard({ aqi }: AQIDashboardProps) {
  // Clamp indicator position to 0–100%
  const indicatorPct = Math.min(100, Math.max(0, (aqi.aqi / 500) * 100));

  return (
    <div className="glass-card">
      {/* AQI value and category */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-slate-400 uppercase tracking-wider mb-1">Air Quality Index</p>
          <p className="text-5xl font-bold text-white leading-none">{aqi.aqi}</p>
        </div>
        <span className="text-sm font-semibold text-cyan-300 text-right max-w-[120px] leading-snug">
          {aqi.category}
        </span>
      </div>

      {/* Severity gradient bar */}
      <div className="aqi-bar mb-6">
        <div
          className="aqi-bar-indicator"
          style={{ left: `${indicatorPct}%` }}
        />
      </div>

      {/* Individual pollutant readings */}
      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col items-center bg-white/5 rounded-xl p-3">
          <span className="text-xs text-slate-400 mb-1">PM2.5</span>
          <span className="text-lg font-semibold text-white">{aqi.pm25}</span>
          <span className="text-xs text-slate-500">µg/m³</span>
        </div>
        <div className="flex flex-col items-center bg-white/5 rounded-xl p-3">
          <span className="text-xs text-slate-400 mb-1">PM10</span>
          <span className="text-lg font-semibold text-white">{aqi.pm10}</span>
          <span className="text-xs text-slate-500">µg/m³</span>
        </div>
        <div className="flex flex-col items-center bg-white/5 rounded-xl p-3">
          <span className="text-xs text-slate-400 mb-1">NO₂</span>
          <span className="text-lg font-semibold text-white">{aqi.no2}</span>
          <span className="text-xs text-slate-500">µg/m³</span>
        </div>
      </div>
    </div>
  );
}
