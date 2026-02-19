import { useNavigate } from 'react-router-dom';
import { ChevronDown, FileText, Target, AlertCircle, Layers, DollarSign, TrendingUp } from 'lucide-react';
import DealGuideLayout from '../components/DealGuideLayout';
import { useState } from 'react';

export default function DealContextPage() {
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState<string[]>(['summary']);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  return (
    <DealGuideLayout>
      <div className="max-w-[1400px] mx-auto px-6 pb-6 pt-16">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Deal context</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleSection('summary')}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-600" />
                  <h3 className="text-sm font-semibold text-gray-900">Summary</h3>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.dispatchEvent(new CustomEvent('openTimeline'));
                    }}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Timeline
                  </button>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedSections.includes('summary') ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {expandedSections.includes('summary') && (
                <div className="px-5 pb-5 space-y-4">
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex gap-2">
                      <span className="text-gray-400">•</span>
                      <span>Evaluating Mindtickle to <strong>replace Brainshark and Mediafly</strong> with unified enablement platform</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-gray-400">•</span>
                      <span><strong>Deal size:</strong> $450K ARR for 100 users across SCOMM, consulting, and revenue kick teams</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-gray-400">•</span>
                      <span><strong>Timeline:</strong> Expected close date Aug 9, potential June close pending budget alignment <a href="#" className="text-blue-600 hover:text-blue-700">mindtickle.com +3 more</a></span>
                    </li>
                  </ul>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Key milestones</h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span>Kathryn is working internally for <strong>budget confirmation and approvals, targeted for July 3</strong>. <a href="#" className="text-blue-600 hover:text-blue-700">Mindtickle ↔ Expedient Discovery...</a></span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Deal insights</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span><strong>Strong momentum</strong> with committed champion and clear technical fit</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span><strong>Three critical risks:</strong> Budget approval timing (July 3), Brainshark renewal competition, stakeholder alignment gaps</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span><strong>Immediate action essential</strong> to secure deal with POC playbooks and demos <a href="#" className="text-blue-600 hover:text-blue-700">mindtickle.com +3 more</a></span>
                      </li>
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">What's working</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>VOC demo</strong> went well, standard close preference for Mindtickle over competitors. <a href="#" className="text-blue-600 hover:text-blue-700">Mindtickle ↔ Expedient Discovery...</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Champion engagement</strong> with Rev. SVP, Kathryn and all key stakeholders. <a href="#" className="text-blue-600 hover:text-blue-700">Clearbit</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Decision timeline in place</strong>: Q-and decision expected by July 3 based on VOC success for <strong>POC playbooks case</strong>, helping onboard revenue kick, and Salesforce integration support. <a href="#" className="text-blue-600 hover:text-blue-700">Clearbit</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Aligns well to consolidation objectives: <strong>LMS, content integration, and unified content workflows</strong>. <a href="#" className="text-blue-600 hover:text-blue-700">Clearbit</a></span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">What's not working</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Leadership hesitation</strong>: Preference for the status quo may delay deal until <strong>Brainshark renewal</strong>. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Missing hard ROI</strong>: No concrete, value-based business case yet. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>SCOMM concerns unresolved</strong>: Compliance training and SCOMM migration remain a decision blocker. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Demo didn't close pain</strong>: Product demo was not specific enough for James' use cases. <a href="#" className="text-blue-600 hover:text-blue-700">Zoominfo</a></span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Current challenges</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Fragmented enablement and content systems (Brainshark + Mediafly)</strong> leading to scattered tooling and lack of compliance training integration. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Long seller ramp time (&gt;2 years)</strong> impacting productivity. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Lack of clear competency progression and readiness</strong> tracking for sellers at different levels (A/B/C classification). <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>HR pressure for forecasting accountability</strong> and readiness tracking. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Pressure to establish partner enablement and certification</strong> programs but lack of scalable systems. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Old tooling and technical debt</strong> from Brainshark's updates. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Desired outcomes</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Reduce seller ramp time</strong> while increasing readiness tracking. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Consolidate LMS and CMS</strong> into a single, scalable platform. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Improve sales performance by forecasting accuracy</strong>, better data, and pipeline acceleration. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Enable competency-progression tracking</strong> across A/B/C tiers and manager coaching. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Establish scalable partner enablement and certification programs</strong>. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Integrate readiness and content</strong> for clean data flow. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>AI-driven readiness insights</strong> aligned with Sandler call methodology. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Current tech stack</h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span><strong>Brainshark</strong> - LMS, under renewal consideration, dissatisfaction expressed. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span><strong>Mediafly</strong> - CMS, currently used for content and partner certification. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span><strong>Confluence</strong> - Primary content source for James. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span><strong>Salesforce</strong> - CRM tied directly to forecasting and pipeline. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span><strong>Highspot (Limited)</strong> - Previously used for DSR, experience disliked. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400">•</span>
                        <span><strong>Sandler CoI (Interest)</strong> - Aligned with leadership's AI vision. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleSection('budget')}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-purple-600" />
                  <h3 className="text-sm font-semibold text-gray-900">Budget and risks</h3>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform ${
                    expandedSections.includes('budget') ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedSections.includes('budget') && (
                <div className="px-5 pb-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Commercials and budget</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Kathryn working to <strong>secure budget approval</strong> tied to LMS deal</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Leadership recognizing <strong>inefficiency of current spend</strong></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Final budget confirmation expected before <strong>July 3 decision</strong></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Expedient's <strong>Brainshark renewal</strong> has 90-day replacement window <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com +3 more</a></span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Risks and challenges</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Competing priorities and budget constraints</strong> may delay approval. <a href="#" className="text-blue-600 hover:text-blue-700">Mindtickle ↔ Expedient Discovery...</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>Alignment within Bryan's team</strong> and the VP of Revenue Acceleration, who may prefer Allego. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Risk tied to <strong>Brainshark's renewal cycle</strong>, encouraging delay. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com +3 more</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span><strong>SCOMM compliance concerns</strong> raised, requiring validation with legal before final decision. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Dependence on <strong>Kathryn's internal championing</strong> and alignment with CEO. <a href="#" className="text-blue-600 hover:text-blue-700">expedient.com +3 more</a></span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleSection('objections')}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-purple-600" />
                  <h3 className="text-sm font-semibold text-gray-900">Objections raised</h3>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform ${
                    expandedSections.includes('objections') ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedSections.includes('objections') && (
                <div className="px-5 pb-5 space-y-3">
                  <button className="w-full text-left p-3 border border-gray-200 rounded hover:border-gray-300 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">
                        SCOMM compliance & integration <a href="#" className="text-blue-600 hover:text-blue-700 text-xs ml-1">Mindtickle ↔ Expedient Discovery...</a>
                      </span>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>
                  </button>
                  <button className="w-full text-left p-3 border border-gray-200 rounded hover:border-gray-300 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">
                        Timing & Brainshark renewal <a href="#" className="text-blue-600 hover:text-blue-700 text-xs ml-1">Mindtickle ↔ Expedient Discovery...</a>
                      </span>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleSection('methodology')}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  <h3 className="text-sm font-semibold text-gray-900">Sales methodology coverage</h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500">Mindtickle ↔ Expedient Discovery...</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedSections.includes('methodology') ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {expandedSections.includes('methodology') && (
                <div className="px-5 pb-5">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Element</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700">
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Metrics</td>
                        <td className="py-3 px-4">3 - Identified specific metrics but lacking customer's full agreement on their impact.</td>
                        <td className="py-3 px-4">ROI target: 2-3x within 18 months through reduced ramp time and improved seller productivity.</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Economic Buyer</td>
                        <td className="py-3 px-4">4 - EB is in agreement with the terms of the deal and shows interest in proceeding.</td>
                        <td className="py-3 px-4">Kathryn Macrina (VP Enablement) - Confirmed economic buyer with sign-off on budget decision.</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Decision Criteria</td>
                        <td className="py-3 px-4">2 - Decision criteria is mostly understood but not documented or formally agreed upon.</td>
                        <td className="py-3 px-4">SCOMM compliance requirement, unified LMS-CMS platform capability, and Salesforce integration capability.</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Decision Process</td>
                        <td className="py-3 px-4">3 - Good understanding of the decision process, though some details may be missing.</td>
                        <td className="py-3 px-4">Kathryn leading evaluation, needs CEO (Ben) approval for final decision by July 3.</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Paper Process</td>
                        <td className="py-3 px-4">1 - Unknown or not started.</td>
                        <td className="py-3 px-4">Standard vendor procurement, budget approvals and contract negotiation.</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Identify Pain</td>
                        <td className="py-3 px-4">2 - General pain identified but lacks connection to their specific capabilities.</td>
                        <td className="py-3 px-4">Immediate impact: Continued 2-year seller ramp time affecting $200K annually in lost productivity.</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Champion</td>
                        <td className="py-3 px-4">1 - Champion is highly committed, actively taking internally on our behalf, with a clear plan to support our win.</td>
                        <td className="py-3 px-4">Kathryn Macrina actively championing internally, being advocate for Mindtickle during budget discussions.</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Competition</td>
                        <td className="py-3 px-4">2 - Good understanding of competition with strategies actively undermining competitive's efforts and positioning us as the preferred provider.</td>
                        <td className="py-3 px-4">Allego (indirect - VP Revenue Acceleration), Brainshark up for renewal with dissatisfaction expressed.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="bg-white border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleSection('value')}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  <h3 className="text-sm font-semibold text-gray-900">Value alignment</h3>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform ${
                    expandedSections.includes('value') ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedSections.includes('value') && (
                <div className="px-5 pb-5">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Buyer priorities</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Key KPI</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Seller's proposed value & solution fit</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700">
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Consolidate LMS & CMS. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">Mindtickle ↔ Expedient Dis...</a></td>
                        <td className="py-3 px-4">System efficiency. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">expedient.com</a></td>
                        <td className="py-3 px-4">Mindtickle unifies content, training, and seller readiness in one platform. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">expedient.com</a></td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Improve seller readiness & ramp. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">Mindtickle ↔ Expedient Dis...</a></td>
                        <td className="py-3 px-4">Ramp time reduction. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">expedient.com</a></td>
                        <td className="py-3 px-4">Readiness Index and competency tracking streamline onboarding. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">expedient.com</a></td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Forecasting accuracy. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">Mindtickle ↔ Expedient Dis...</a></td>
                        <td className="py-3 px-4">Improved forecast accuracy. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">expedient.com</a></td>
                        <td className="py-3 px-4">Ties enablement efforts to pipeline and forecasting metrics via SFDC integration. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">expedient.com</a></td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">Partner enablement. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">Mindtickle ↔ Expedient Dis...</a></td>
                        <td className="py-3 px-4">Partner ramp and certification. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">expedient.com</a></td>
                        <td className="py-3 px-4">Provides scalable partner tracking for partner ecosystem. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">expedient.com</a></td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4">AI-driven readiness. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">Mindtickle ↔ Expedient Dis...</a></td>
                        <td className="py-3 px-4">AI-aligned insights. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">expedient.com</a></td>
                        <td className="py-3 px-4">Mindtickle's AI functionalities align with Sandler and leadership's vision. <a href="#" className="text-blue-600 hover:text-blue-700 text-xs">expedient.com</a></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">Stakeholders</h3>
                <button
                  onClick={() => navigate('/stakeholders')}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  View all
                </button>
              </div>
              <div className="space-y-3">
                {[
                  {
                    name: 'Kathryn Macrina',
                    title: 'VP of Enablement',
                    role: 'Economic buyer',
                    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kathryn',
                  },
                  {
                    name: 'Ben Gallo',
                    title: 'VP of Revenue Acceleration',
                    role: 'Champion',
                    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ben',
                  },
                  {
                    name: 'Jonathan',
                    title: 'SVP Learning Specialist',
                    role: 'Low influence',
                    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jonathan',
                  },
                ].map((stakeholder, index) => (
                  <button
                    key={index}
                    onClick={() => navigate('/stakeholders')}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                  >
                    <img
                      src={stakeholder.image}
                      alt={stakeholder.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-900">{stakeholder.name}</h4>
                      <p className="text-xs text-gray-600">{stakeholder.title}</p>
                      <span
                        className={`inline-block mt-1 px-2 py-0.5 text-xs rounded ${
                          stakeholder.role === 'Economic buyer'
                            ? 'bg-green-100 text-green-700'
                            : stakeholder.role === 'Champion'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {stakeholder.role}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">Competitors</h3>
                <button
                  onClick={() => navigate('/competitors')}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  View all
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'Brainshark', logo: 'BN', color: 'bg-red-500', products: 'AI Roleplay, Sales Training, Sales Content Management' },
                  { name: 'Highspot', logo: '◉', color: 'bg-blue-500', products: 'AI Roleplay, Sales Training, Sales Content Management' },
                  { name: 'Allego', logo: 'al', color: 'bg-orange-500', products: 'AI Roleplay, Sales Training, Sales Content Management' },
                ].map((competitor, index) => (
                  <button
                    key={index}
                    onClick={() => navigate('/competitors')}
                    className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-8 h-8 ${competitor.color} rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                      >
                        {competitor.logo}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 mb-1">{competitor.name}</h4>
                        <p className="text-xs text-gray-600">Competing products: {competitor.products}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DealGuideLayout>
  );
}
