import { useState, useMemo } from 'react';
import { ChevronRight, CheckCircle2, AlertCircle, Info, Check, X, ChevronDown, ChevronUp, ExternalLink, Sparkles } from 'lucide-react';
import { Category } from '../data/categoriesData';
import { useDealHealth } from '../contexts/DealHealthContext';
import RollingNumber from './RollingNumber';
import Toast from './Toast';
import StakeholderDetailPanel from './StakeholderDetailPanel';
import ValueAlignmentDetailPanel from './ValueAlignmentDetailPanel';
import CommercialReadinessDetailPanel from './CommercialReadinessDetailPanel';
import RiskObjectionDetailPanel from './RiskObjectionDetailPanel';
import SolutionFitDetailPanel from './SolutionFitDetailPanel';
import MomentumDetailPanel from './MomentumDetailPanel';
import { stakeholdersData } from '../data/stakeholdersData';
import { renderTextWithStakeholderLinks } from '../utils/stakeholderLinking';

interface CategoryDetailViewProps {
  category: Category;
}

interface ActionState {
  actionId: string;
  status: 'active' | 'resolved' | 'dismissed';
}

export default function CategoryDetailView({ category }: CategoryDetailViewProps) {
  const Icon = category.icon;
  const { updateCategoryScore, categories } = useDealHealth();
  const [actionStates, setActionStates] = useState<ActionState[]>([]);
  const [hoveredActionId, setHoveredActionId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showResolvedSection, setShowResolvedSection] = useState(false);
  const [selectedStakeholderId, setSelectedStakeholderId] = useState<string | null>(null);
  const [showValueAlignmentPanel, setShowValueAlignmentPanel] = useState(false);
  const [showCommercialReadinessPanel, setShowCommercialReadinessPanel] = useState(false);
  const [showRiskObjectionPanel, setShowRiskObjectionPanel] = useState(false);
  const [showSolutionFitPanel, setShowSolutionFitPanel] = useState(false);
  const [showMomentumPanel, setShowMomentumPanel] = useState(false);
  const [expandedActionId, setExpandedActionId] = useState<string | null>(null);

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
      const action = category.nextActions.find(a => a.id === actionId);
      if (action) {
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

  const activeActions = useMemo(() => {
    return category.nextActions.filter(a => getActionStatus(a.id) === 'active');
  }, [category.nextActions, actionStates]);

  const resolvedOrDismissedActions = useMemo(() => {
    return category.nextActions.filter(a => {
      const status = getActionStatus(a.id);
      return status === 'resolved' || status === 'dismissed';
    });
  }, [category.nextActions, actionStates]);

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 75) return 'bg-green-50 border-green-200';
    if (score >= 50) return 'bg-orange-50 border-orange-200';
    return 'bg-red-50 border-red-200';
  };

  const getStatusIcon = (score: number) => {
    if (score >= 75) {
      return <CheckCircle2 className={`w-5 h-5 ${getScoreColor(score)}`} />;
    }
    if (score >= 50) {
      return <AlertCircle className={`w-5 h-5 ${getScoreColor(score)}`} />;
    }
    return <Info className={`w-5 h-5 ${getScoreColor(score)}`} />;
  };

  const scorePercentage = (category.score / category.maxPoints) * 100;

  return (
    <div className="flex-1 bg-gray-50 overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto">
        <div className={`bg-white rounded-lg border-2 p-6 ${getScoreBgColor(scorePercentage)}`}>
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-3">
              <Icon className="w-5 h-5 text-gray-700" />
              <h1 className="text-lg font-bold text-gray-900">{category.name}</h1>
            </div>
            <div className="flex items-center gap-3">
              {category.id === 'value-alignment' && (
                <button
                  onClick={() => setShowValueAlignmentPanel(true)}
                  className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-medium hover:underline transition-colors"
                >
                  View Details
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
              {category.id === 'commercial-readiness' && (
                <button
                  onClick={() => setShowCommercialReadinessPanel(true)}
                  className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-medium hover:underline transition-colors"
                >
                  View Details
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
              {category.id === 'risk-clearance' && (
                <button
                  onClick={() => setShowRiskObjectionPanel(true)}
                  className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-medium hover:underline transition-colors"
                >
                  View Details
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
              {category.id === 'solution-fit' && (
                <button
                  onClick={() => setShowSolutionFitPanel(true)}
                  className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-medium hover:underline transition-colors"
                >
                  View Details
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
              {category.id === 'momentum' && (
                <button
                  onClick={() => setShowMomentumPanel(true)}
                  className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-medium hover:underline transition-colors"
                >
                  View Details
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
              <div className="flex items-center gap-2">
                <div className={`text-3xl font-bold ${getScoreColor(scorePercentage)} leading-tight`}>
                  <RollingNumber key={`${category.id}-${category.score}`} value={category.score} duration={800} />
                </div>
                {getStatusIcon(scorePercentage)}
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-700 mb-6">{category.description}</p>

          <div className="mb-6 bg-gray-50 rounded-lg p-4 border border-gray-200">
            <h2 className="text-sm font-bold text-gray-900 mb-3">Current State</h2>
            <ul className="space-y-2">
              {category.currentState.map((state, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-gray-400 mt-0.5">•</span>
                  <span>{renderTextWithStakeholderLinks(state, setSelectedStakeholderId)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-gray-900 mb-3">NEXT BEST ACTIONS</h2>
            <div className="space-y-2">
              {activeActions.map((action) => {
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
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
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
                        <div className="flex items-center gap-2">
                          {isHovered ? (
                            <div className="flex items-center gap-1">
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
                          ) : (
                            <span className="text-sm font-semibold text-emerald-700">
                              +{action.healthImpact}
                            </span>
                          )}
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
              <div className="mt-6">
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
                      const status = getActionStatus(action.id);

                      return (
                        <div
                          key={action.id}
                          className="w-full flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg opacity-60"
                        >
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
        </div>
      </div>

      {showToast && (
        <Toast
          message={toastMessage}
          onClose={() => setShowToast(false)}
        />
      )}

      {selectedStakeholderId && (() => {
        const stakeholder = stakeholdersData.find(s => s.id === selectedStakeholderId);
        return stakeholder ? (
          <StakeholderDetailPanel
            stakeholder={stakeholder}
            onClose={() => setSelectedStakeholderId(null)}
          />
        ) : null;
      })()}

      {showValueAlignmentPanel && (
        <ValueAlignmentDetailPanel
          onClose={() => setShowValueAlignmentPanel(false)}
        />
      )}

      {showCommercialReadinessPanel && (
        <CommercialReadinessDetailPanel
          onClose={() => setShowCommercialReadinessPanel(false)}
        />
      )}

      {showRiskObjectionPanel && (
        <RiskObjectionDetailPanel
          onClose={() => setShowRiskObjectionPanel(false)}
        />
      )}

      {showSolutionFitPanel && (
        <SolutionFitDetailPanel
          onClose={() => setShowSolutionFitPanel(false)}
        />
      )}

      {showMomentumPanel && (
        <MomentumDetailPanel
          onClose={() => setShowMomentumPanel(false)}
        />
      )}
    </div>
  );
}
