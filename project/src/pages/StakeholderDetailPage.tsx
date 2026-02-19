import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { RefreshCw, ExternalLink, Clock, ChevronRight, Linkedin, Mail, MapPin, AlertTriangle, Target, MessageCircle, CheckCircle, XCircle, Activity, DollarSign, User, Award, TrendingUp, Zap, Star, Phone, Eye, Video, FileText, Download, Filter, Users, X, Settings } from 'lucide-react';
import { stakeholdersData } from '../data/stakeholdersData';
import DealHeader from '../components/DealHeader';
import NavigationTabs from '../components/NavigationTabs';
import ActivityEngagementGraph from '../components/ActivityEngagementGraph';

type TabType = 'overview' | 'buying-logic' | 'engagement-playbook' | 'activity-timeline';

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

type TimelineFilterType = 'All' | 'Email' | 'Call' | 'Room' | 'Asset';

export default function StakeholderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [timelineFilter, setTimelineFilter] = useState<TimelineFilterType>('All');
  const [selectedStakeholderId, setSelectedStakeholderId] = useState<string | null>(id || null);

  const allStakeholders = stakeholdersData;
  const selectedStakeholder = selectedStakeholderId ? stakeholdersData.find(s => s.id === selectedStakeholderId) : null;

  const categorizeStakeholders = () => {
    const keyDecisionMakers = stakeholdersData.filter(s =>
      s.tags?.some(t => t.includes('Final approver') || (t.includes('Economic buyer') && t.includes('High influence')) || t.includes('Champion'))
    );

    const technicalEvaluators = stakeholdersData.filter(s =>
      !keyDecisionMakers.includes(s) &&
      s.tags?.some(t => t.includes('Technical buyer') || t.includes('Security evaluator'))
    );

    const influencers = stakeholdersData.filter(s =>
      !keyDecisionMakers.includes(s) &&
      !technicalEvaluators.includes(s) &&
      (s.tags?.some(t => t.includes('Influencer') || (t.includes('Medium influence') && t.includes('High activity'))) ||
       s.tags?.some(t => t.includes('Decision maker') && t.includes('High influence')))
    );

    const potentialBlockers = stakeholdersData.filter(s =>
      !keyDecisionMakers.includes(s) &&
      !technicalEvaluators.includes(s) &&
      !influencers.includes(s) &&
      (s.tags?.some(t => t.includes('Blocker') || t.includes('Procurement')) ||
       (s.tags?.some(t => t.includes('Budget approver')) && s.preference?.toLowerCase().includes('salesforce')))
    );

    const endUsers = stakeholdersData.filter(s =>
      !keyDecisionMakers.includes(s) &&
      !technicalEvaluators.includes(s) &&
      !influencers.includes(s) &&
      !potentialBlockers.includes(s) &&
      s.tags?.some(t => t.includes('End user') || (t.includes('User buyer') && t.includes('Low influence')))
    );

    const others = stakeholdersData.filter(s =>
      !keyDecisionMakers.includes(s) &&
      !technicalEvaluators.includes(s) &&
      !influencers.includes(s) &&
      !potentialBlockers.includes(s) &&
      !endUsers.includes(s)
    );

    return [
      { title: 'Key Decision Makers', stakeholders: keyDecisionMakers, icon: Star },
      { title: 'Influencers & Advocates', stakeholders: influencers, icon: TrendingUp },
      { title: 'Technical Evaluators', stakeholders: technicalEvaluators, icon: Settings },
      { title: 'Potential Blockers', stakeholders: potentialBlockers, icon: AlertTriangle },
      { title: 'End Users', stakeholders: endUsers, icon: User },
      { title: 'Others', stakeholders: others, icon: User },
    ].filter(category => category.stakeholders.length > 0);
  };

  const getRoleTags = () => {
    if (!selectedStakeholder) return [];
    if (selectedStakeholder.tags && selectedStakeholder.tags.length > 0) {
      return selectedStakeholder.tags.filter(tag => !tag.toLowerCase().includes('influence') && !tag.toLowerCase().includes('activity') && !tag.toLowerCase().includes('preference'));
    }
    const roles = selectedStakeholder.role.split(',').map(r => r.trim());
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
    if (!selectedStakeholder || !selectedStakeholder.tags) return null;
    return selectedStakeholder.tags.find(tag => tag.includes('influence'));
  };

  const getActivityTag = () => {
    if (!selectedStakeholder || !selectedStakeholder.tags) return null;
    return selectedStakeholder.tags.find(tag => tag.includes('activity'));
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <DealHeader />

      <div className="flex-shrink-0 mt-[73px]">
        <NavigationTabs />
      </div>

      <div className="flex-1 overflow-y-auto relative">
        <div className="max-w-[1400px] mx-auto px-6 py-6">
          <h1 className="text-2xl font-semibold text-gray-900 mb-6">Stakeholders</h1>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-2">Stakeholder Landscape Overview</h4>
                <div className="text-sm text-gray-700 space-y-1.5 leading-relaxed">
                  <p>
                    <span className="font-semibold text-blue-900">Primary Champion:</span> <span className="font-semibold">Sarah Chen</span> (VP of Sales Operations) - Economic buyer with direct budget authority ($2M+ annual spend) and strong internal credibility
                  </p>
                  <p>
                    <span className="font-semibold text-blue-900">Key Decision Makers:</span> 12 total stakeholders across 5 categories - 4 key decision makers (David Martinez as final approver), 2 technical evaluators, 3 influencers
                  </p>
                  <p>
                    <span className="font-semibold text-blue-900">Critical Concern:</span> Migration complexity from Salesforce - Sarah is leaning toward competitor due to perceived lower risk and aggressive 40% discount offer
                  </p>
                </div>
              </div>
            </div>
          </div>

          {categorizeStakeholders().map((category, idx) => (
            <div key={category.title} className={idx > 0 ? 'mt-8' : ''}>
              <div className="flex items-center gap-2 mb-4">
                <category.icon className="w-5 h-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900">{category.title} ({category.stakeholders.length})</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.stakeholders.map((stakeholder) => {
                const getRoleTags = () => {
                  if (stakeholder.tags && stakeholder.tags.length > 0) {
                    return stakeholder.tags.filter(tag => !tag.toLowerCase().includes('influence') && !tag.toLowerCase().includes('activity') && !tag.toLowerCase().includes('preference'));
                  }
                  return stakeholder.role.split(',').map(r => r.trim());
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
                  <button
                    key={stakeholder.id}
                    onClick={() => setSelectedStakeholderId(stakeholder.id)}
                    className="bg-white border border-gray-200 rounded-lg p-5 hover:border-blue-300 hover:shadow-md transition-all text-left"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-14 h-14 ${stakeholder.color} rounded-full flex items-center justify-center text-white text-lg font-medium flex-shrink-0`}>
                        {stakeholder.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-gray-900 mb-1">{stakeholder.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{stakeholder.title}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {(() => {
                        const roleTags = getRoleTags();
                        if (roleTags.length === 0) return null;

                        const firstRole = roleTags[0];
                        const remainingCount = roleTags.length - 1;
                        const allRoles = roleTags.join(', ');
                        const style = getTagStyle(firstRole);
                        const Icon = style.icon;

                        return (
                          <span
                            title={allRoles}
                            className={`inline-flex items-center gap-1 px-2 py-1 text-xs ${style.bg} ${style.text} border ${style.border} rounded`}
                          >
                            <Icon className="w-3 h-3" />
                            {firstRole}
                            {remainingCount > 0 && <span className="ml-0.5">+{remainingCount}</span>}
                          </span>
                        );
                      })()}
                      {getInfluenceTag() && (() => {
                        const tag = getInfluenceTag()!;
                        const style = getTagStyle(tag);
                        const Icon = style.icon;
                        return (
                          <span
                            title={style.fullText}
                            className={`inline-flex items-center gap-1 px-2 py-1 text-xs ${style.bg} ${style.text} border ${style.border} rounded`}
                          >
                            <Icon className="w-3 h-3" />
                            {style.label}
                          </span>
                        );
                      })()}
                      {getActivityTag() && (() => {
                        const tag = getActivityTag()!;
                        const style = getTagStyle(tag);
                        const Icon = style.icon;
                        return (
                          <span
                            title={style.fullText}
                            className={`inline-flex items-center gap-1 px-2 py-1 text-xs ${style.bg} ${style.text} border ${style.border} rounded`}
                          >
                            <Icon className="w-3 h-3" />
                            {style.label}
                          </span>
                        );
                      })()}
                      {stakeholder.preference && (() => {
                        const style = getPreferenceStyle(stakeholder.preference);
                        const Icon = style.icon;
                        return (
                          <span
                            title={`Preference: ${stakeholder.preference}`}
                            className={`inline-flex items-center gap-1 px-2 py-1 text-xs ${style.bg} ${style.text} border ${style.border} rounded`}
                          >
                            <Icon className="w-3 h-3" />
                            {stakeholder.preference}
                          </span>
                        );
                      })()}
                    </div>

                    {stakeholder.dealOneLiner && (
                      <p className="text-sm text-gray-700 leading-relaxed border-l-2 border-blue-200 pl-3">
                        {stakeholder.dealOneLiner}
                      </p>
                    )}
                  </button>
                );
                })}
              </div>
            </div>
          ))}
        </div>

        {selectedStakeholder && (
          <>
            <div
              className="fixed inset-0 bg-black bg-opacity-30 z-40"
              onClick={() => setSelectedStakeholderId(null)}
            />
            <div className="fixed top-0 right-0 h-full w-full lg:w-2/3 bg-white shadow-2xl z-50 overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-semibold text-gray-900">Stakeholder Details</h2>
                <button
                  onClick={() => setSelectedStakeholderId(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="p-6 space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-16 h-16 ${selectedStakeholder.color} rounded-full flex items-center justify-center text-white text-xl font-medium flex-shrink-0`}>
                  {selectedStakeholder.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h2 className="text-2xl font-semibold text-gray-900">{selectedStakeholder.name}</h2>
                    {selectedStakeholder.linkedIn && (
                      <Linkedin className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>{selectedStakeholder.title}</span>
                  </div>
                  {selectedStakeholder.location && (
                    <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                      <MapPin className="w-4 h-4" />
                      <span>{selectedStakeholder.location}</span>
                    </div>
                  )}
                  {selectedStakeholder.email && (
                    <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                      <Mail className="w-4 h-4" />
                      <span>{selectedStakeholder.email}</span>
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
                    {selectedStakeholder.preference && (() => {
                      const style = getPreferenceStyle(selectedStakeholder.preference);
                      const Icon = style.icon;
                      return (
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs ${style.bg} ${style.text} border ${style.border} rounded-md`}>
                          <Icon className="w-3.5 h-3.5" />
                          Preference: {selectedStakeholder.preference}
                        </span>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {selectedStakeholder.activity && (
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-700">Activity</span>
                      <span className="text-sm text-red-600 font-medium">↓ {selectedStakeholder.activity.percentage}% this week</span>
                    </div>
                    <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                      View activity timeline
                    </button>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start gap-2 mb-2">
                      <Activity className="w-4 h-4 text-gray-600 mt-0.5" />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900 mb-1">Last meaningful activity</div>
                        <div className="text-sm text-gray-600">
                          {selectedStakeholder.activity.lastActivity.date} via <span className="text-blue-600">{selectedStakeholder.activity.lastActivity.action}</span>
                        </div>
                        <div className="text-sm text-gray-700 mt-2">
                          {selectedStakeholder.activity.lastActivity.description}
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
                  <button
                    onClick={() => setActiveTab('activity-timeline')}
                    className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === 'activity-timeline'
                        ? 'border-blue-600 text-blue-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Activity timeline
                  </button>
                </nav>
              </div>

              <div className="p-6">
                {activeTab === 'overview' && (
                  <div className="space-y-4">
                    {selectedStakeholder.professionalSummary && (
                      <div className="bg-white border border-gray-200 rounded-lg p-5">
                        <div className="flex items-center gap-2 mb-4">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <h3 className="text-sm font-semibold text-gray-900">Professional summary</h3>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {selectedStakeholder.professionalSummary} <a href="#" className="text-blue-600 hover:text-blue-700">linkedin.com</a>
                        </p>
                      </div>
                    )}

                    {selectedStakeholder.influenceAndDecision && (
                      <div className="bg-white border border-gray-200 rounded-lg p-5">
                        <div className="flex items-center gap-2 mb-4">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <h3 className="text-sm font-semibold text-gray-900">Influence & decision dynamics</h3>
                        </div>
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Why {selectedStakeholder.name.split(' ')[0]} matters in this deal</h4>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {selectedStakeholder.influenceAndDecision.whyTheyMatter}
                          </p>
                        </div>
                        <ul className="space-y-2 text-sm text-gray-700">
                          {selectedStakeholder.influenceAndDecision.keyPoints.map((point, index) => (
                            <li key={index} className="flex gap-2">
                              <span className="text-gray-400">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedStakeholder.decisionChain && (
                      <div className="bg-white border border-gray-200 rounded-lg p-5">
                        <div className="flex items-center gap-2 mb-4">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                          <h3 className="text-sm font-semibold text-gray-900">Decision chain</h3>
                        </div>
                        <div className="flex items-center gap-2">
                          {selectedStakeholder.decisionChain.map((person, index) => (
                            <div key={index} className="flex items-center">
                              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                                {person.name} ({person.title})
                              </button>
                              {index < selectedStakeholder.decisionChain!.length - 1 && (
                                <ChevronRight className="w-4 h-4 text-gray-400 mx-2" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedStakeholder.buyerPreference && (
                      <div className="bg-white border border-gray-200 rounded-lg p-5">
                        <div className="flex items-center gap-2 mb-4">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                          </svg>
                          <h3 className="text-sm font-semibold text-gray-900">Buyer preference</h3>
                        </div>
                        <div className="mb-4">
                          <div className="text-sm text-gray-600 mb-2">Current stance: <span className="font-medium text-gray-900">{selectedStakeholder.buyerPreference.currentStance}</span></div>
                        </div>
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Key drivers influencing this preference</h4>
                          <ul className="space-y-2 text-sm text-gray-700">
                            {selectedStakeholder.buyerPreference.keyDrivers.map((driver, index) => (
                              <li key={index} className="flex gap-2">
                                <span className="text-gray-400">•</span>
                                <span>{driver}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        {selectedStakeholder.buyerPreference.whyNotCompetitor && (
                          <div>
                            <h4 className="text-sm font-medium text-gray-900 mb-2">Why not {selectedStakeholder.buyerPreference.whyNotCompetitor.competitor}</h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              {selectedStakeholder.buyerPreference.whyNotCompetitor.reasons.map((reason, index) => (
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

                    {selectedStakeholder.rolesResponsibilities && (
                      <div className="bg-white border border-gray-200 rounded-lg p-5">
                        <div className="flex items-center gap-2 mb-4">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                          </svg>
                          <h3 className="text-sm font-semibold text-gray-900">Roles & responsibilities</h3>
                        </div>
                        <ul className="space-y-2 text-sm text-gray-700">
                          {selectedStakeholder.rolesResponsibilities.map((item, index) => (
                            <li key={index} className="flex gap-2">
                              <span className="text-gray-400">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedStakeholder.painPoints && (
                        <div className="bg-white border border-gray-200 rounded-lg p-5">
                          <div className="flex items-center gap-2 mb-4">
                            <AlertTriangle className="w-5 h-5 text-orange-600" />
                            <h3 className="text-sm font-semibold text-gray-900">Pain points</h3>
                          </div>
                          <ul className="space-y-3 text-sm text-gray-700">
                            {selectedStakeholder.painPoints.map((item, index) => (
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

                      {selectedStakeholder.desiredOutcomes && (
                        <div className="bg-white border border-gray-200 rounded-lg p-5">
                          <div className="flex items-center gap-2 mb-4">
                            <Target className="w-5 h-5 text-blue-600" />
                            <h3 className="text-sm font-semibold text-gray-900">Desired outcomes</h3>
                          </div>
                          <ul className="space-y-3 text-sm text-gray-700">
                            {selectedStakeholder.desiredOutcomes.map((item, index) => (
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

                    {selectedStakeholder.conversationStarters && (
                      <div className="bg-white border border-gray-200 rounded-lg p-5">
                        <div className="flex items-center gap-2 mb-4">
                          <MessageCircle className="w-5 h-5 text-blue-600" />
                          <h3 className="text-sm font-semibold text-gray-900">Conversation starters</h3>
                        </div>
                        <ul className="space-y-3 text-sm text-gray-700">
                          {selectedStakeholder.conversationStarters.map((item, index) => (
                            <li key={index} className="pl-4 border-l-2 border-gray-200">
                              {item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedStakeholder.dos && (
                      <div className="bg-white border border-gray-200 rounded-lg p-5">
                        <div className="flex items-center gap-2 mb-4">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <h3 className="text-sm font-semibold text-gray-900">Dos and don&apos;ts</h3>
                        </div>
                        <ul className="space-y-3 text-sm text-gray-700">
                          {selectedStakeholder.dos.map((item, index) => (
                            <li key={index} className="flex gap-2">
                              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                              <span>
                                {item.text} <a href="#" className="text-blue-600 hover:text-blue-700">{item.source}</a>
                              </span>
                            </li>
                          ))}
                          {selectedStakeholder.donts?.map((item, index) => (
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

                    {selectedStakeholder.lastEngagement && (
                      <div className="bg-white border border-gray-200 rounded-lg p-5">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <Activity className="w-5 h-5 text-blue-600" />
                            <h3 className="text-sm font-semibold text-gray-900">Last engagement details</h3>
                          </div>
                          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                            Engagement history
                          </button>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          On {selectedStakeholder.lastEngagement.date}, {selectedStakeholder.lastEngagement.description} <a href="#" className="text-blue-600 hover:text-blue-700">{selectedStakeholder.lastEngagement.source}</a>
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
                      <ul className="space-y-3 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Current Salesforce setup requires excessive manual data entry and reconciliation across multiple systems. <a href="#" className="text-blue-600 hover:text-blue-700">linkedin.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Sales team spending 10+ hours per week on administrative tasks instead of selling.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Limited visibility into pipeline health and forecast accuracy causing missed quarterly targets.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Integration gaps between CRM and other sales tools leading to data inconsistencies.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>High cost of Salesforce licenses and customizations straining department budget.</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Target className="w-5 h-5 text-blue-600" />
                        <h3 className="text-base font-semibold text-gray-900">Desired outcomes</h3>
                      </div>
                      <ul className="space-y-3 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Reduce administrative burden on sales team by 50% through automation. <a href="#" className="text-blue-600 hover:text-blue-700">linkedin.com</a></span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Achieve 95%+ forecast accuracy with real-time pipeline visibility.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Seamless integration across all sales tools with single source of truth for customer data.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Lower total cost of ownership by 30% while improving functionality.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400">•</span>
                          <span>Complete migration with zero data loss and minimal disruption to sales operations.</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Target className="w-5 h-5 text-blue-600" />
                        <h3 className="text-base font-semibold text-gray-900">Goals & personal wins</h3>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">What success looks like</h4>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          Successfully migrate entire sales organization to new platform by Q2, demonstrating measurable improvements in efficiency and cost savings. Gain recognition as a strategic leader who drives digital transformation. <a href="#" className="text-blue-600 hover:text-blue-700">linkedin.com</a>
                        </p>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Key performance indicators</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>Sales team productivity increase of 50% (measured by time spent selling vs. admin).</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>Forecast accuracy improvement to 95%+ within first quarter.</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>30% reduction in total cost of ownership year-over-year</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>Zero critical incidents during migration.</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>95%+ user adoption rate within 60 days of launch.</span>
                          </li>
                        </ul>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Personal risk</h4>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          Career reputation is on the line - previous platform migration success has raised expectations. A failed migration could jeopardize future promotion to SVP role. Board is watching this decision closely.
                        </p>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Timeline pressure</h4>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          Must complete migration by end of Q2 2024 to align with fiscal year planning and new sales territory rollout. Any delays will impact sales team's ability to execute on aggressive growth targets.
                        </p>
                      </div>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Star className="w-5 h-5 text-blue-600" />
                        <h3 className="text-base font-semibold text-gray-900">Buying preference</h3>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Inclined toward</h4>
                        <p className="text-sm text-gray-700">Competitor Salesforce</p>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Top drivers</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>Perceived lower migration risk with Salesforce - already familiar with ecosystem and data structure.</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>Strong existing relationship with Salesforce account team who have been very responsive.</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>Concern about our platform's ability to handle complex custom workflows they've built over 5+ years.</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>Salesforce offering aggressive renewal discount (40% off) to retain them as customer.</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-gray-400">•</span>
                            <span>Our solution requires more upfront configuration work despite long-term benefits.</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'engagement-playbook' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <MessageCircle className="w-5 h-5 text-blue-600" />
                        <h3 className="text-base font-semibold text-gray-900">Conversation starters</h3>
                      </div>
                      <div className="space-y-4">
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Ask about the specific custom workflows she's most concerned about migrating - offer to do a technical deep-dive with her team. <span className="text-blue-600">mindtickle.com</span> <span className="text-gray-500">+3 more</span>
                          </p>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Reference her successful platform migration at Acme Corp and ask what factors made that project successful. <span className="text-blue-600">mindtickle.com</span> <span className="text-gray-500">+3 more</span>
                          </p>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Discuss the long-term TCO analysis comparing our solution vs. Salesforce renewal, including hidden costs of customizations. <span className="text-blue-600">mindtickle.com</span>
                          </p>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Inquire about her Q2 timeline and offer a detailed migration roadmap with risk mitigation strategies. <span className="text-blue-600">mindtickle.com</span> <span className="text-gray-500">+3 more</span>
                          </p>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Ask if she'd be open to connecting with other VP Sales Ops who successfully migrated from Salesforce to our platform. <span className="text-gray-600">Clearbit</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <h3 className="text-base font-semibold text-gray-900">Dos and don'ts</h3>
                      </div>
                      <div className="space-y-3">
                        <div className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Lead with data and concrete ROI examples - she's analytically driven. <span className="text-blue-600">mindtickle.com</span> <span className="text-gray-500">+3 more</span>
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Acknowledge the Salesforce discount and address it head-on with long-term value analysis.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Provide detailed migration plan with clear milestones and success metrics.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Involve your technical team early to build confidence in handling complex workflows.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Reference her thought leadership and industry expertise authentically.
                          </p>
                        </div>

                        <div className="flex gap-3 mt-6">
                          <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Don't dismiss her migration concerns as trivial - they're legitimate and career-impacting.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Avoid aggressive sales tactics - she values consultative partnerships.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Don't badmouth Salesforce - she has a long relationship with them.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Never promise features or timelines you can't deliver - credibility is everything.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Don't rush the decision - respect her need for thorough evaluation.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'activity-timeline' && (
                  <div className="space-y-6">
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <ActivityEngagementGraph />
                    </div>

                    <div>
                      <h3 className="text-base font-semibold text-gray-900 mb-4">Timeline</h3>

                      <div className="flex gap-2 mb-6">
                        {(['All', 'Email', 'Call', 'Room', 'Asset'] as TimelineFilterType[]).map((filter) => (
                          <button
                            key={filter}
                            onClick={() => setTimelineFilter(filter)}
                            className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                              timelineFilter === filter
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                            }`}
                          >
                            {filter}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-4">
                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-gray-600 mt-0.5" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-900">Call completed</h4>
                                <span className="text-sm text-gray-500">Jul 7, 2:30 pm</span>
                              </div>
                              <a href="#" className="text-sm text-blue-600 hover:text-blue-700 mb-1 block">
                                Mindtickle &lt;&gt; Expedient - Sync with Ben Gallo
                              </a>
                              <p className="text-xs text-gray-600 mb-2">
                                Kathryn Macrina, Ben Gallo, John Smith <span className="text-blue-600">+ 3 more</span>
                              </p>
                              <div className="bg-gray-50 rounded p-3">
                                <p className="text-xs font-medium text-gray-700 mb-1">Summary</p>
                                <p className="text-xs text-gray-600">
                                  Internal sync with Ben on business case, SCORM concerns, proposal readiness.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <Mail className="w-5 h-5 text-gray-600 mt-0.5" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-900">Email</h4>
                                <span className="text-sm text-gray-500">Jul 7, 2:30 pm</span>
                              </div>
                              <p className="text-sm text-gray-700 mb-2">Subject: Mindtickle &lt;&gt; Expedient Discovery Call</p>
                              <div className="bg-gray-50 rounded p-3">
                                <p className="text-xs font-medium text-gray-700 mb-1">Summary</p>
                                <p className="text-xs text-gray-600">
                                  Email requesting the pitch deck and case studies as requested by the prospect.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <Mail className="w-5 h-5 text-gray-600 mt-0.5" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-900">Email</h4>
                                <span className="text-sm text-gray-500">Jul 7, 2:30 pm</span>
                              </div>
                              <p className="text-sm text-gray-700 mb-2">Subject: Mindtickle &lt;&gt; Expedient Discovery Call</p>
                              <div className="bg-gray-50 rounded p-3">
                                <p className="text-xs font-medium text-gray-700 mb-1">Summary</p>
                                <p className="text-xs text-gray-600">
                                  Discovery call email with the pitch deck and case studies as requested by the prospect.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <Eye className="w-5 h-5 text-gray-600 mt-0.5" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-900">Room visited</h4>
                                <span className="text-sm text-gray-500">Jul 7, 2:30 pm</span>
                              </div>
                              <p className="text-sm text-gray-700 mb-2">Ben Gallo viewed 6 items.</p>
                              <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  <span>3m 40s</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Download className="w-3.5 h-3.5" />
                                  <span>5</span>
                                </div>
                              </div>
                              <a href="#" className="text-xs text-blue-600 hover:text-blue-700">View room statistics →</a>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <Eye className="w-5 h-5 text-gray-600 mt-0.5" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-900">Assets viewed</h4>
                                <span className="text-sm text-gray-500">Jul 7, 2:30 pm</span>
                              </div>
                              <p className="text-sm text-gray-700 mb-2">Ben Gallo viewed 3 assets.</p>
                              <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  <span>3m 40s</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Download className="w-3.5 h-3.5" />
                                  <span>5</span>
                                </div>
                              </div>
                              <a href="#" className="text-xs text-blue-600 hover:text-blue-700">View interaction →</a>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-gray-600 mt-0.5" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-900">Call completed</h4>
                                <span className="text-sm text-gray-500">Jul 6, 10:30 am</span>
                              </div>
                              <a href="#" className="text-sm text-blue-600 hover:text-blue-700 mb-1 block">
                                Mindtickle &lt;&gt; Expedient - Sync with Ben Gallo
                              </a>
                              <p className="text-xs text-gray-600 mb-2">
                                Kathryn Macrina, Ben Gallo, John Smith <span className="text-blue-600">+ 3 more</span>
                              </p>
                              <div className="bg-gray-50 rounded p-3 space-y-1">
                                <p className="text-xs text-gray-600">
                                  Internal sync with Kathryn on business case, SCORM concerns, proposal readiness.
                                </p>
                                <p className="text-xs text-gray-600">
                                  Internal sync with Ben on business case, SCORM concerns, proposal readiness.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-gray-600 mt-0.5" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-900">Call completed</h4>
                                <span className="text-sm text-gray-500">Jul 2, 2:30 pm</span>
                              </div>
                              <a href="#" className="text-sm text-blue-600 hover:text-blue-700 mb-1 block">
                                Mindtickle &lt;&gt; Expedient - Sync with Ben and Kathryn on business case, SCORM concerns, proposal readiness.
                              </a>
                              <p className="text-xs text-gray-600 mb-2">
                                Kathryn Macrina, Ben Gallo, John Smith <span className="text-blue-600">+ 3 more</span>
                              </p>
                              <div className="bg-gray-50 rounded p-3 space-y-1">
                                <p className="text-xs text-gray-600">
                                  Internal sync with Ben and Kathryn on business case, SCORM concerns, proposal readiness.
                                </p>
                                <p className="text-xs text-gray-600">
                                  Internal sync with Ben on business case, SCORM concerns, proposal readiness.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-gray-600 mt-0.5" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-900">Call completed</h4>
                                <span className="text-sm text-gray-500">Jul 1, 1:30 pm</span>
                              </div>
                              <a href="#" className="text-sm text-blue-600 hover:text-blue-700 mb-1 block">
                                Mindtickle &lt;&gt; Expedient - Sync with Kathryn Macrina
                              </a>
                              <p className="text-xs text-gray-600 mb-2">
                                Kathryn Macrina, Ben Gallo, John Smith <span className="text-blue-600">+ 3 more</span>
                              </p>
                              <div className="bg-gray-50 rounded p-3 space-y-1">
                                <p className="text-xs text-gray-600">
                                  Internal sync with Kathryn on business case.
                                </p>
                                <p className="text-xs text-gray-600">
                                  Internal sync with Ben on business case, SCORM concerns, proposal readiness.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
