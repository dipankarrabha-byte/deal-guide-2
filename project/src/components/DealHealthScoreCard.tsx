import { useDealHealth } from '../contexts/DealHealthContext';
import RollingNumber from './RollingNumber';

export default function DealHealthScoreCard() {
  const { healthScore } = useDealHealth();
  const healthScoreColor = healthScore >= 75 ? 'text-green-600' : healthScore >= 50 ? 'text-orange-600' : 'text-red-600';
  const borderColor = healthScore >= 75 ? 'border-green-600' : healthScore >= 50 ? 'border-orange-600' : 'border-red-600';
  const bgColor = healthScore >= 75 ? 'bg-green-50' : healthScore >= 50 ? 'bg-orange-50' : 'bg-red-50';

  return (
    <div className={`${bgColor} border-2 rounded-lg shadow-sm p-6 ${borderColor}`}>
      <h2 className="text-lg font-bold text-gray-900 mb-4 text-center">Deal Health Score</h2>
      <div className="flex flex-col items-center justify-center">
        <div className="mb-4">
          <RollingNumber value={healthScore} className={`text-5xl font-black ${healthScoreColor} leading-none`} />
        </div>
        <div className="flex items-center justify-center">
          {healthScore >= 75 ? (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 border border-green-300">
              <span className="text-sm font-semibold text-green-700">Healthy</span>
            </span>
          ) : healthScore >= 50 ? (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 border border-orange-300">
              <span className="text-sm font-semibold text-orange-700">At Risk</span>
            </span>
          ) : (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-100 border border-red-300">
              <span className="text-sm font-semibold text-red-700">Critical</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
