import { useState, useMemo, useRef, useEffect } from 'react';
import { ChevronRight, Users, Target, CheckCircle as CheckCircleIcon, DollarSign, Shield, TrendingUp, Check, X, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { useDealHealth } from '../contexts/DealHealthContext';
import { getAllActions } from '../data/categoriesData';
import Toast from './Toast';

const categoryIcons: Record<string, any> = {
  'Account & Stakeholder Coverage': Users,
  'Problem & Value Alignment': Target,
  'Solution Fit & Proof': CheckCircleIcon,
  'Commercial Readiness': DollarSign,
  'Risk & Objection Clearance': Shield,
  'Momentum & Process Control': TrendingUp,
};

const sortOptions = [
  { id: 'date', label: 'Date Added' },
  { id: 'dueDate', label: 'Due Date' },
];

const getPriorityWeight = (priority?: string): number => {
  if (priority === 'CRITICAL') return 3;
  if (priority === 'HIGH') return 2;
  if (priority === 'MEDIUM') return 1;
  return 0;
};

interface ActionState {
  actionId: string;
  status: 'active' | 'resolved' | 'dismissed';
}

export default function NextBestActions() {
  const { categories, updateCategoryScore } = useDealHealth();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [actionStates, setActionStates] = useState<ActionState[]>([]);
  const [hoveredActionId, setHoveredActionId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showResolvedSection, setShowResolvedSection] = useState(false);
  const [expandedActionId, setExpandedActionId] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const allActions = getAllActions();

  const getActionStatus = (actionId: string): 'active' | 'resolved' | 'dismissed' => {
    const state = actionStates.find(s => s.actionId === actionId);
    return state?.status || 'active';
  };

  const updateActionStatus = (actionId: string, status: 'resolved' | 'dismissed') => {
    setActionStates(prev => {
      const filtered = prev.filter(s => s.actionId !== actionId);
      return [...filtered, { actionId, status }];
    });

    if (status === 'resolved') {
      const action = allActions.find(a => a.id === actionId);
      if (action) {
        const category = categories.find(cat => cat.nextActions.some(a => a.id === action.id));
        if (!category) return;

        const currentHealthScore = categories.reduce((sum, cat) => {
          const categoryPercentage = (cat.score / cat.maxPoints);
          const weightedContribution = categoryPercentage * cat.weight;
          return sum + weightedContribution;
        }, 0);

        const updatedCategory = { ...category, score: Math.min(category.score + action.healthImpact, category.maxPoints) };
        const newCategoryPercentage = (updatedCategory.score / updatedCategory.maxPoints);
        const newWeightedContribution = newCategoryPercentage * updatedCategory.weight;

        const oldCategoryPercentage = (category.score / category.maxPoints);
        const oldWeightedContribution = oldCategoryPercentage * category.weight;

        const healthScoreImprovement = Math.round(newWeightedContribution - oldWeightedContribution);
        const newHealthScore = Math.round(currentHealthScore + healthScoreImprovement);

        updateCategoryScore(action.category, action.healthImpact);
        setToastMessage(`Great! Deal health score improved by +${healthScoreImprovement} to ${newHealthScore}`);
        setShowToast(true);
      }
    } else if (status === 'dismissed') {
      setToastMessage('Action dismissed');
      setShowToast(true);
    }
  };

  const categoryFilters = useMemo(() => {
    const activeActions = allActions.filter(a => getActionStatus(a.id) === 'active');
    const filters = [
      { id: 'all', label: 'All Actions', count: activeActions.length, categoryId: null },
    ];

    categories.forEach((cat) => {
      const count = cat.nextActions.filter(a => getActionStatus(a.id) === 'active').length;
      filters.push({
        id: cat.id,
        label: cat.name,
        count,
        categoryId: cat.id,
      });
    });

    return filters;
  }, [allActions, actionStates, categories]);

  const activeActions = useMemo(() => {
    return allActions.filter(a => getActionStatus(a.id) === 'active');
  }, [allActions, actionStates]);

  const resolvedOrDismissedActions = useMemo(() => {
    return allActions.filter(a => {
      const status = getActionStatus(a.id);
      return status === 'resolved' || status === 'dismissed';
    });
  }, [allActions, actionStates]);

  const getCategoryName = (action: any): string => {
    const category = categories.find((cat) =>
      cat.nextActions.some(a => a.id === action.id)
    );
    return category?.name || action.category;
  };

  const filteredAndSortedActions = useMemo(() => {
    let actions = [...activeActions];

    if (selectedFilter !== 'all') {
      const category = categories.find((cat) => cat.id === selectedFilter);
      if (category) {
        actions = category.nextActions.filter(a => getActionStatus(a.id) === 'active');
      }
    }

    return actions.sort((a, b) => {
      const priorityDiff = getPriorityWeight(b.priority) - getPriorityWeight(a.priority);
      if (priorityDiff !== 0) return priorityDiff;

      if (sortBy === 'health') {
        return b.healthImpact - a.healthImpact;
      } else if (sortBy === 'date' || sortBy === 'dueDate') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      return 0;
    });
  }, [activeActions, selectedFilter, sortBy, categories, actionStates]);

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-5xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Next Best Actions</h1>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            >
              <span className="text-gray-600">Sort:</span>
              <span>{sortOptions.find(opt => opt.id === sortBy)?.label}</span>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                {sortOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setSortBy(option.id);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                      sortBy === option.id
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-gray-700'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {categoryFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 text-sm font-medium rounded-full border transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredAndSortedActions.map((action) => {
            const Icon = categoryIcons[getCategoryName(action)] || Users;
            const isHovered = hoveredActionId === action.id;
            const isExpanded = expandedActionId === action.id;

            return (
              <div
                key={action.id}
                className="relative group"
                onMouseEnter={() => setHoveredActionId(action.id)}
                onMouseLeave={() => setHoveredActionId(null)}
              >
                <button
                  onClick={() => setExpandedActionId(isExpanded ? null : action.id)}
                  className="w-full flex flex-col p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm text-gray-900 font-medium">{action.text}</span>
                          {action.priority && (
                            <span
                              className={`px-2 py-0.5 text-xs font-semibold rounded border ${
                                action.priority === 'CRITICAL'
                                  ? 'bg-red-100 text-red-700 border-red-200'
                                  : action.priority === 'HIGH'
                                  ? 'bg-orange-100 text-orange-600 border-orange-200'
                                  : 'bg-yellow-100 text-yellow-700 border-yellow-200'
                              }`}
                            >
                              {action.priority}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{getCategoryName(action)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-1 mr-2 transition-opacity ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateActionStatus(action.id, 'resolved');
                          }}
                          className="p-1.5 rounded-md bg-green-100 hover:bg-green-200 text-green-700 transition-colors"
                          title="Mark as resolved"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateActionStatus(action.id, 'dismissed');
                          }}
                          className="p-1.5 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                          title="Dismiss"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                      )}
                    </div>
                  </div>

                  {isExpanded && action.details && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-5 h-5 text-orange-500" />
                        <h3 className="text-base font-medium text-gray-900">AI recommendation</h3>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {action.details}
                      </p>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {resolvedOrDismissedActions.length > 0 && (
          <div className="mt-8">
            <button
              onClick={() => setShowResolvedSection(!showResolvedSection)}
              className="w-full flex items-center justify-between p-4 bg-gray-100 border border-gray-200 rounded-lg hover:bg-gray-150 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-700">
                  Resolved or Dismissed ({resolvedOrDismissedActions.length})
                </span>
              </div>
              {showResolvedSection ? (
                <ChevronUp className="w-5 h-5 text-gray-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-600" />
              )}
            </button>

            {showResolvedSection && (
              <div className="mt-3 space-y-2">
                {resolvedOrDismissedActions.map((action) => {
                  const Icon = categoryIcons[getCategoryName(action)] || Users;
                  const status = getActionStatus(action.id);

                  return (
                    <div
                      key={action.id}
                      className="w-full flex flex-col p-4 bg-gray-50 border border-gray-200 rounded-lg opacity-60"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm text-gray-700 font-medium line-through">{action.text}</span>
                              <span className={`px-2 py-0.5 text-xs font-semibold rounded ${
                                status === 'resolved'
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-gray-200 text-gray-600'
                              }`}>
                                {status === 'resolved' ? 'Resolved' : 'Dismissed'}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                              <Icon className="w-3.5 h-3.5" />
                              <span>{getCategoryName(action)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {showToast && (
        <Toast
          message={toastMessage}
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
}
