import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useDealHealth } from '../contexts/DealHealthContext';

interface DealCategoriesSidebarProps {
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string) => void;
}

export default function DealCategoriesSidebar({
  selectedCategoryId,
  onSelectCategory,
}: DealCategoriesSidebarProps) {
  const { categories } = useDealHealth();
  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const getStatusIcon = (score: number) => {
    if (score >= 75) {
      return <CheckCircle2 className={`w-4 h-4 ${getScoreColor(score)}`} />;
    }
    if (score >= 50) {
      return <AlertCircle className={`w-4 h-4 ${getScoreColor(score)}`} />;
    }
    return <Info className={`w-4 h-4 ${getScoreColor(score)}`} />;
  };

  return (
    <div className="bg-white border-r border-gray-200 overflow-y-auto" style={{ width: '316px' }}>
      <div className="p-4">
        <h2 className="text-sm font-bold text-gray-900 mb-4">Deal Categories</h2>

        <div className="space-y-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategoryId === category.id;

            return (
              <button
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  isSelected
                    ? 'bg-blue-50 border-blue-200 shadow-sm'
                    : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <Icon className="w-4 h-4 text-gray-600 flex-shrink-0" />
                    <h3 className="text-xs font-semibold text-gray-900 leading-tight">
                      {category.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                    <span className={`text-xs font-semibold ${getScoreColor((category.score / category.maxPoints) * 100)}`}>
                      {category.score}
                    </span>
                    {getStatusIcon((category.score / category.maxPoints) * 100)}
                  </div>
                </div>
                <div className="text-xs text-gray-600 mb-2 line-clamp-2">
                  {category.description}
                </div>
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 bg-slate-200 text-slate-800 text-xs font-semibold rounded inline-flex items-center gap-1.5">
                    {category.actionCount} {category.actionCount === 1 ? 'action' : 'actions'}
                    <span className="text-emerald-700 font-semibold">
                      (+{category.nextActions.reduce((sum, action) => sum + action.healthImpact, 0)})
                    </span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
