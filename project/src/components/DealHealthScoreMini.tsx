import { useDealHealth } from '../contexts/DealHealthContext';
import RollingNumber from './RollingNumber';

export default function DealHealthScoreMini() {
  const { healthScore } = useDealHealth();
  const healthScoreColor = healthScore >= 75 ? 'text-green-600' : healthScore >= 50 ? 'text-orange-600' : 'text-red-600';
  const borderColor = healthScore >= 75 ? 'border-green-600' : healthScore >= 50 ? 'border-orange-600' : 'border-red-600';

  return (
    <div className={`flex items-center gap-3 px-4 py-2 bg-gray-50 border-2 rounded-lg ${borderColor}`}>
      <div className="flex items-baseline gap-1">
        <RollingNumber value={healthScore} className={`text-xl font-bold ${healthScoreColor} leading-none`} />
      </div>
      <div className="flex items-center">
        {healthScore >= 75 ? (
          <span className="text-xs font-semibold text-green-700">Healthy</span>
        ) : healthScore >= 50 ? (
          <span className="text-xs font-semibold text-orange-700">At Risk</span>
        ) : (
          <span className="text-xs font-semibold text-red-700">Critical</span>
        )}
      </div>
    </div>
  );
}
