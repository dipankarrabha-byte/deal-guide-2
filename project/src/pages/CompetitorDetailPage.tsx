import { useParams, useNavigate } from 'react-router-dom';
import { ChevronRight, Shield, TrendingUp, TrendingDown, Target, MessageSquare, Award, AlertCircle, X } from 'lucide-react';
import { competitorsData } from '../data/competitorsData';
import DealHeader from '../components/DealHeader';
import NavigationTabs from '../components/NavigationTabs';
import { useState } from 'react';

export default function CompetitorDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showMoreWeaknesses, setShowMoreWeaknesses] = useState(false);
  const [expandedObjections, setExpandedObjections] = useState<number[]>([]);
  const [expandedTrapQuestions, setExpandedTrapQuestions] = useState<number[]>([]);
  const [selectedCompetitorId, setSelectedCompetitorId] = useState<string | null>(id || null);

  const allCompetitors = competitorsData;
  const selectedCompetitor = selectedCompetitorId ? competitorsData.find(c => c.id === selectedCompetitorId) : null;

  const getThreatLevelColor = (level?: string) => {
    switch (level) {
      case 'High':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <DealHeader />

      <div className="flex-shrink-0 mt-[73px]">
        <NavigationTabs />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1400px] mx-auto px-6 py-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Competitors</h1>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <Target className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-2">Competitive Landscape Overview</h4>
              <div className="text-sm text-gray-700 space-y-1.5 leading-relaxed">
                <p>
                  <span className="font-semibold text-blue-900">Primary Threat:</span> <span className="font-semibold">Brainshark</span> (incumbent) - faces integration challenges post-acquisition and lacks unified platform capabilities
                </p>
                <p>
                  <span className="font-semibold text-blue-900">Active Competitors:</span> 3 total - Brainshark (High), Highspot (Medium - content-focused), Allego (Medium - video-first)
                </p>
                <p>
                  <span className="font-semibold text-blue-900">Key Battleground:</span> Sales readiness vs. content management - competitors lack integrated AI coaching, conversation intelligence, and comprehensive analytics
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allCompetitors.map((competitor) => (
            <button
              key={competitor.id}
              onClick={() => setSelectedCompetitorId(competitor.id)}
              className="bg-white border border-gray-200 rounded-lg p-5 hover:border-blue-300 hover:shadow-md transition-all text-left"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-14 h-14 ${competitor.color} rounded-lg flex items-center justify-center text-white text-lg font-bold flex-shrink-0`}>
                  {competitor.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{competitor.name}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {competitor.status && (
                      <span className="px-2 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded border border-orange-200">
                        {competitor.status}
                      </span>
                    )}
                    {competitor.threatLevel && (
                      <span className={`px-2 py-1 text-xs font-semibold rounded border ${getThreatLevelColor(competitor.threatLevel)}`}>
                        {competitor.threatLevel}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {competitor.competingProducts && (
                <p className="text-xs text-gray-600 mb-3">
                  <span className="font-medium">Competing:</span> {competitor.competingProducts.join(', ')}
                </p>
              )}

              {competitor.dealOneLiner && (
                <p className="text-sm text-gray-700 leading-relaxed border-l-2 border-blue-200 pl-3">
                  {competitor.dealOneLiner}
                </p>
              )}
            </button>
          ))}
        </div>
        </div>
      </div>

      {selectedCompetitor && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-40"
            onClick={() => setSelectedCompetitorId(null)}
          />
          <div className="fixed top-0 right-0 h-full w-full lg:w-2/3 bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-xl font-semibold text-gray-900">Competitor Details</h2>
              <button
                onClick={() => setSelectedCompetitorId(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-16 h-16 ${selectedCompetitor.color} rounded flex items-center justify-center text-white text-2xl font-bold`}>
                    {selectedCompetitor.logo}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-semibold text-gray-900">{selectedCompetitor.name}</h2>
                      {selectedCompetitor.status && (
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                          {selectedCompetitor.status}
                        </span>
                      )}
                    </div>
                    {selectedCompetitor.description && (
                      <p className="text-sm text-gray-700 leading-relaxed mb-3">
                        {selectedCompetitor.description} <a href="#" className="text-blue-600 hover:text-blue-700">brainshark.com</a>
                      </p>
                    )}
                    {selectedCompetitor.competitiveSummary && (
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h3 className="text-sm font-semibold text-blue-900 mb-2">Competitive Positioning</h3>
                        <p className="text-sm text-blue-800 leading-relaxed">
                          {selectedCompetitor.competitiveSummary}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {selectedCompetitor.competingProducts && (
                  <div className="mt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="w-4 h-4 text-blue-600" />
                      <h3 className="text-sm font-semibold text-gray-900">Competing products</h3>
                      <a href="#" className="text-xs text-blue-600 hover:text-blue-700">brainshark.com +3 more</a>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedCompetitor.competingProducts.map((product, index) => (
                        <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded">
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedCompetitor.strengths && (
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <h3 className="text-sm font-semibold text-gray-900">Strengths</h3>
                    </div>
                    <ul className="space-y-3 text-sm text-gray-700">
                      {selectedCompetitor.strengths.map((item, index) => (
                        <li key={index} className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>
                            {item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedCompetitor.weaknesses && (
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <TrendingDown className="w-5 h-5 text-red-600" />
                      <h3 className="text-sm font-semibold text-gray-900">Weaknesses</h3>
                    </div>
                    <ul className="space-y-3 text-sm text-gray-700">
                      {selectedCompetitor.weaknesses
                        .slice(0, showMoreWeaknesses ? undefined : 5)
                        .map((item, index) => (
                          <li key={index} className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>
                              {item.text} {item.source && <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a>}
                            </span>
                          </li>
                        ))}
                    </ul>
                    {selectedCompetitor.weaknesses.length > 5 && (
                      <button
                        onClick={() => setShowMoreWeaknesses(!showMoreWeaknesses)}
                        className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        {showMoreWeaknesses ? 'Show less' : 'Show more'}
                      </button>
                    )}
                  </div>
                )}
              </div>

              {selectedCompetitor.howToWin && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-5 h-5 text-blue-600" />
                    <h3 className="text-sm font-semibold text-gray-900">How to win</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-gray-700">
                    {selectedCompetitor.howToWin.map((item, index) => (
                      <li key={index} className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span>
                          {item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedCompetitor.objectionsResponses && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertCircle className="w-5 h-5 text-blue-600" />
                    <h3 className="text-sm font-semibold text-gray-900">Objections & responses</h3>
                  </div>
                  <div className="space-y-3">
                    {selectedCompetitor.objectionsResponses.map((item, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg">
                        <button
                          onClick={() => setExpandedObjections(prev =>
                            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
                          )}
                          className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition-colors text-left"
                        >
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-900 mb-1">{item.objection}</p>
                            <a href="#" className="text-xs text-blue-600 hover:text-blue-700">{item.source}</a>
                          </div>
                          <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${expandedObjections.includes(index) ? 'rotate-90' : ''}`} />
                        </button>
                        {expandedObjections.includes(index) && (
                          <div className="px-3 pb-3 pt-2 border-t border-gray-200">
                            <p className="text-xs font-medium text-gray-700 mb-2">Response:</p>
                            <p className="text-sm text-gray-700 leading-relaxed">{item.response}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedCompetitor.trapSettingQuestions && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <MessageSquare className="w-5 h-5 text-blue-600" />
                    <h3 className="text-sm font-semibold text-gray-900">Trap-setting questions</h3>
                  </div>
                  <div className="space-y-3">
                    {selectedCompetitor.trapSettingQuestions.map((item, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg">
                        <button
                          onClick={() => setExpandedTrapQuestions(prev =>
                            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
                          )}
                          className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition-colors text-left"
                        >
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-900 mb-1">{item.audience}</p>
                            <a href="#" className="text-xs text-blue-600 hover:text-blue-700">{item.questions[0]?.source || 'brainshark.com'}</a>
                          </div>
                          <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${expandedTrapQuestions.includes(index) ? 'rotate-90' : ''}`} />
                        </button>
                        {expandedTrapQuestions.includes(index) && (
                          <div className="px-3 pb-3 pt-2 border-t border-gray-200">
                            <ul className="space-y-2">
                              {item.questions.map((q, qIndex) => (
                                <li key={qIndex} className="flex gap-2">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span className="text-sm text-gray-700">{q.text} <a href="#" className="text-blue-600 hover:text-blue-700">{q.source}</a></span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedCompetitor.wonOpportunities && (
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Award className="w-5 h-5 text-blue-600" />
                      <h3 className="text-sm font-semibold text-gray-900">Won opportunities</h3>
                      <span className="text-xs text-gray-500">Salesforce</span>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700">
                      {selectedCompetitor.wonOpportunities.map((item, index) => (
                        <li key={index} className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>
                            {item.company} {item.amount && <span className="text-gray-600">({item.amount})</span>}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedCompetitor.displacedOpportunities && (
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                      </svg>
                      <h3 className="text-sm font-semibold text-gray-900">Displaced opportunities</h3>
                      <span className="text-xs text-gray-500">Salesforce</span>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700">
                      {selectedCompetitor.displacedOpportunities.map((item, index) => (
                        <li key={index} className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>
                            {item.company} {item.amount && <span className="text-gray-600">({item.amount})</span>}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
