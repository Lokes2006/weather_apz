import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudLightning,
  Wind,
} from 'lucide-react';
import type { DailySlot, WeatherCondition } from '../types/weather';

interface DailyForecastProps {
  days: DailySlot[];
}

function WeatherIcon({ condition }: { condition: WeatherCondition }) {
  const props = { size: 24, strokeWidth: 1.5 };
  switch (condition) {
    case 'Sunny':
      return <Sun {...props} className="text-yellow-400" />;
    case 'Partly Cloudy':
      return <CloudSun {...props} className="text-yellow-300" />;
    case 'Cloudy':
      return <Cloud {...props} className="text-slate-300" />;
    case 'Rainy':
      return <CloudRain {...props} className="text-cyan-400" />;
    case 'Thunderstorm':
      return <CloudLightning {...props} className="text-violet-400" />;
    case 'Foggy':
      return <Wind {...props} className="text-slate-400" />;
    default:
      return <Sun {...props} className="text-yellow-400" />;
  }
}

export default function DailyForecast({ days }: DailyForecastProps) {
  return (
    <div className="glass-card">
      <h2 className="text-slate-200 font-semibold mb-3 text-sm uppercase tracking-wider">
        7-Day Forecast
      </h2>
      <div className="flex flex-row flex-wrap gap-3">
        {days.map((day) => (
          <div
            key={day.dayName}
            className="glass flex flex-col items-center gap-2 px-4 py-3 min-w-[72px] flex-1"
          >
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wide">
              {day.dayName}
            </span>
            <WeatherIcon condition={day.condition} />
            <span className="text-sm font-semibold text-white">{day.highTemp}°</span>
            <span className="text-xs text-slate-500">{day.lowTemp}°</span>
          </div>
        ))}
      </div>
    </div>
  );
}
