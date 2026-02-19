import { LayoutGrid, List, Clock, Users, Target, Building2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function NavigationTabs() {
  const location = useLocation();

  const tabs = [
    { path: '/', label: 'Overview', icon: LayoutGrid },
    { path: '/deal-timeline', label: 'Activity Timeline', icon: Clock },
    { path: '/stakeholders', label: 'Stakeholders', icon: Users },
    { path: '/competitors', label: 'Competitors', icon: Target },
    { path: '/company-insights', label: 'Account', icon: Building2 },
  ];

  return (
    <div className="flex items-center gap-4 px-6 py-4 bg-white border-b border-gray-200">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = location.pathname === tab.path;

        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={`flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-md transition-all ${
              isActive
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            {Icon && <Icon className="w-4 h-4" />}
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
