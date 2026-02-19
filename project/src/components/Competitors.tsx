import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Target } from 'lucide-react';
import { competitorsData } from '../data/competitorsData';

interface CompetitorsProps {
  showAsSection?: boolean;
}

export default function Competitors({ showAsSection = false }: CompetitorsProps) {
  const [selectedCompetitorId, setSelectedCompetitorId] = useState<string>(competitorsData[0]?.id || 'brainshark');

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

  const selectedCompetitor = competitorsData.find(c => c.id === selectedCompetitorId) || competitorsData[0];

  const content = (
    <>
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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-3">
          {competitorsData.map((competitor) => (
            <button
              key={competitor.id}
              onClick={() => setSelectedCompetitorId(competitor.id)}
              className={`w-full text-left p-4 rounded-lg border transition-all ${
                selectedCompetitorId === competitor.id
                  ? 'bg-blue-50 border-blue-300 shadow-sm'
                  : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 ${competitor.color} rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-sm`}>
                  {competitor.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">{competitor.name}</h4>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {competitor.status && (
                      <span className="px-2 py-0.5 text-xs font-medium bg-orange-100 text-orange-700 rounded-full border border-orange-200">
                        {competitor.status}
                      </span>
                    )}
                    {competitor.threatLevel && (
                      <span className={`px-2 py-0.5 text-xs font-semibold rounded-full border ${getThreatLevelColor(competitor.threatLevel)}`}>
                        {competitor.threatLevel} Threat
                      </span>
                    )}
                  </div>
                  {competitor.competingProducts && (
                    <p className="text-xs text-gray-600 mb-1.5">
                      <span className="font-medium">Competing:</span> {competitor.competingProducts.join(', ')}
                    </p>
                  )}
                  {competitor.dealOneLiner && (
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {competitor.dealOneLiner}
                    </p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-4">
              <div className={`w-16 h-16 ${selectedCompetitor.color} rounded-lg flex items-center justify-center text-white text-2xl font-bold shadow-sm`}>
                {selectedCompetitor.logo}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="text-xl font-bold text-gray-900">{selectedCompetitor.name}</h4>
                  {selectedCompetitor.status && (
                    <span className="px-2 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded-full border border-orange-200">
                      {selectedCompetitor.status}
                    </span>
                  )}
                  {selectedCompetitor.threatLevel && (
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getThreatLevelColor(selectedCompetitor.threatLevel)}`}>
                      {selectedCompetitor.threatLevel} Threat
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-600 mb-3">
                  <span className="font-medium">Competing products:</span> {selectedCompetitor.competingProducts?.join(', ')}
                </p>
              </div>
            </div>

            {selectedCompetitor.competitiveSummary && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h5 className="text-xs font-semibold text-blue-900 mb-1.5">Competitive Positioning</h5>
                <p className="text-xs text-blue-800 leading-relaxed">
                  {selectedCompetitor.competitiveSummary}
                </p>
              </div>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center gap-1.5 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <h5 className="text-sm font-semibold text-gray-900">Their Strengths</h5>
                </div>
                {selectedCompetitor.strengths && selectedCompetitor.strengths.length > 0 ? (
                  <ul className="space-y-2">
                    {selectedCompetitor.strengths.map((strength, idx) => (
                      <li key={idx} className="text-xs text-gray-600 leading-relaxed flex items-start gap-1.5">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span>{strength.text}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-gray-400 italic">No data available</p>
                )}
              </div>

              <div>
                <div className="flex items-center gap-1.5 mb-3">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <h5 className="text-sm font-semibold text-gray-900">Their Weaknesses</h5>
                </div>
                {selectedCompetitor.weaknesses && selectedCompetitor.weaknesses.length > 0 ? (
                  <ul className="space-y-2">
                    {selectedCompetitor.weaknesses.map((weakness, idx) => (
                      <li key={idx} className="text-xs text-gray-600 leading-relaxed flex items-start gap-1.5">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span>{weakness.text}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-gray-400 italic">No data available</p>
                )}
              </div>

              <div>
                <div className="flex items-center gap-1.5 mb-3">
                  <Target className="w-4 h-4 text-blue-600" />
                  <h5 className="text-sm font-semibold text-gray-900">How to Win</h5>
                </div>
                {selectedCompetitor.howToWin && selectedCompetitor.howToWin.length > 0 ? (
                  <ul className="space-y-2">
                    {selectedCompetitor.howToWin.map((win, idx) => (
                      <li key={idx} className="text-xs text-gray-600 leading-relaxed flex items-start gap-1.5">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span>{win.text}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-gray-400 italic">No data available</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  if (showAsSection) {
    return content;
  }

  return (
    <div className="space-y-4">
      {content}
    </div>
  );
}
