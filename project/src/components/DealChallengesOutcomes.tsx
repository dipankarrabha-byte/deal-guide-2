import { Target } from 'lucide-react';
import Tooltip from './Tooltip';

export default function DealChallengesOutcomes() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <Target className="w-5 h-5 text-blue-600" />
        <h3 className="text-base font-semibold text-gray-900">Challenges and desired outcomes</h3>
        <Tooltip content="Customer pain points and what they hope to achieve with this solution" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Current challenges</h4>
          <ul className="space-y-2.5 text-sm text-gray-700">
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Fragmented enablement and content systems (Brainshark + Mediafly)</strong> leading to scattered tooling and lack of compliance training integration. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Long seller ramp time (&gt;2 years)</strong> impacting productivity. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Lack of clear competency progression and readiness</strong> tracking for sellers at different levels (A/B/C classification). <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>HR pressure for forecasting accountability</strong> and readiness tracking. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Pressure to establish partner enablement and certification</strong> programs but lack of scalable systems. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Old tooling and technical debt</strong> from Brainshark's updates. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Desired outcomes</h4>
          <ul className="space-y-2.5 text-sm text-gray-700">
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Reduce seller ramp time</strong> while increasing readiness tracking. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Consolidate LMS and CMS</strong> into a single, scalable platform. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Improve sales performance by forecasting accuracy</strong>, better data, and pipeline acceleration. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Enable competency-progression tracking</strong> across A/B/C tiers and manager coaching. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Establish scalable partner enablement and certification programs</strong>. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Integrate readiness and content</strong> for clean data flow. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>AI-driven readiness insights</strong> aligned with Sandler call methodology. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
