import { useState, useEffect, useCallback } from 'react';
import { DataService } from './services/DataService';
import { useTheme } from './hooks/useTheme';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import HeroWeather from './components/HeroWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import ZoneGrid from './components/ZoneGrid';
import AreaDetailPanel from './components/AreaDetailPanel';
import AQIDashboard from './components/AQIDashboard';
import WeatherAlerts from './components/WeatherAlerts';
import CropPredictor from './components/CropPredictor';
import RainfallChart from './components/RainfallChart';
import NewsBulletins from './components/NewsBulletins';
import VoiceAssistant from './components/VoiceAssistant';
import type { DashboardData, ZoneId } from './types/weather';

// Rain animation overlay — rendered only in dark mode
function RainOverlay() {
  const drops = Array.from({ length: 40 }, (_, i) => ({
    left: `${(i * 2.5) % 100}%`,
    height: `${60 + (i % 3) * 30}px`,
    animationDelay: `${(i * 0.15) % 2}s`,
    animationDuration: `${1.5 + (i % 4) * 0.3}s`,
  }));

  return (
    <div className="rain-container" aria-hidden="true">
      {drops.map((style, i) => (
        <div key={i} className="raindrop" style={style} />
      ))}
    </div>
  );
}

function App() {
  const [theme, toggleTheme] = useTheme();
  const [dashboardData, setDashboardData] = useState<DashboardData>(() => DataService.refresh());
  const [selectedZone, setSelectedZone] = useState<ZoneId>('adyar');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // On mount: simulate 2-second loading delay then reveal dashboard
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    const data = DataService.refresh();
    setDashboardData(data);
    setIsRefreshing(false);
  }, []);

  return (
    <ErrorBoundary>
      <div
        className={`min-h-screen ${
          theme === 'dark'
            ? 'dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 bg-slate-950'
            : 'bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50'
        } text-white`}
      >
        {theme === 'dark' && <RainOverlay />}

        {isLoading ? (
          <LoadingScreen />
        ) : (
          <>
            <Header theme={theme} onThemeToggle={toggleTheme} />

            <main className="relative z-10 max-w-screen-2xl mx-auto px-4 py-6 flex flex-col gap-6 pb-40">
              <HeroWeather
                weather={dashboardData.currentWeather}
                onRefresh={handleRefresh}
                isRefreshing={isRefreshing}
              />

              <HourlyForecast hours={dashboardData.hourlyForecast} />

              <DailyForecast days={dashboardData.dailyForecast} />

              <ZoneGrid
                zones={dashboardData.zones}
                selectedZone={selectedZone}
                onSelectZone={setSelectedZone}
              />

              <AreaDetailPanel
                zone={
                  dashboardData.zones.find((z) => z.id === selectedZone) ??
                  dashboardData.zones[0]
                }
                onSelectZone={setSelectedZone}
                allZones={dashboardData.zones}
              />

              <AQIDashboard aqi={dashboardData.aqi} />

              <WeatherAlerts alerts={dashboardData.alerts} />

              <CropPredictor rainProbability={dashboardData.currentWeather.rainProbability} />

              <RainfallChart data={dashboardData.rainfall} />

              <NewsBulletins news={dashboardData.news} tips={dashboardData.tips} />
            </main>

            <VoiceAssistant
              temperature={dashboardData.currentWeather.temperature}
              cropRecommendation={DataService.cropRecommendation(
                dashboardData.currentWeather.rainProbability
              )}
              alerts={dashboardData.alerts}
            />
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;
