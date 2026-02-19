import DealGuideLayout from '../components/DealGuideLayout';
import { CheckCircle } from 'lucide-react';

export default function SalesMethodologyPage() {
  return (
    <DealGuideLayout>
      <div className="max-w-[1200px] mx-auto px-8 pb-8 pt-16">
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <CheckCircle className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">Sales Methodology Coverage</h2>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">MEDDPICC Analysis</h3>
                <span className="text-sm text-gray-600">5/8 Covered, 3/8 Uncovered</span>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    Covered (5/8)
                  </h4>
                  <div className="space-y-3 text-sm text-gray-700">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="font-semibold mb-1">✓ Economic Buyer</div>
                      <div>VP Kathryn Macrina has budget authority and is championing internally</div>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="font-semibold mb-1">✓ Decision Criteria</div>
                      <div>Platform consolidation, ramp time reduction, competency tracking, SCORM compliance</div>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="font-semibold mb-1">✓ Decision Process</div>
                      <div>C-level decision expected July 3 based on business case presentation</div>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="font-semibold mb-1">✓ Identify Pain</div>
                      <div>Fragmented systems (Brainshark + Mediafly), 2+ year ramp time, lack of readiness tracking</div>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="font-semibold mb-1">✓ Champion</div>
                      <div>Kathryn Macrina (VP) actively driving internal approvals and stakeholder alignment</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                    Uncovered (3/8)
                  </h4>
                  <div className="space-y-3 text-sm text-gray-700">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <div className="font-semibold mb-1 text-red-900">✗ Metrics</div>
                      <div>No concrete ROI metrics to support budget approval. Need to develop quantified business case.</div>
                    </div>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <div className="font-semibold mb-1 text-red-900">✗ Paper Process</div>
                      <div>Legal review requirements for SCORM compliance not fully understood. Contract approval path unclear.</div>
                    </div>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <div className="font-semibold mb-1 text-red-900">✗ Competition</div>
                      <div>Brainshark renewal window creates risk. VP Revenue Acceleration may prefer Allego. Need competitive positioning.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DealGuideLayout>
  );
}
