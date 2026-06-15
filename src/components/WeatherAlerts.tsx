import { AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';
import type { WeatherAlert } from '../types/weather';
import { resolveAlertColour } from '../services/DataService';

interface WeatherAlertsProps {
  alerts: WeatherAlert[];
}

export default function WeatherAlerts({ alerts }: WeatherAlertsProps) {
  return (
    <div className="glass-card" role="alert">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Weather Alerts
      </h2>

      {alerts.length === 0 ? (
        <div className="flex items-center gap-3 text-green-400">
          <CheckCircle size={20} strokeWidth={1.5} />
          <span className="text-sm font-medium">No active alerts</span>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {alerts.map((alert) => {
            const colourClasses = resolveAlertColour(alert.severity);
            const Icon = alert.severity === 'high' ? AlertCircle : AlertTriangle;
            return (
              <li
                key={alert.id}
                className={`flex gap-3 rounded-xl border p-3 ${colourClasses}`}
              >
                <Icon size={18} strokeWidth={2} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-bold leading-snug">{alert.title}</p>
                  <p className="text-xs mt-0.5 opacity-80 leading-relaxed">
                    {alert.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
