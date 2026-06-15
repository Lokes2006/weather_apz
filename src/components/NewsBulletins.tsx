import { Newspaper, Leaf } from 'lucide-react';
import type { NewsItem, AgricultureTip } from '../types/weather';

interface NewsBulletinsProps {
  news: NewsItem[];
  tips: AgricultureTip[];
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;

  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function NewsBulletins({ news, tips }: NewsBulletinsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Weather News */}
      <div className="glass-card">
        <div className="flex items-center gap-2 mb-4">
          <Newspaper className="w-5 h-5 text-cyan-400" />
          <h2 className="text-lg font-semibold text-slate-200">Weather News</h2>
        </div>
        <ul className="max-h-64 overflow-y-auto space-y-3 pr-1">
          {news.map((item) => (
            <li key={item.id} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
              <p className="font-semibold text-slate-200 text-sm leading-snug">{item.headline}</p>
              <p className="text-slate-400 text-xs mt-1 leading-relaxed">{item.summary}</p>
              <p className="text-slate-500 text-xs mt-1">{formatTimestamp(item.timestamp)}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Agriculture Tips */}
      <div className="glass-card">
        <div className="flex items-center gap-2 mb-4">
          <Leaf className="w-5 h-5 text-green-400" />
          <h2 className="text-lg font-semibold text-slate-200">Agriculture Tips</h2>
        </div>
        <ul className="max-h-64 overflow-y-auto space-y-3 pr-1">
          {tips.map((tip) => (
            <li key={tip.id} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
              <p className="font-semibold text-slate-200 text-sm leading-snug">{tip.title}</p>
              <p className="text-slate-400 text-xs mt-1 leading-relaxed">{tip.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
