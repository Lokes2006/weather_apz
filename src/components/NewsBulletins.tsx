import { Newspaper, Leaf } from 'lucide-react';
import type { NewsItem, AgricultureTip } from '../types/weather';

function formatTimestamp(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (diff < 1) return 'Just now';
  if (diff < 60) return `${diff}m ago`;
  const h = Math.floor(diff / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function NewsBulletins({ news, tips }: { news: NewsItem[]; tips: AgricultureTip[] }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Weather News */}
      <div className="glass-card">
        <div className="flex items-center gap-2 mb-3">
          <Newspaper className="w-4 h-4 text-cyan-400" />
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Weather News</h2>
        </div>
        <ul className="flex flex-col gap-3">
          {news.map((item) => (
            <li key={item.id} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
              <p className="font-semibold text-slate-200 text-xs leading-snug">{item.headline}</p>
              <p className="text-slate-400 text-[11px] mt-1 leading-relaxed">{item.summary}</p>
              <p className="text-slate-500 text-[10px] mt-1">{formatTimestamp(item.timestamp)}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Agriculture Tips */}
      <div className="glass-card">
        <div className="flex items-center gap-2 mb-3">
          <Leaf className="w-4 h-4 text-green-400" />
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Agriculture Tips</h2>
        </div>
        <ul className="flex flex-col gap-3">
          {tips.map((tip) => (
            <li key={tip.id} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
              <p className="font-semibold text-slate-200 text-xs leading-snug">{tip.title}</p>
              <p className="text-slate-400 text-[11px] mt-1 leading-relaxed">{tip.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
