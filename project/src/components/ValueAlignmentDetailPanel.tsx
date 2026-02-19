import { X, AlertTriangle, Target, Grid3x3 } from 'lucide-react';
import { valueAlignmentDetails } from '../data/valueAlignmentData';

interface ValueAlignmentDetailPanelProps {
  onClose: () => void;
}

export default function ValueAlignmentDetailPanel({ onClose }: ValueAlignmentDetailPanelProps) {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-5xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-lg font-semibold text-gray-900">Problem & Value Alignment</h2>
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
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <h3 className="text-base font-semibold text-gray-900">Pain points</h3>
              </div>
              <ul className="space-y-4">
                {valueAlignmentDetails.painPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-gray-400 mt-1">•</span>
                    <div className="flex-1">
                      <span className="text-sm text-gray-700 leading-relaxed">
                        {point.text}{' '}
                        {point.source && (
                          <span className="text-blue-600 text-sm">{point.source}</span>
                        )}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-blue-600" />
                <h3 className="text-base font-semibold text-gray-900">Desired outcomes</h3>
              </div>
              <ul className="space-y-4">
                {valueAlignmentDetails.desiredOutcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-gray-400 mt-1">•</span>
                    <div className="flex-1">
                      <span className="text-sm text-gray-700 leading-relaxed">
                        {outcome.text}{' '}
                        {outcome.source && (
                          <span className="text-blue-600 text-sm">{outcome.source}</span>
                        )}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 px-6 pt-6 pb-4">
              <Grid3x3 className="w-5 h-5 text-blue-600" />
              <h3 className="text-base font-semibold text-gray-900">Value alignment</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-t border-b border-gray-200 bg-gray-50">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Buyer priorities
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Key KPI
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Seller's proposed value & solution fit
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {valueAlignmentDetails.valueAlignment.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{item.buyerPriority}</div>
                        {item.source && (
                          <div className="text-xs text-gray-500 mt-1">{item.source}</div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{item.keyKPI}</div>
                        {item.kpiSource && (
                          <div className="text-xs text-blue-600 mt-1">{item.kpiSource}</div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{item.sellerValue}</div>
                        {item.sellerSource && (
                          <div className="text-xs text-blue-600 mt-1">{item.sellerSource}</div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
