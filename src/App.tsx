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
import BottomNav from './components/BottomNav';
import type { DashboardData, ZoneId } from './types/weather';

// Tab pages
type TabPage = 'home' | 'zones' | 'aqi' | 'crops' | 'news';

// Rain animation overlay — rendered only in dark mode
function RainOverlay() {
  const drops = Array.from({ length: 30 }, (_, i) => ({
    left: `${(i * 3.3) % 100}%`,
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
  const [activeTab, setActiveTab] = useState<TabPage>('home');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Prevent double-tap zoom on Android
  useEffect(() => {
    const preventZoom = (e: TouchEvent) => {
      if (e.touches.length > 1) e.preventDefault();
    };
    document.addEventListener('touchstart', preventZoom, { passive: false });
    return () => document.removeEventListener('touchstart', preventZoom);
  }, []);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    const data = DataService.refresh();
    setDashboardData(data);
    setTimeout(() => setIsRefreshing(false), 600);
  }, []);

  const bgClass =
    theme === 'dark'
      ? 'bg-slate-950'
      : 'bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50';

  return (
    <ErrorBoundary>
      <div className={`min-h-screen ${bgClass} text-white`}>
        {theme === 'dark' && <RainOverlay />}

        {isLoading ? (
          <LoadingScreen />
        ) : (
          <div className="flex flex-col h-screen">
            {/* Sticky top header */}
            <Header theme={theme} onThemeToggle={toggleTheme} />

            {/* Scrollable main content */}
            <main className="relative z-10 flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-4 pb-24">

              {/* HOME TAB */}
              {activeTab === 'home' && (
                <>
                  <HeroWeather
                    weather={dashboardData.currentWeather}
                    onRefresh={handleRefresh}
                    isRefreshing={isRefreshing}
                  />
                  <HourlyForecast hours={dashboardData.hourlyForecast} />
                  <DailyForecast days={dashboardData.dailyForecast} />
                  <WeatherAlerts alerts={dashboardData.alerts} />
                </>
              )}

              {/* ZONES TAB */}
              {activeTab === 'zones' && (
                <>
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
                </>
              )}

              {/* AQI TAB */}
              {activeTab === 'aqi' && (
                <>
                  <AQIDashboard aqi={dashboardData.aqi} />
                  <RainfallChart data={dashboardData.rainfall} />
                </>
              )}

              {/* CROPS TAB */}
              {activeTab === 'crops' && (
                <CropPredictor
                  rainProbability={dashboardData.currentWeather.rainProbability}
                />
              )}

              {/* NEWS TAB */}
              {activeTab === 'news' && (
                <NewsBulletins news={dashboardData.news} tips={dashboardData.tips} />
              )}
            </main>

            {/* Voice assistant — floats above bottom nav */}
            <VoiceAssistant
              temperature={dashboardData.currentWeather.temperature}
              cropRecommendation={DataService.cropRecommendation(
                dashboardData.currentWeather.rainProbability
              )}
              alerts={dashboardData.alerts}
            />

            {/* Android-style bottom nav */}
            <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;
