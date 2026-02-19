import { useDealHealth } from '../contexts/DealHealthContext';
import RollingNumber from './RollingNumber';

interface Priority {
  id: number;
  text: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  categoryId: string;
  healthImpact: number;
}

const priorities: Priority[] = [
  {
    id: 1,
    text: 'Confirm budget ownership with VP Finance by Feb 14',
    priority: 'CRITICAL',
    categoryId: 'commercial-readiness',
    healthImpact: 6,
  },
  {
    id: 2,
    text: 'Initiate security questionnaire today to avoid 3-4 week delay',
    priority: 'HIGH',
    categoryId: 'risk-clearance',
    healthImpact: 4,
  },
  {
    id: 3,
    text: 'Schedule decision meeting with full buying committee for Feb 18',
    priority: 'HIGH',
    categoryId: 'momentum',
    healthImpact: 3,
  },
];

export default function TopPriorities() {
  const { healthScore } = useDealHealth();
  const healthScoreColor = healthScore >= 75 ? 'text-green-600' : healthScore >= 50 ? 'text-orange-600' : 'text-red-600';

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'HIGH':
        return 'bg-orange-100 text-orange-600 border-orange-200';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="px-6">
      <div className="bg-amber-50 border border-amber-200 rounded-lg shadow-sm p-4">
        <div className="flex items-start gap-6">
          <div className="flex-shrink-0 text-center bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 border-2 border-orange-300 shadow-lg">
            <div className="text-xs font-semibold text-gray-700 tracking-wider mb-4">Deal Health Score</div>
            <div className="flex items-baseline justify-center gap-1 mb-4">
              <RollingNumber value={healthScore} className={`text-3xl font-black ${healthScoreColor} leading-none`} />
              <div className="text-lg font-bold text-gray-400">/100</div>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <div className="flex items-center justify-center gap-1">
                {healthScore >= 75 ? (
                  <>
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-xs font-semibold text-green-700">Healthy</span>
                  </>
                ) : healthScore >= 50 ? (
                  <>
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                    <span className="text-xs font-semibold text-orange-700">At Risk</span>
                  </>
                ) : (
                  <>
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span className="text-xs font-semibold text-red-700">Critical</span>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-sm font-bold text-gray-900 mb-3">Top 3 Priorities This Week</h2>
            <div className="space-y-2">
              {priorities.map((priority) => (
                <div
                  key={priority.id}
                  className="flex items-start gap-3 w-full px-2 py-1"
                >
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-600 text-white text-xs font-bold flex-shrink-0 mt-0.5">
                    {priority.id}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap flex-1">
                    <span className="text-sm text-gray-900">{priority.text}</span>
                    <span
                      className={`px-2 py-0.5 text-xs font-semibold rounded border ${getPriorityColor(
                        priority.priority
                      )}`}
                    >
                      {priority.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
