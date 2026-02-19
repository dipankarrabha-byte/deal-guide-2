import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Users, Trophy, Target, Building2, Clock, CheckCircle } from 'lucide-react';
import { stakeholdersData } from '../data/stakeholdersData';
import { competitorsData } from '../data/competitorsData';
import { getCriticalActionsCount } from '../data/actionsData';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  count?: number;
  criticalCount?: number;
}

export default function LeftNavigation() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems: NavItem[] = [
    { id: 'home', label: 'Next best actions', icon: <Target className="w-5 h-5" />, path: '/', criticalCount: getCriticalActionsCount() },
    { id: 'timeline', label: 'Activity Timeline', icon: <Clock className="w-5 h-5" />, path: '/deal-timeline' },
    { id: 'sales-methodology', label: 'Sales Methodology Coverage', icon: <CheckCircle className="w-5 h-5" />, path: '/sales-methodology' },
    { id: 'stakeholders', label: 'Stakeholders', icon: <Users className="w-5 h-5" />, path: '/stakeholders', count: stakeholdersData.length },
    { id: 'competitors', label: 'Competitors', icon: <Trophy className="w-5 h-5" />, path: '/competitors', count: competitorsData.length },
    { id: 'company', label: 'Company Insights', icon: <Building2 className="w-5 h-5" />, path: '/company-insights' },
  ];

  const handleNavigate = (item: NavItem) => {
    navigate(item.path);
  };

  return (
    <div className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200 pt-[160px] z-20">
      <nav className="px-4 pb-6" aria-label="Main navigation">
        <ul className="space-y-1" role="list">
          {navItems.map((item) => {
            const isActive = item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path);

            return (
              <li key={item.id}>
                <button
                  onClick={() => handleNavigate(item)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  aria-label={`Navigate to ${item.label}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span aria-hidden="true">{item.icon}</span>
                  <span className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="truncate">{item.label}</span>
                    {item.count !== undefined && (
                      <span className="text-gray-500 flex-shrink-0">({item.count})</span>
                    )}
                    {item.criticalCount !== undefined && (
                      <span className="px-1.5 py-0.5 bg-red-600 text-white text-xs font-semibold rounded flex-shrink-0">
                        {item.criticalCount}
                      </span>
                    )}
                  </span>
                </button>
                {item.id === 'home' && (
                  <div className="my-3 border-t border-gray-200"></div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
