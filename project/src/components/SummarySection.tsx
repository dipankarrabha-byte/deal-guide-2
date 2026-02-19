import { ChevronRight, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SummarySection() {
  const navigate = useNavigate();

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-purple-600" />
          <h3 className="text-base font-semibold text-gray-900">Summary</h3>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full border border-green-200">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Healthy
          </span>
        </div>
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('openTimeline'))}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Activity Timeline
        </button>
      </div>

      <ul className="space-y-3 text-sm text-gray-700 mb-5">
        <li className="flex gap-2">
          <span>•</span>
          <span><strong>Evaluating Mindtickle</strong> to replace Brainshark and Mediafly with a unified enablement platform</span>
        </li>
        <li className="flex gap-2">
          <span>•</span>
          <span><strong>Deal status:</strong> Final negotiations with soft VOC from VP Kathryn Macrina</span>
        </li>
        <li className="flex gap-2">
          <span>•</span>
          <span><strong>Key concerns:</strong> SCORM integration and internal alignment with manager Ben</span>
        </li>
        <li className="flex gap-2">
          <span>•</span>
          <span><strong>Timeline:</strong> Decision expected by July 3, potential June close pending budget alignment <a href="#" className="text-blue-600 hover:text-blue-700">mindtickle.com +3 more</a></span>
        </li>
      </ul>

      <div className="space-y-4">
        <details className="group">
          <summary className="flex items-center justify-between cursor-pointer list-none py-2 hover:bg-gray-50 px-3 rounded-lg transition-colors">
            <span className="text-sm font-semibold text-gray-900">Key milestones</span>
            <ChevronRight className="w-4 h-4 text-gray-400 group-open:rotate-90 transition-transform" />
          </summary>
          <div className="mt-3 pl-4 ml-3 border-l-2 border-gray-200">
            <ul className="space-y-2.5 text-sm text-gray-700">
              <li className="flex gap-2">
                <span>•</span>
                <span>Kathryn is working internally for <strong>budget confirmation and approvals, targeted for July 3</strong>. <a href="#" className="text-blue-600 hover:text-blue-700">Mindtickle ↔ Expedient Discovery...</a></span>
              </li>
            </ul>
          </div>
        </details>

        <details className="group" open>
          <summary className="flex items-center justify-between cursor-pointer list-none py-2 hover:bg-gray-50 px-3 rounded-lg transition-colors">
            <span className="text-sm font-semibold text-gray-900">Deal insights</span>
            <ChevronRight className="w-4 h-4 text-gray-400 group-open:rotate-90 transition-transform" />
          </summary>
          <div className="mt-3 pl-4 ml-3 border-l-2 border-gray-200">
            <ul className="space-y-2 text-sm text-gray-700 mb-4">
              <li className="flex gap-2">
                <span>•</span>
                <span><strong>Strong momentum</strong> with committed champion and clear technical fit</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span><strong>Three critical risks:</strong> Budget approval timing (July 3 deadline), Brainshark renewal competition, incomplete stakeholder alignment</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span><strong>Win probability:</strong> 75% with current POC progression narrowing</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span><strong>Action required:</strong> Immediate steps essential to secure $850K opportunity <a href="#" className="text-blue-600 hover:text-blue-700">mindtickle.com +3 more</a></span>
              </li>
            </ul>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">What&apos;s working</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span>•</span>
                    <span><strong>VOC won:</strong> Buyer has signaled clear preference for Mindtickle over competitors. <a href="#" className="text-blue-600 hover:text-blue-700">Mindtickle Expedient Discovery...</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span>•</span>
                    <span><strong>Stakeholder engagement:</strong> Katie, Ben, and James are actively involved in the evaluation. <a href="#" className="text-blue-600 hover:text-blue-700">Zoominfo</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span>•</span>
                    <span><strong>Decision timeline in place:</strong> C-level decision expected by July 3 based on the business case. <a href="#" className="text-blue-600 hover:text-blue-700">businesswire.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span>•</span>
                    <span><strong>Product fit indicators:</strong> Interest in DSRs, Confluence AI integration, and unified content workflows. <a href="#" className="text-blue-600 hover:text-blue-700">Clearbit</a></span>
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">What&apos;s not working</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span>•</span>
                    <span><strong>Leadership hesitation:</strong> Preference for the status quo may delay deal until Brainshark renewal ends. <a href="#" className="text-blue-600 hover:text-blue-700">LinkedIn</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span>•</span>
                    <span><strong>Missing hard ROI:</strong> No concrete ROI metrics to support budget approval internally. <a href="#" className="text-blue-600 hover:text-blue-700">Mindtickle &lt;&gt; Expedient Discovery...</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span>•</span>
                    <span><strong>SCORM concerns unresolved:</strong> Compliance training and SCORM migration remain as blockers. <a href="#" className="text-blue-600 hover:text-blue-700">Clearbit</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span>•</span>
                    <span><strong>Demo feedback:</strong> Perception that examples were not specific enough for James&apos; use cases. <a href="#" className="text-blue-600 hover:text-blue-700">Zoominfo</a></span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </details>
      </div>
    </div>
  );
}
