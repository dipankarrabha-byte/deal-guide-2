import { useNavigate } from 'react-router-dom';
import { Building2, Users, Calendar, Briefcase, Target, BarChart3, DollarSign, Shield, Package, AlertCircle, Lightbulb } from 'lucide-react';
import DealHeader from '../components/DealHeader';
import NavigationTabs from '../components/NavigationTabs';

export default function CompanyInsightsPage() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <DealHeader />

      <div className="flex-shrink-0 mt-[73px]">
        <NavigationTabs />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1200px] mx-auto px-6 py-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Account</h1>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-2">Company Overview</h4>
              <div className="text-sm text-gray-700 space-y-1.5 leading-relaxed">
                <p>
                  <span className="font-semibold text-blue-900">Profile:</span> Aviato is a <span className="font-semibold">regional managed cloud and data center provider</span> (~600-700 employees, $200M+ revenue) serving mid-market enterprises across healthcare, finance, and professional services
                </p>
                <p>
                  <span className="font-semibold text-blue-900">Key Strengths:</span> Known for high-touch managed services, strong compliance capabilities, disaster recovery expertise, and personalized support that larger hyperscalers cannot match
                </p>
                <p>
                  <span className="font-semibold text-blue-900">Strategic Priorities:</span> Accelerating seller productivity (100-person sales team), consolidating learning and content management systems, and improving forecasting accuracy through better enablement and readiness tracking
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-red-600 rounded flex items-center justify-center flex-shrink-0">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Aviato</h2>
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-4">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Headquarters</p>
                    <p className="text-sm font-medium text-gray-900">Pittsburgh, Pennsylvania, USA</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Employee count</p>
                    <p className="text-sm font-medium text-gray-900">~600-700 employees</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Founded</p>
                    <p className="text-sm font-medium text-gray-900">2001</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Industry</p>
                    <p className="text-sm font-medium text-gray-900">Cloud Services, Data Center Infrastructure</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Public/Private</p>
                    <p className="text-sm font-medium text-gray-900">Private</p>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span>•</span>
                    <span>Provides <strong>managed cloud and data center infrastructure services</strong> for mid-market enterprises</span>
                  </li>
                  <li className="flex gap-2">
                    <span>•</span>
                    <span>Enables improved <strong>IT efficiency, scalability, and compliance</strong> while reducing operational overhead</span>
                  </li>
                  <li className="flex gap-2">
                    <span>•</span>
                    <span>Positioned as <strong>hybrid and multi-cloud enabler</strong> for businesses modernizing infrastructure <a href="#" className="text-blue-600 hover:text-blue-700">mindtickle.com +3 more</a></span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-purple-600" />
                <h3 className="text-sm font-semibold text-gray-900">Key executives</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Shawn McGorry</strong>, CEO <svg className="w-3 h-3 text-blue-600 inline ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Bryan Smith</strong>, President & COO <svg className="w-3 h-3 text-blue-600 inline ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Kathryn Macrina</strong>, VP of Enablement <svg className="w-3 h-3 text-blue-600 inline ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Ben Gallo</strong>, VP of Sales Acceleration <svg className="w-3 h-3 text-blue-600 inline ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>James Michigan</strong>, Learning & Enablement <svg className="w-3 h-3 text-blue-600 inline ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-purple-600" />
                <h3 className="text-sm font-semibold text-gray-900">Products & solutions</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <span>•</span>
                  <span><strong>Managed Cloud Services:</strong> IaaS and Disaster Recovery for high availability and compliance <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span><strong>Data Center Colocation:</strong> Secure hosting across US locations <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span><strong>Disaster Recovery as a Service:</strong> Business-continuity for critical workloads <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span><strong>Hybrid Cloud Management:</strong> Multi-cloud orchestration and management <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span><strong>Compliance and Security Services:</strong> Integrated solutions for regulated industries <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-purple-600" />
              <h3 className="text-sm font-semibold text-gray-900">Market position</h3>
            </div>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="text-gray-400">•</span>
                <span>Positioned as a <strong>leading regional provider of managed cloud and colocation services</strong> in the <strong>US mid-market</strong>, competing with larger hyperscalers on personalized service and compliance capabilities. <a href="#" className="text-blue-600 hover:text-blue-700">mindtickle.com +3 more</a></span>
              </li>
              <li className="flex gap-2">
                <span className="text-gray-400">•</span>
                <span>Focus on enabling <strong>hybrid and multi-cloud strategies</strong> for enterprises requiring tailored, <strong>high-touch support</strong> and <strong>lower operational complexity</strong>. <a href="#" className="text-blue-600 hover:text-blue-700">mindtickle.com +3 more</a></span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-gray-700" />
                <h3 className="text-sm font-semibold text-gray-900">Recent developments</h3>
              </div>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span>Expanded hybrid cloud solutions with enhanced <strong>VMware</strong> and <strong>Kubernetes</strong> management capabilities. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Investment in automation</strong> to streamline managed services operations. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span>Upgraded monitoring toolsets to enhance infrastructure monitoring and optimization. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Strengthening partnerships</strong> with security providers to offer integrated compliance services. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                <h3 className="text-sm font-semibold text-gray-900">Trigger events relevant to Aviato</h3>
              </div>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Leadership drive</strong> to improve <strong>forecasting accuracy</strong> through better enablement. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Dissatisfaction with current LMS (Brainshark)</strong> and <strong>fragmented CMS (Mediafly)</strong> environment. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Evaluation of AI capabilities</strong> and readiness tracking tied to enablement. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Internal initiatives to accelerate seller onboarding and readiness</strong> tied to revenue performance. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              <h3 className="text-sm font-semibold text-gray-900">SWOT analysis</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Strengths</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>High-touch managed services</strong> with strong compliance focus. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Trusted by mid-market and small enterprises. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Proven track record in disaster recovery and uptime guarantees. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Geographic reach with regional data centers across the US. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Weaknesses</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Competes with larger hyperscalers on price and innovation velocity. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Legacy data center assets may constrain agility. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Dependence on mid-market enterprises for growth. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Complexity in transitioning customers from traditional to cloud-native workloads. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Opportunities</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Growing demand for hybrid cloud management and multi-cloud orchestration. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>AI-driven operational efficiency initiatives within customer bases. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Partnerships with SaaS and security vendors for bundled offerings. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Expansion into compliance-heavy industries like healthcare and finance. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Threats</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Intense competition from AWS, Azure, Google Cloud, and Equinix. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Customer shifts toward full hyperscale providers reducing managed services dependency. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Evolving compliance regulations increasing operational costs. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Cybersecurity threats targeting managed service environments. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-5 h-5 text-purple-600" />
              <h3 className="text-sm font-semibold text-gray-900">Business priorities</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Top 3 business priorities</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>Accelerate seller productivity</strong> and reduce ramp time across the 100-person sales team. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>Consolidate learning and content management</strong> for better efficiency and insight. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>Improve forecasting accuracy</strong> by tying seller readiness data to pipeline health. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Solution alignment</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>Mindtickle's readiness index and competency tracking</strong> aligns with the need to categorize and develop sellers systematically. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>DSR and unified LMS-CMS offering</strong> aligns with the consolidation objective. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>Salesforce integration</strong> aligns with forecasting improvement goals and leadership's data expectations. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Success metrics</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>Reduced seller ramp time</strong> from 2 years to targeted benchmarks. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>Increased seller readiness scores</strong> across A, B, C categories. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>Improved forecast accuracy</strong> measured by lower variance in pipeline vs. actuals. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>Increased content usage</strong> effectiveness tied to active learning. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span><strong>Higher certification completion rates</strong> in partner enablement tracks. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="w-5 h-5 text-purple-600" />
              <h3 className="text-sm font-semibold text-gray-900">Financials</h3>
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="text-gray-400">•</span>
                <span><strong>Revenue:</strong> Estimated <strong>~$200M+</strong> (Privately held, not publicly disclosed). <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
              </li>
              <li className="flex gap-2">
                <span className="text-gray-400">•</span>
                <span><strong>Profitability:</strong> Private, but stable growth in recurring revenue from managed services. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
              </li>
              <li className="flex gap-2">
                <span className="text-gray-400">•</span>
                <span><strong>Investors:</strong> Privately held under parent company <strong>Landmark Media Enterprises</strong>. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
              </li>
              <li className="flex gap-2">
                <span className="text-gray-400">•</span>
                <span><strong>Growth Signals:</strong> Continued expansion of cloud services and managed offerings, investment in <strong>AI-driven efficiencies</strong>. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-purple-600" />
                <h3 className="text-sm font-semibold text-gray-900">Direct competitors</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>Flexential:</strong> Competes in hybrid IT solutions with colocation and cloud services. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>TierPoint:</strong> US-based managed cloud and data center provider targeting similar mid-market. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span><strong>INAP (Internap):</strong> Offers hybrid infrastructure services targeting similar customer profiles. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-purple-600" />
                <h3 className="text-sm font-semibold text-gray-900">Customer landscape</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span>Mid-market enterprises across <strong>healthcare</strong>, <strong>finance</strong>, and <strong>professional services</strong> sectors. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span>Regional enterprises requiring <strong>high-touch compliance</strong> and <strong>disaster recovery</strong> support. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gray-400">•</span>
                  <span>Specific customer names are limited due to private company status but can be referenced using public case studies if needed for talk tracks. <a href="#" className="text-blue-600 hover:text-blue-700">aviato.com</a></span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
