import { Sun, CloudSun, Cloud, CloudRain, CloudLightning, Wind } from 'lucide-react';
import type { DailySlot, WeatherCondition } from '../types/weather';

function WeatherIcon({ condition }: { condition: WeatherCondition }) {
  const props = { size: 22, strokeWidth: 1.5 };
  switch (condition) {
    case 'Sunny':        return <Sun {...props} className="text-yellow-400" />;
    case 'Partly Cloudy':return <CloudSun {...props} className="text-yellow-300" />;
    case 'Cloudy':       return <Cloud {...props} className="text-slate-300" />;
    case 'Rainy':        return <CloudRain {...props} className="text-cyan-400" />;
    case 'Thunderstorm': return <CloudLightning {...props} className="text-violet-400" />;
    case 'Foggy':        return <Wind {...props} className="text-slate-400" />;
    default:             return <Sun {...props} className="text-yellow-400" />;
  }
}

export default function DailyForecast({ days }: { days: DailySlot[] }) {
  return (
    <div className="glass-card">
      <h2 className="text-slate-400 font-semibold mb-3 text-xs uppercase tracking-wider">7-Day Forecast</h2>
      {/* Horizontal scroll on small screens */}
      <div className="overflow-x-auto -mx-1">
        <div className="flex gap-2 px-1 pb-1" style={{ minWidth: 'max-content' }}>
          {days.map((day) => (
            <div
              key={day.dayName}
              className="glass flex flex-col items-center gap-1.5 px-3 py-3 min-w-[60px]"
            >
              <span className="text-[10px] font-medium text-slate-400 uppercase">{day.dayName}</span>
              <WeatherIcon condition={day.condition} />
              <span className="text-xs font-bold text-white">{day.highTemp}°</span>
              <span className="text-[10px] text-slate-500">{day.lowTemp}°</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
