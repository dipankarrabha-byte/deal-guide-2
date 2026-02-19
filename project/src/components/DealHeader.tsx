import { RefreshCw, ExternalLink } from 'lucide-react';
import DealHealthScoreMini from './DealHealthScoreMini';

export default function DealHeader() {
  return (
    <div className="fixed top-0 left-0 right-0 z-30 bg-white border-b border-gray-200">
      <div className="px-6 py-3.5">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">EX</span>
            </div>

            <div className="flex-1">
              <h1 className="text-base font-semibold text-gray-900">
                Aviato - Sales Enablement
              </h1>
              <div className="flex items-center gap-2.5 mt-1.5 text-sm">
                <span className="text-gray-600">Transportation</span>
                <span className="px-2.5 py-0.5 bg-orange-100 text-orange-700 text-xs font-medium rounded">
                  4 - Proposal Delivery (60%)
                </span>
                <span className="font-semibold text-gray-900">$67,000</span>
                <span className="text-gray-600">Expected to close by Dec 18, 2025</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              View room
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Last updated: 5:30 pm Aug 8, 2025</span>
              <button className="text-gray-400 hover:text-gray-600">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            <DealHealthScoreMini />
          </div>
        </div>
      </div>
    </div>
  );
}
