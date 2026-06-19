import { AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';
import type { WeatherAlert } from '../types/weather';
import { resolveAlertColour } from '../services/DataService';

export default function WeatherAlerts({ alerts }: { alerts: WeatherAlert[] }) {
  return (
    <div className="glass-card" role="alert">
      <h2 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">
        Weather Alerts
      </h2>

      {alerts.length === 0 ? (
        <div className="flex items-center gap-2 text-green-400">
          <CheckCircle size={18} strokeWidth={1.5} />
          <span className="text-sm font-medium">No active alerts</span>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {alerts.map((alert) => {
            const colourClasses = resolveAlertColour(alert.severity);
            const Icon = alert.severity === 'high' ? AlertCircle : AlertTriangle;
            return (
              <li key={alert.id} className={`flex gap-2.5 rounded-xl border p-3 ${colourClasses}`}>
                <Icon size={16} strokeWidth={2} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold leading-snug">{alert.title}</p>
                  <p className="text-[11px] mt-0.5 opacity-80 leading-relaxed">{alert.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
