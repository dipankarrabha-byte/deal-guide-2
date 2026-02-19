import { X, FileText, AlertTriangle } from 'lucide-react';
import { commercialReadinessDetails } from '../data/commercialReadinessData';

interface CommercialReadinessDetailPanelProps {
  onClose: () => void;
}

export default function CommercialReadinessDetailPanel({ onClose }: CommercialReadinessDetailPanelProps) {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-5xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-lg font-semibold text-gray-900">Budget and risks</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-blue-600" />
                <h3 className="text-base font-semibold text-gray-900">Commercials and budget</h3>
              </div>
              <div className="text-sm text-gray-700 leading-relaxed">
                {commercialReadinessDetails.commercialsAndBudget.description.split(/(\$\d+-\d+k|July \d+|Brainshark renewal|secure budget approval)/g).map((part, index) => {
                  if (part === 'secure budget approval' || part === 'Brainshark renewal') {
                    return <strong key={index}>{part}</strong>;
                  }
                  if (part.startsWith('$') || part.startsWith('July')) {
                    return <strong key={index}>{part}</strong>;
                  }
                  return <span key={index}>{part}</span>;
                })}{' '}
                <span className="text-blue-600 text-sm">
                  {commercialReadinessDetails.commercialsAndBudget.sources.join(' ')}
                </span>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <h3 className="text-base font-semibold text-gray-900">Risks and challenges</h3>
              </div>
              <ul className="space-y-4">
                {commercialReadinessDetails.risksAndChallenges.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-gray-400 mt-1">•</span>
                    <div className="flex-1">
                      <span className="text-sm text-gray-700 leading-relaxed">
                        {item.risk.split(/(\$\d+-\d+k|budget constraints|VP of Revenue Acceleration|prefer Allego|Brainshark's renewal|SCORM compliance|Kathryn's internal championing)/g).map((part, partIndex) => {
                          if (part === 'budget constraints' || part === 'VP of Revenue Acceleration' ||
                              part === 'prefer Allego' || part === "Brainshark's renewal" ||
                              part === 'SCORM compliance' || part === "Kathryn's internal championing") {
                            return <strong key={partIndex}>{part}</strong>;
                          }
                          return <span key={partIndex}>{part}</span>;
                        })}{' '}
                        <span className="text-blue-600 text-sm">{item.source}</span>
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
