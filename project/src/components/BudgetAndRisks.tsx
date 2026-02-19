import { ChevronRight, DollarSign } from 'lucide-react';
import Tooltip from './Tooltip';

export default function BudgetAndRisks() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <DollarSign className="w-5 h-5 text-blue-600" />
        <h3 className="text-base font-semibold text-gray-900">Budget and risks</h3>
        <Tooltip content="Key financial considerations and potential risks that could impact deal closure" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Commercials and budget</h4>
          <ul className="space-y-2.5 text-sm text-gray-700">
            <li className="flex gap-2">
              <span>•</span>
              <span>Kathryn working to <strong>secure budget approval</strong> tied to LMS deal</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Leadership recognizing <strong>inefficiency of current spend</strong></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Final budget confirmation expected before <strong>July 3 decision</strong></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Expedient's <strong>Brainshark renewal</strong> has 90-day replacement window creating hard deadline <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com +3 more</a></span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Risks and challenges</h4>
          <ul className="space-y-2.5 text-sm text-gray-700">
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Competing priorities and budget constraints</strong> may delay approval. <a href="#" className="text-blue-600 hover:text-blue-700">Mindtickle ↔ Expedient Discovery...</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Alignment within Bryan's team</strong> and the VP of Revenue Acceleration, who may prefer Allego. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Risk tied to <strong>Brainshark's renewal cycle</strong>, encouraging delay. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com +3 more</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>SCORM compliance concerns</strong> raised, requiring validation with legal before final decision. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Dependence on <strong>Kathryn's internal championing</strong> and alignment with CEO. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com +3 more</a></span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
