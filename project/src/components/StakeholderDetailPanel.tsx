import { X, Linkedin, Mail, MapPin, Activity, ChevronRight, CheckCircle, XCircle, AlertTriangle, Target, MessageCircle, User, TrendingUp, Zap, Star } from 'lucide-react';
import { useState } from 'react';
import { Stakeholder } from '../data/stakeholdersData';

interface StakeholderDetailPanelProps {
  stakeholder: Stakeholder;
  onClose: () => void;
}

type TabType = 'overview' | 'buying-logic' | 'engagement-playbook';

const getTagStyle = (tag: string) => {
  if (tag.includes('High influence') || tag.includes('Low influence')) {
    const isHigh = tag.includes('High');
    return {
      bg: isHigh ? 'bg-green-50' : 'bg-red-50',
      text: isHigh ? 'text-green-700' : 'text-red-700',
      border: isHigh ? 'border-green-200' : 'border-red-200',
      icon: TrendingUp,
      label: isHigh ? 'High' : 'Low',
      fullText: tag
    };
  }
  if (tag.includes('activity')) {
    const isHigh = tag.includes('High');
    return {
      bg: isHigh ? 'bg-green-50' : 'bg-red-50',
      text: isHigh ? 'text-green-700' : 'text-red-700',
      border: isHigh ? 'border-green-200' : 'border-red-200',
      icon: Zap,
      label: isHigh ? 'High' : 'Low',
      fullText: tag
    };
  }
  return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: User, label: tag, fullText: tag };
};

const getPreferenceStyle = (preference: string) => {
  if (preference.toLowerCase().includes('salesforce') || preference.toLowerCase().includes('competitor')) {
    return { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', icon: Star };
  }
  if (preference.toLowerCase().includes('mindtickle') || preference.toLowerCase().includes('our')) {
    return { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', icon: Star };
  }
  return { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200', icon: Star };
};

export default function StakeholderDetailPanel({ stakeholder, onClose }: StakeholderDetailPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const getRoleTags = () => {
    if (stakeholder.tags && stakeholder.tags.length > 0) {
      return stakeholder.tags.filter(tag => !tag.toLowerCase().includes('influence') && !tag.toLowerCase().includes('activity') && !tag.toLowerCase().includes('preference'));
    }
    const roles = stakeholder.role.split(',').map(r => r.trim());
    const buyerRoles = ['Economic buyer', 'Decision maker', 'Champion'];
    const matchedBuyerRoles = roles.filter(role => buyerRoles.includes(role));
    const otherRoles = roles.filter(role => !buyerRoles.includes(role));

    const tags = [];
    if (matchedBuyerRoles.length > 0) {
      tags.push(matchedBuyerRoles.join(', '));
    }
    tags.push(...otherRoles);

    return tags;
  };

  const getInfluenceTag = () => {
    if (!stakeholder.tags) return null;
    return stakeholder.tags.find(tag => tag.includes('influence'));
  };

  const getActivityTag = () => {
    if (!stakeholder.tags) return null;
    return stakeholder.tags.find(tag => tag.includes('activity'));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-3xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-lg font-semibold text-gray-900">Stakeholder Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className={`w-16 h-16 ${stakeholder.color} rounded-full flex items-center justify-center text-white text-xl font-medium flex-shrink-0`}>
                {stakeholder.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-2xl font-semibold text-gray-900">{stakeholder.name}</h2>
                  {stakeholder.linkedIn && (
                    <Linkedin className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{stakeholder.title}</span>
                </div>
                {stakeholder.location && (
                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                    <MapPin className="w-4 h-4" />
                    <span>{stakeholder.location}</span>
                  </div>
                )}
                {stakeholder.email && (
                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                    <Mail className="w-4 h-4" />
                    <span>{stakeholder.email}</span>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {(() => {
                    const roleTags = getRoleTags();
                    if (roleTags.length === 0) return null;

                    const style = { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: User };
                    const Icon = style.icon;
                    const combinedRoles = roleTags.join(', ');

                    return (
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs ${style.bg} ${style.text} border ${style.border} rounded-md cursor-default`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {combinedRoles}
                      </span>
                    );
                  })()}
                  {getInfluenceTag() && (() => {
                    const tag = getInfluenceTag()!;
                    const style = getTagStyle(tag);
                    const Icon = style.icon;
                    return (
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs ${style.bg} ${style.text} border ${style.border} rounded-md cursor-default`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {style.fullText}
                      </span>
                    );
                  })()}
                  {getActivityTag() && (() => {
                    const tag = getActivityTag()!;
                    const style = getTagStyle(tag);
                    const Icon = style.icon;
                    return (
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs ${style.bg} ${style.text} border ${style.border} rounded-md cursor-default`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {style.fullText}
                      </span>
                    );
                  })()}
                  {stakeholder.preference && (() => {
                    const style = getPreferenceStyle(stakeholder.preference);
                    const Icon = style.icon;
                    return (
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs ${style.bg} ${style.text} border ${style.border} rounded-md`}>
                        <Icon className="w-3.5 h-3.5" />
                        Preference: {stakeholder.preference}
                      </span>
                    );
                  })()}
                </div>
              </div>
            </div>

            {stakeholder.activity && (
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700">Activity</span>
                    <span className="text-sm text-red-600 font-medium">↓ {stakeholder.activity.percentage}% this week</span>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start gap-2 mb-2">
                    <Activity className="w-4 h-4 text-gray-600 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900 mb-1">Last meaningful activity</div>
                      <div className="text-sm text-gray-600">
                        {stakeholder.activity.lastActivity.date} via <span className="text-blue-600">{stakeholder.activity.lastActivity.action}</span>
                      </div>
                      <div className="text-sm text-gray-700 mt-2">
                        {stakeholder.activity.lastActivity.description}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-lg">
            <div className="border-b border-gray-200">
              <nav className="flex gap-8 px-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'overview'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('buying-logic')}
                  className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'buying-logic'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Buying logic
                </button>
                <button
                  onClick={() => setActiveTab('engagement-playbook')}
                  className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'engagement-playbook'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Engagement playbook
                </button>
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  {stakeholder.professionalSummary && (
                    <div className="bg-white border border-gray-200 rounded-lg p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <h3 className="text-sm font-semibold text-gray-900">Professional summary</h3>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {stakeholder.professionalSummary} <a href="#" className="text-blue-600 hover:text-blue-700">linkedin.com</a>
                      </p>
                    </div>
                  )}

                  {stakeholder.influenceAndDecision && (
                    <div className="bg-white border border-gray-200 rounded-lg p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <h3 className="text-sm font-semibold text-gray-900">Influence & decision dynamics</h3>
                      </div>
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Why {stakeholder.name.split(' ')[0]} matters in this deal</h4>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {stakeholder.influenceAndDecision.whyTheyMatter}
                        </p>
                      </div>
                      <ul className="space-y-2 text-sm text-gray-700">
                        {stakeholder.influenceAndDecision.keyPoints.map((point, index) => (
                          <li key={index} className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {stakeholder.decisionChain && (
                    <div className="bg-white border border-gray-200 rounded-lg p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <h3 className="text-sm font-semibold text-gray-900">Decision chain</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        {stakeholder.decisionChain.map((person, index) => (
                          <div key={index} className="flex items-center">
                            <span className="text-sm text-blue-600 font-medium">
                              {person.name} ({person.title})
                            </span>
                            {index < stakeholder.decisionChain!.length - 1 && (
                              <ChevronRight className="w-4 h-4 text-gray-400 mx-2" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {stakeholder.buyerPreference && (
                    <div className="bg-white border border-gray-200 rounded-lg p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                        <h3 className="text-sm font-semibold text-gray-900">Buyer preference</h3>
                      </div>
                      <div className="mb-4">
                        <div className="text-sm text-gray-600 mb-2">Current stance: <span className="font-medium text-gray-900">{stakeholder.buyerPreference.currentStance}</span></div>
                      </div>
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Key drivers influencing this preference</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          {stakeholder.buyerPreference.keyDrivers.map((driver, index) => (
                            <li key={index} className="flex gap-2">
                              <span className="text-gray-400">•</span>
                              <span>{driver}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {stakeholder.buyerPreference.whyNotCompetitor && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Why not {stakeholder.buyerPreference.whyNotCompetitor.competitor}</h4>
                          <ul className="space-y-2 text-sm text-gray-700">
                            {stakeholder.buyerPreference.whyNotCompetitor.reasons.map((reason, index) => (
                              <li key={index} className="flex gap-2">
                                <span className="text-gray-400">•</span>
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {stakeholder.rolesResponsibilities && (
                    <div className="bg-white border border-gray-200 rounded-lg p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                        </svg>
                        <h3 className="text-sm font-semibold text-gray-900">Roles & responsibilities</h3>
                      </div>
                      <ul className="space-y-2 text-sm text-gray-700">
                        {stakeholder.rolesResponsibilities.map((item, index) => (
                          <li key={index} className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {stakeholder.painPoints && (
                      <div className="bg-white border border-gray-200 rounded-lg p-5">
                        <div className="flex items-center gap-2 mb-4">
                          <AlertTriangle className="w-5 h-5 text-orange-600" />
                          <h3 className="text-sm font-semibold text-gray-900">Pain points</h3>
                        </div>
                        <ul className="space-y-3 text-sm text-gray-700">
                          {stakeholder.painPoints.map((item, index) => (
                            <li key={index} className="flex gap-2">
                              <span className="text-gray-400">•</span>
                              <span>
                                {item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {stakeholder.desiredOutcomes && (
                      <div className="bg-white border border-gray-200 rounded-lg p-5">
                        <div className="flex items-center gap-2 mb-4">
                          <Target className="w-5 h-5 text-blue-600" />
                          <h3 className="text-sm font-semibold text-gray-900">Desired outcomes</h3>
                        </div>
                        <ul className="space-y-3 text-sm text-gray-700">
                          {stakeholder.desiredOutcomes.map((item, index) => (
                            <li key={index} className="flex gap-2">
                              <span className="text-gray-400">•</span>
                              <span>
                                {item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {stakeholder.conversationStarters && (
                    <div className="bg-white border border-gray-200 rounded-lg p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <MessageCircle className="w-5 h-5 text-blue-600" />
                        <h3 className="text-sm font-semibold text-gray-900">Conversation starters</h3>
                      </div>
                      <ul className="space-y-3 text-sm text-gray-700">
                        {stakeholder.conversationStarters.map((item, index) => (
                          <li key={index} className="pl-4 border-l-2 border-gray-200">
                            {item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {stakeholder.dos && (
                    <div className="bg-white border border-gray-200 rounded-lg p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <h3 className="text-sm font-semibold text-gray-900">Dos and don&apos;ts</h3>
                      </div>
                      <ul className="space-y-3 text-sm text-gray-700">
                        {stakeholder.dos.map((item, index) => (
                          <li key={index} className="flex gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                            <span>
                              {item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a>
                            </span>
                          </li>
                        ))}
                        {stakeholder.donts?.map((item, index) => (
                          <li key={`dont-${index}`} className="flex gap-2">
                            <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                            <span>
                              {item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {stakeholder.lastEngagement && (
                    <div className="bg-white border border-gray-200 rounded-lg p-5">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Activity className="w-5 h-5 text-blue-600" />
                          <h3 className="text-sm font-semibold text-gray-900">Last engagement details</h3>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        On {stakeholder.lastEngagement.date}, {stakeholder.lastEngagement.description} <a href="#" className="text-blue-600 hover:text-blue-700">{stakeholder.lastEngagement.source}</a>
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'buying-logic' && (
                <div className="space-y-6">
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <AlertTriangle className="w-5 h-5 text-blue-600" />
                      <h3 className="text-base font-semibold text-gray-900">Pain points</h3>
                    </div>
                    {stakeholder.painPoints ? (
                      <ul className="space-y-3 text-sm text-gray-700">
                        {stakeholder.painPoints.map((item, index) => (
                          <li key={index} className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>{item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a></span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-600">No pain points available.</p>
                    )}
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Target className="w-5 h-5 text-blue-600" />
                      <h3 className="text-base font-semibold text-gray-900">Desired outcomes</h3>
                    </div>
                    {stakeholder.desiredOutcomes ? (
                      <ul className="space-y-3 text-sm text-gray-700">
                        {stakeholder.desiredOutcomes.map((item, index) => (
                          <li key={index} className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>{item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a></span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-600">No desired outcomes available.</p>
                    )}
                  </div>

                  {stakeholder.buyerPreference && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Star className="w-5 h-5 text-blue-600" />
                        <h3 className="text-base font-semibold text-gray-900">Buying preference</h3>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Inclined toward</h4>
                        <p className="text-sm text-gray-700">{stakeholder.buyerPreference.currentStance}</p>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Top drivers</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          {stakeholder.buyerPreference.keyDrivers.map((driver, index) => (
                            <li key={index} className="flex gap-2">
                              <span className="text-gray-400">•</span>
                              <span>{driver}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'engagement-playbook' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <MessageCircle className="w-5 h-5 text-blue-600" />
                      <h3 className="text-base font-semibold text-gray-900">Conversation starters</h3>
                    </div>
                    {stakeholder.conversationStarters ? (
                      <div className="space-y-4">
                        {stakeholder.conversationStarters.map((item, index) => (
                          <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <p className="text-sm text-gray-700 leading-relaxed">
                              {item.text} <span className="text-blue-600">{item.source}</span>
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-600">No conversation starters available.</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                      <h3 className="text-base font-semibold text-gray-900">Dos and don'ts</h3>
                    </div>
                    <div className="space-y-3">
                      {stakeholder.dos?.map((item, index) => (
                        <div key={index} className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {item.text} <span className="text-blue-600">{item.source}</span>
                          </p>
                        </div>
                      ))}
                      {stakeholder.donts?.map((item, index) => (
                        <div key={`dont-${index}`} className="flex gap-3 mt-6">
                          <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {item.text} <span className="text-blue-600">{item.source}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
