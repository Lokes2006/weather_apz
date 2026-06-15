import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudLightning,
  Wind,
} from 'lucide-react';
import type { HourlySlot, WeatherCondition } from '../types/weather';

interface HourlyForecastProps {
  hours: HourlySlot[];
}

function WeatherIcon({ condition }: { condition: WeatherCondition }) {
  const props = { size: 20, strokeWidth: 1.5 };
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

function formatHour(hour: number): string {
  if (hour === 0) return '12 AM';
  if (hour === 12) return '12 PM';
  return hour < 12 ? `${hour} AM` : `${hour - 12} PM`;
}

export default function HourlyForecast({ hours }: HourlyForecastProps) {
  return (
    <div className="glass-card">
      <h2 className="text-slate-200 font-semibold mb-3 text-sm uppercase tracking-wider">
        Hourly Forecast
      </h2>
      <div className="overflow-x-auto">
        <div className="flex flex-row gap-3 pb-2" style={{ minWidth: 'max-content' }}>
          {hours.map((slot) => (
            <div
              key={slot.hour}
              className="glass flex flex-col items-center gap-1.5 px-3 py-3 min-w-[64px]"
            >
              <span className="text-xs text-slate-400 whitespace-nowrap">
                {formatHour(slot.hour)}
              </span>
              <WeatherIcon condition={slot.condition} />
              <span className="text-sm font-medium text-white">
                {slot.temperature}°
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
