import { useEffect, useState } from 'react';
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudLightning,
  Wind,
  Droplets,
  RefreshCw,
} from 'lucide-react';
import type { CurrentWeather, WeatherCondition } from '../types/weather';

interface HeroWeatherProps {
  weather: CurrentWeather;
  onRefresh: () => void;
  isRefreshing: boolean;
}

function WeatherIcon({
  condition,
  size = 64,
}: {
  condition: WeatherCondition;
  size?: number;
}) {
  const props = { size, strokeWidth: 1.5 };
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

export default function HeroWeather({
  weather,
  onRefresh,
  isRefreshing,
}: HeroWeatherProps) {
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })
  );

  useEffect(() => {
    const id = setInterval(() => {
      setClock(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' }));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="glass-card">
      {/* Top row: clock + refresh button */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-slate-400 text-sm font-mono tracking-widest">{clock} IST</span>
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          aria-label="Refresh weather data"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-300 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
        >
          <RefreshCw
            size={16}
            className={isRefreshing ? 'animate-spin' : ''}
          />
          {isRefreshing ? 'Refreshing…' : 'Refresh Data'}
        </button>
      </div>

      {/* Main content */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        {/* Large weather icon */}
        <div className="flex-shrink-0">
          <WeatherIcon condition={weather.condition} size={96} />
        </div>

        {/* Temperature + condition */}
        <div className="flex-1 text-center sm:text-left">
          <div className="flex items-end justify-center sm:justify-start gap-1">
            <span className="text-7xl font-bold text-white leading-none">
              {weather.temperature}
            </span>
            <span className="text-3xl text-slate-300 mb-2">°C</span>
          </div>
          <p className="text-xl text-slate-300 mt-1">{weather.condition}</p>
        </div>

        {/* Humidity + wind */}
        <div className="flex flex-col gap-3 text-slate-300">
          <div className="flex items-center gap-2">
            <Droplets size={20} className="text-cyan-400" />
            <span className="text-sm">
              <span className="font-semibold text-white">{weather.humidity}%</span> Humidity
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Wind size={20} className="text-cyan-400" />
            <span className="text-sm">
              <span className="font-semibold text-white">{weather.windSpeed} km/h</span> Wind
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
