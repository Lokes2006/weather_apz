import { Leaf, Droplets } from 'lucide-react';
import { DataService } from '../services/DataService';

export default function CropPredictor({ rainProbability }: { rainProbability: number }) {
  const recommendation = DataService.cropRecommendation(rainProbability);
  const rationale =
    rainProbability > 60
      ? 'High rainfall probability supports wetland cultivation'
      : 'Low rainfall favours drought-resistant varieties';

  return (
    <div className="glass-card">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Leaf size={20} strokeWidth={1.5} className="text-green-400" />
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Crop Predictor
        </h2>
      </div>

      {/* Rain probability meter */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Droplets size={12} className="text-cyan-400" /> Rain Probability
          </span>
          <span className="text-xs font-bold text-cyan-300">{rainProbability}%</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
            style={{ width: `${rainProbability}%` }}
          />
        </div>
      </div>

      {/* Recommendation card */}
      <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 mb-3">
        <p className="text-[10px] text-green-400 uppercase tracking-wider mb-1">Recommended Crop</p>
        <p className="text-xl font-bold text-white">{recommendation}</p>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">{rationale}</p>
    </div>
  );
}
