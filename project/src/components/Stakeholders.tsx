import { useNavigate } from 'react-router-dom';
import { stakeholdersData } from '../data/stakeholdersData';
import { User, TrendingUp, Zap, Users, Star, Settings, AlertTriangle } from 'lucide-react';

interface StakeholdersProps {
  showAsSection?: boolean;
}

export default function Stakeholders({ showAsSection = false }: StakeholdersProps) {
  const navigate = useNavigate();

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

  const getRoleTags = (stakeholder: typeof stakeholdersData[0]) => {
    if (stakeholder.tags && stakeholder.tags.length > 0) {
      return stakeholder.tags.filter(tag => !tag.toLowerCase().includes('influence') && !tag.toLowerCase().includes('activity') && !tag.toLowerCase().includes('preference'));
    }
    return stakeholder.role.split(',').map(r => r.trim());
  };

  const getInfluenceTag = (stakeholder: typeof stakeholdersData[0]) => {
    if (!stakeholder.tags) return null;
    return stakeholder.tags.find(tag => tag.includes('influence'));
  };

  const getActivityTag = (stakeholder: typeof stakeholdersData[0]) => {
    if (!stakeholder.tags) return null;
    return stakeholder.tags.find(tag => tag.includes('activity'));
  };

  const content = (
    <>
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <Users className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-2">Stakeholder Landscape Overview</h4>
            <div className="text-sm text-gray-700 space-y-1.5 leading-relaxed">
              <p>
                <span className="font-semibold text-blue-900">Primary Champion:</span> <span className="font-semibold">Sarah Chen</span> (VP of Sales Operations) - Economic buyer with direct budget authority ($2M+ annual spend) and strong internal credibility
              </p>
              <p>
                <span className="font-semibold text-blue-900">Key Decision Makers:</span> {categorizeStakeholders().reduce((acc, cat) => acc + cat.stakeholders.length, 0)} total stakeholders across {categorizeStakeholders().length} categories - {categorizeStakeholders()[0]?.stakeholders.length || 0} key decision makers, with David Martinez (CRO) as final approver
              </p>
              <p>
                <span className="font-semibold text-blue-900">Critical Concern:</span> Migration complexity from Salesforce - Sarah is leaning toward competitor due to perceived lower risk and aggressive 40% discount offer
              </p>
            </div>
          </div>
        </div>
      </div>

      {!showAsSection && (
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h3 className="text-base font-semibold text-gray-900">Stakeholders</h3>
          </div>
          <button
            onClick={() => navigate('/stakeholders')}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            View all
          </button>
        </div>
      )}

      {categorizeStakeholders().map((category, idx) => (
        <div key={category.title} className={idx > 0 ? 'mt-6' : ''}>
          <div className="flex items-center gap-2 mb-3">
            <category.icon className="w-4 h-4 text-gray-600" />
            <h4 className="text-sm font-semibold text-gray-900">{category.title}</h4>
            <span className="text-xs text-gray-500">({category.stakeholders.length})</span>
          </div>
          <div className="space-y-3" role="list">
            {category.stakeholders.map((stakeholder) => (
          <button
            key={stakeholder.id}
            onClick={() => navigate(`/stakeholders/${stakeholder.id}`)}
            className="w-full flex items-start gap-3 text-left hover:bg-gray-50 p-3 rounded-lg transition-colors border border-transparent hover:border-gray-200"
            aria-label={`View details for ${stakeholder.name}, ${stakeholder.title}, ${stakeholder.role}`}
            role="listitem"
          >
            <div
              className={`w-12 h-12 ${stakeholder.color} rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0 shadow-sm`}
              aria-hidden="true"
            >
              {stakeholder.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-gray-900 mb-0.5">{stakeholder.name}</h4>
              <p className="text-xs text-gray-600 mb-2">{stakeholder.title}</p>
              <div className="flex flex-wrap gap-1.5">
                {(() => {
                  const roleTags = getRoleTags(stakeholder);
                  if (roleTags.length === 0) return null;

                  const firstRole = roleTags[0];
                  const remainingCount = roleTags.length - 1;
                  const allRoles = roleTags.join(', ');
                  const style = getTagStyle(firstRole);
                  const Icon = style.icon;

                  return (
                    <span
                      title={allRoles}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs ${style.bg} ${style.text} border ${style.border} rounded cursor-default`}
                    >
                      <Icon className="w-3 h-3" />
                      {firstRole}
                      {remainingCount > 0 && <span className="ml-0.5">+{remainingCount} more</span>}
                    </span>
                  );
                })()}
                {getInfluenceTag(stakeholder) && (() => {
                  const tag = getInfluenceTag(stakeholder)!;
                  const style = getTagStyle(tag);
                  const Icon = style.icon;
                  return (
                    <span
                      title={style.fullText}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs ${style.bg} ${style.text} border ${style.border} rounded cursor-default`}
                    >
                      <Icon className="w-3 h-3" />
                      {style.label}
                    </span>
                  );
                })()}
                {getActivityTag(stakeholder) && (() => {
                  const tag = getActivityTag(stakeholder)!;
                  const style = getTagStyle(tag);
                  const Icon = style.icon;
                  return (
                    <span
                      title={style.fullText}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs ${style.bg} ${style.text} border ${style.border} rounded cursor-default`}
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
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs ${style.bg} ${style.text} border ${style.border} rounded cursor-default`}
                    >
                      <Icon className="w-3 h-3" />
                      {stakeholder.preference}
                    </span>
                  );
                })()}
              </div>
            </div>
          </button>
            ))}
          </div>
        </div>
      ))}
    </>
  );

  if (showAsSection) {
    return content;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      {content}
    </div>
  );
}
