import { Leaf } from 'lucide-react';
import { DataService } from '../services/DataService';

interface CropPredictorProps {
  rainProbability: number;
}

export default function CropPredictor({ rainProbability }: CropPredictorProps) {
  const recommendation = DataService.cropRecommendation(rainProbability);
  const rationale =
    rainProbability > 60
      ? 'High rainfall probability supports wetland cultivation'
      : 'Low rainfall favours drought-resistant varieties';

  return (
    <div className="glass-card">
      <div className="flex items-center gap-3 mb-4">
        <Leaf size={22} strokeWidth={1.5} className="text-green-400" />
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
          Crop Predictor
        </h2>
      </div>

      {/* Rain probability */}
      <div className="mb-3">
        <span className="text-xs text-slate-400">Rain Probability</span>
        <p className="text-3xl font-bold text-cyan-300">{rainProbability}%</p>
      </div>

      {/* Recommendation */}
      <p className="text-xl font-bold text-white mb-2">{recommendation}</p>

      {/* Rationale */}
      <p className="text-sm text-slate-400 leading-relaxed">{rationale}</p>
    </div>
  );
}
