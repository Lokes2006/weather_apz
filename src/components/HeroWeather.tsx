import { useEffect, useState } from 'react';
import {
  Sun, CloudSun, Cloud, CloudRain, CloudLightning, Wind, Droplets, RefreshCw,
} from 'lucide-react';
import type { CurrentWeather, WeatherCondition } from '../types/weather';

interface HeroWeatherProps {
  weather: CurrentWeather;
  onRefresh: () => void;
  isRefreshing: boolean;
}

function WeatherIcon({ condition, size = 72 }: { condition: WeatherCondition; size?: number }) {
  const props = { size, strokeWidth: 1.5 };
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

export default function HeroWeather({ weather, onRefresh, isRefreshing }: HeroWeatherProps) {
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' })
  );

  useEffect(() => {
    const id = setInterval(() => {
      setClock(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="glass-card">
      {/* Clock + refresh */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-slate-400 text-xs font-mono tracking-widest">{clock} IST</span>
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          aria-label="Refresh weather data"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500/20 active:bg-cyan-500/40 border border-cyan-500/30 text-cyan-300 text-xs font-medium transition-colors disabled:opacity-50 min-h-[44px]"
        >
          <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
          {isRefreshing ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      {/* Main weather display — stacked on mobile */}
      <div className="flex items-center gap-4">
        <WeatherIcon condition={weather.condition} size={80} />
        <div className="flex-1">
          <div className="flex items-end gap-1">
            <span className="text-6xl font-bold text-white leading-none">{weather.temperature}</span>
            <span className="text-2xl text-slate-300 mb-1">°C</span>
          </div>
          <p className="text-slate-300 text-sm mt-0.5">{weather.condition}</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex gap-4 mt-4 pt-3 border-t border-white/10">
        <div className="flex items-center gap-1.5">
          <Droplets size={16} className="text-cyan-400" />
          <span className="text-xs text-slate-300"><span className="font-semibold text-white">{weather.humidity}%</span> Humidity</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Wind size={16} className="text-cyan-400" />
          <span className="text-xs text-slate-300"><span className="font-semibold text-white">{weather.windSpeed} km/h</span> Wind</span>
        </div>
        <div className="flex items-center gap-1.5">
          <CloudRain size={16} className="text-cyan-400" />
          <span className="text-xs text-slate-300"><span className="font-semibold text-white">{weather.rainProbability}%</span> Rain</span>
        </div>
      </div>
    </div>
  );
}
