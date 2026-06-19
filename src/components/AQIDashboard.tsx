import type { AQIData } from '../types/weather';

export default function AQIDashboard({ aqi }: { aqi: AQIData }) {
  const indicatorPct = Math.min(100, Math.max(0, (aqi.aqi / 500) * 100));

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">Air Quality Index</p>
          <p className="text-5xl font-bold text-white leading-none">{aqi.aqi}</p>
        </div>
        <span className="text-xs font-semibold text-cyan-300 text-right max-w-[110px] leading-snug">
          {aqi.category}
        </span>
      </div>

      <div className="aqi-bar mb-5">
        <div className="aqi-bar-indicator" style={{ left: `${indicatorPct}%` }} />
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'PM2.5', value: aqi.pm25 },
          { label: 'PM10',  value: aqi.pm10 },
          { label: 'NO₂',   value: aqi.no2  },
        ].map(({ label, value }) => (
          <div key={label} className="flex flex-col items-center bg-white/5 rounded-xl p-2.5">
            <span className="text-[10px] text-slate-400 mb-0.5">{label}</span>
            <span className="text-base font-semibold text-white">{value}</span>
            <span className="text-[10px] text-slate-500">µg/m³</span>
          </div>
        ))}
      </div>
    </div>
  );
}
