import { useState } from 'react';
import { X, Hand, ChevronDown, ChevronUp } from 'lucide-react';
import { riskObjectionDetails } from '../data/riskObjectionData';

interface RiskObjectionDetailPanelProps {
  onClose: () => void;
}

export default function RiskObjectionDetailPanel({ onClose }: RiskObjectionDetailPanelProps) {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const toggleExpanded = (index: number) => {
    setExpandedItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-5xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <Hand className="w-5 h-5 text-gray-700" />
            <h2 className="text-lg font-semibold text-gray-900">Objections raised</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {riskObjectionDetails.objections.map((objection, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleExpanded(index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1 text-left">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-base font-semibold text-gray-900">{objection.title}</h3>
                    <span className="text-sm text-gray-500">{objection.source}</span>
                  </div>
                </div>
                {expandedItems.includes(index) ? (
                  <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0 ml-4" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0 ml-4" />
                )}
              </button>

              {expandedItems.includes(index) && (
                <div className="px-6 pb-4 border-t border-gray-100">
                  <div className="pt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Seller response:</p>
                    <p className="text-sm text-gray-700">
                      {objection.sellerResponse}{' '}
                      <span className="text-blue-600">{objection.responseSource}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
