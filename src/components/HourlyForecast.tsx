import { Sun, CloudSun, Cloud, CloudRain, CloudLightning, Wind } from 'lucide-react';
import type { HourlySlot, WeatherCondition } from '../types/weather';

function WeatherIcon({ condition }: { condition: WeatherCondition }) {
  const props = { size: 18, strokeWidth: 1.5 };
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

function formatHour(hour: number): string {
  if (hour === 0) return '12AM';
  if (hour === 12) return '12PM';
  return hour < 12 ? `${hour}AM` : `${hour - 12}PM`;
}

export default function HourlyForecast({ hours }: { hours: HourlySlot[] }) {
  return (
    <div className="glass-card">
      <h2 className="text-slate-400 font-semibold mb-3 text-xs uppercase tracking-wider">Hourly</h2>
      <div className="overflow-x-auto -mx-1">
        <div className="flex flex-row gap-2 pb-1 px-1" style={{ minWidth: 'max-content' }}>
          {hours.map((slot) => (
            <div
              key={slot.hour}
              className="glass flex flex-col items-center gap-1 px-2.5 py-2.5 min-w-[52px]"
            >
              <span className="text-[10px] text-slate-400">{formatHour(slot.hour)}</span>
              <WeatherIcon condition={slot.condition} />
              <span className="text-xs font-semibold text-white">{slot.temperature}°</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
