import { FileText, List, MessageSquare, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { stakeholdersData } from '../data/stakeholdersData';

export default function DealInfoSnapshot() {
  const riskScore = 72;
  const numberOfRisks = 2;
  const criticalActions = 5;

  const getLastMeaningfulInteraction = () => {
    const stakeholdersWithActivity = stakeholdersData
      .filter(s => s.activity?.lastActivity)
      .sort((a, b) => {
        const dateA = new Date(a.activity!.lastActivity.date);
        const dateB = new Date(b.activity!.lastActivity.date);
        return dateB.getTime() - dateA.getTime();
      });

    return stakeholdersWithActivity[0] || null;
  };

  const lastInteraction = getLastMeaningfulInteraction();

  const getRiskColor = (score: number) => {
    if (score <= 30) {
      return {
        bg: 'bg-green-50',
        border: 'border-green-200',
        text: 'text-green-600',
        tagBg: 'bg-green-600',
        tagText: 'text-white'
      };
    } else if (score <= 60) {
      return {
        bg: 'bg-yellow-50',
        border: 'border-yellow-200',
        text: 'text-yellow-600',
        tagBg: 'bg-yellow-500',
        tagText: 'text-white'
      };
    } else {
      return {
        bg: 'bg-red-50',
        border: 'border-red-200',
        text: 'text-red-600',
        tagBg: 'bg-red-600',
        tagText: 'text-white'
      };
    }
  };

  const riskColors = getRiskColor(riskScore);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-5">
        <FileText className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-bold text-gray-900">Deal Snapshot</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className={`${riskColors.bg} rounded-lg p-3 border ${riskColors.border}`}>
          <div className="text-sm font-semibold text-gray-900 mb-2">Risk Score</div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center px-3 py-1 ${riskColors.tagBg} ${riskColors.tagText} text-xs font-medium rounded-full`}>
              {riskScore}/100
            </span>
            <span className="text-xs text-gray-600">({numberOfRisks} risks)</span>
          </div>
        </div>
        <div className="bg-red-50 rounded-lg p-3 border border-red-200">
          <div className="text-sm font-semibold text-gray-900 mb-2">Critical Actions</div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-red-700">
              {criticalActions}
            </span>
            <span className="text-xs text-gray-600">pending</span>
          </div>
        </div>
      </div>

      <div className="bg-white/60 rounded-lg p-4 border border-gray-200 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <List className="w-4 h-4 text-blue-600" />
          <h4 className="text-sm font-semibold text-gray-900">Quick Summary</h4>
        </div>
        <ul className="space-y-2.5 text-sm text-gray-700">
          <li className="flex gap-2">
            <span>•</span>
            <span><strong>Evaluating Mindtickle</strong> to replace Brainshark and Mediafly with unified enablement platform</span>
          </li>
          <li className="flex gap-2">
            <span>•</span>
            <span><strong>Soft VOC from VP Kathryn Macrina</strong> with final budget confirmation pending</span>
          </li>
          <li className="flex gap-2">
            <span>•</span>
            <span><strong>SCORM integration concerns</strong> regarding legal review requirements and compliance standards need resolution before final approval <span className="inline-flex items-center px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded border border-red-200">Risk</span></span>
          </li>
          <li className="flex gap-2">
            <span>•</span>
            <span><strong>Stakeholder alignment challenges</strong> with competing vendor preferences and internal decision-making process across revenue teams <span className="inline-flex items-center px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded border border-red-200">Risk</span></span>
          </li>
        </ul>
      </div>

      {lastInteraction && (
        <div className="bg-white/60 rounded-lg p-4 border border-gray-200 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-4 h-4 text-green-600" />
            <h4 className="text-sm font-semibold text-gray-900">Last Meaningful Interaction</h4>
          </div>
          <p className="text-sm text-gray-700">
            {lastInteraction.name} on {lastInteraction.activity!.lastActivity.date} via <Link to="/deal-timeline" className="text-blue-600 hover:text-blue-800 hover:underline">{lastInteraction.activity!.lastActivity.action}</Link>
          </p>
        </div>
      )}

      <div className="bg-white/60 rounded-lg p-4 border border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-4 h-4 text-orange-600" />
          <h4 className="text-sm font-semibold text-gray-900">3/8 MEDDPICC Uncovered</h4>
        </div>
        <ul className="space-y-2 text-sm text-gray-700 mb-3">
          <li className="flex gap-2">
            <span className="text-red-600">✗</span>
            <span><strong>Metrics:</strong> Need concrete ROI metrics to support budget approval internally</span>
          </li>
          <li className="flex gap-2">
            <span className="text-red-600">✗</span>
            <span><strong>Paper Process:</strong> Legal review requirements for SCORM compliance not fully mapped</span>
          </li>
          <li className="flex gap-2">
            <span className="text-red-600">✗</span>
            <span><strong>Competition:</strong> Brainshark renewal timing and Allego preference by VP Revenue Acceleration need addressing</span>
          </li>
        </ul>
        <Link
          to="/sales-methodology"
          className="text-xs text-blue-600 hover:text-blue-800 font-medium hover:underline inline-flex items-center"
        >
          View Full Coverage →
        </Link>
      </div>

    </div>
  );
}
